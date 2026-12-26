// Exercise list ("routine") support: default PT list, parser and the
// spoken form of each exercise name. Shared by the app and by the script
// that pre-records the voice clips, so both always
// agree on the exact phrase -> clip file name (audio/<voice>/ex/<slug>.mp3,
// listed in audio/exercises.json).
(function (root) {
  'use strict';

  // One exercise per line:  length | position | exercise [| options]
  // "length" = work periods (1, 2 = one 2-min block) or seconds ("40s").
  // Options (last column, comma separated, all optional):
  //   "contract 6, relax 4, extend 30"  split into repeating timed parts with own cues
  //   "rest before 10"       rest before this exercise (overrides the default)
  //   "switch"               say "Switch!" halfway (change sides)
  //   "stretch at 30"        say "Stretch!" 30 s into the exercise
  // Morning PT v5 (knee-safe, from 28 Dec 2026): no deep knee bend under load
  // and no twisting on a bent knee. Floor work first; the banded TKEs come
  // AFTER the timer. 30 s staged stand-up before the first standing exercise,
  // for low blood pressure on standing. No dead bug (it makes the lower back
  // clack): hollow body hold stays.
  const DEFAULT_TEXT = [
    '1 | Seated | End-range knee ext., roller under BOTH heels',
    '1 | Supine | Heel slides, alternating',
    '2 | Supine | Hamstring PNF — BILATERAL 3 cycles | contract 6, relax 4, extend 30, rest before 15',
    '45s | Supine | Glute stretch, knee to opposite shoulder LEFT',
    '45s | Supine | Glute stretch, knee to opposite shoulder RIGHT',
    '1 | Supine | Hollow body hold',
    '1 | Supine | Glute bridge LEFT',
    '1 | Supine | Glute bridge RIGHT',
    '30s | Side-lying | Thoracic open book RIGHT',
    '30s | Side-lying | Thoracic open book LEFT | rest before 10',
    '1 | Side-lying | SLR lateral LEFT',
    '1 | Side-lying | Side plank RIGHT',
    '1 | Side-lying | SLR lateral RIGHT',
    '1 | Side-lying | Side plank LEFT',
    '1 | Prone | SLR prone LEFT',
    '1 | Prone | SLR prone RIGHT',
    '1 | Prone | Plank, alternating leg lift',
    '40s | Quadruped | Bird dog | switch',
    '40s | Quadruped | Cat-cow',
    '45s | Standing | Hip-flexor stretch, back leg straight LEFT | rest before 30',
    '45s | Standing | Hip-flexor stretch, back leg straight RIGHT',
    '30s | Standing | Hip circles LEFT',
    '30s | Standing | Hip circles RIGHT',
    '1 | Standing | Foam stance, eyes open RIGHT | rest before 15',
    '1 | Standing | Foam stance, eyes open LEFT',
    '1 | Standing | Stance eyes closed RIGHT',
    '1 | Standing | Stance eyes closed LEFT',
  ].join('\n');

  // Positions offered by the editor (all have a recorded voice clip).
  const POSITIONS = ['Supine', 'Seated', 'Side-lying', 'Prone', 'Quadruped', 'Kneeling', 'Standing'];

  // Accepts "min | position | name [| intervals]", tab-separated columns,
  // "position | name" or just "name". Blank lines and "#" comments are skipped.
  function parse(text) {
    const items = [];
    String(text || '').split(/\r?\n/).forEach((raw) => {
      const line = raw.trim();
      if (!line || line.startsWith('#')) return;
      let parts = line.split(/\s*[|\t]\s*/).map((p) => p.trim()).filter(Boolean);
      let min = 1;
      let sec = 0; // fixed length in seconds ("40s"); 0 = use min × work time
      if (parts.length > 1 && /^\d+(\.\d+)?\s*(s|sec|secs)?$/i.test(parts[0])) {
        if (/[a-z]/i.test(parts[0])) sec = Math.min(3600, Math.max(1, Math.round(parseFloat(parts[0]))));
        else min = Math.min(20, Math.max(0.25, Number(parts[0])));
        parts = parts.slice(1);
      }
      let steps = [];
      let restBefore = null;
      let split = null; // one cue inside the exercise: {label, at} (at = null -> halfway)
      if (parts.length > 2) {
        // The last column holds options only if all of it reads as options;
        // otherwise it is part of the name (e.g. "Bridge 2").
        let opts = parts[parts.length - 1];
        let rb2 = null;
        let split2 = null;
        const rb = opts.match(/\brest\s+before\s*[:=]?\s*(\d+)\s*(?:s|sec|secs|seconds)?\b/i);
        if (rb) { rb2 = Math.min(3600, Number(rb[1])); opts = opts.replace(rb[0], ''); }
        const at = /(^|,)\s*([a-z][a-z '’-]*?)\s+at\s+(\d+)\s*(?:s|sec|secs|seconds)?\s*(?=,|$)/i;
        const am = opts.match(at);
        if (am) { split2 = { label: am[2].trim().toLowerCase(), at: Number(am[3]) }; opts = opts.replace(at, '$1'); }
        const sw = /(^|,)\s*switch(\s+sides?)?\s*(?=,|$)/i;
        if (sw.test(opts)) { split2 = split2 || { label: 'switch', at: null }; opts = opts.replace(sw, '$1'); }
        const st = parseSteps(opts);
        const leftover = opts.replace(STEP_RE, '').replace(/[\s,]/g, '');
        if (!leftover && (rb || split2 || st.length)) {
          restBefore = rb2;
          split = split2;
          steps = st;
          parts = parts.slice(0, -1);
        }
      }
      const name = parts.length > 1 ? parts.slice(1).join(' ') : parts[0];
      const position = parts.length > 1 ? parts[0] : '';
      if (steps.length) split = null;
      if (name) items.push({ min, sec, position, name, steps, restBefore, split });
    });
    return items;
  }

  // "relax 10, extend 30" -> [{label:'relax', sec:10}, {label:'extend', sec:30}]
  const STEP_RE = /([A-Za-z][A-Za-z '’-]*?)\s*[:=]?\s*(\d+)\s*(?:s|sec|secs|seconds)?\b/g;
  function parseSteps(text) {
    const steps = [];
    const re = new RegExp(STEP_RE.source, 'g');
    let m;
    while ((m = re.exec(text))) steps.push({ label: m[1].trim().toLowerCase(), sec: Math.max(1, Number(m[2])) });
    return steps;
  }

  // Parts / cue column of one exercise, without "switch" and "rest before"
  // (the editor shows those as their own fields).
  function partsText(item) {
    if (item.steps && item.steps.length) return item.steps.map((s) => `${s.label} ${s.sec}`).join(', ');
    if (item.split && item.split.at != null) return `${item.split.label} at ${item.split.at}`;
    return '';
  }

  // One parsed exercise back to a text line (inverse of parse).
  function lineOf(item) {
    const clean = (t) => String(t || '').replace(/[|\t\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
    const name = clean(item.name);
    if (!name) return '';
    const len = item.sec ? `${item.sec}s` : String(item.min || 1);
    const opts = [];
    const parts = clean(partsText(item));
    if (parts) opts.push(parts);
    if (!(item.steps && item.steps.length) && item.split && item.split.at == null) opts.push('switch');
    if (item.restBefore != null && item.restBefore !== '') opts.push(`rest before ${item.restBefore}`);
    return [len, clean(item.position) || 'Any', name].concat(opts.length ? [opts.join(', ')] : []).join(' | ');
  }
  const serialize = (items) => items.map(lineOf).filter(Boolean).join('\n');

  // Turn the written name into something a voice reads naturally.
  function spoken(name) {
    let s = String(name);
    s = s.replace(/\s*[—–]\s*/g, ', ');
    s = s.replace(/\s+-\s+/g, ', ');
    s = s.replace(/\bSLR\b/gi, 'straight leg raise');
    s = s.replace(/\bPNF\b/g, 'P N F');
    s = s.replace(/\bext\.?(?=[\s,]|$)/gi, 'extension');
    s = s.replace(/\b90-90\b/g, 'ninety-ninety');
    s = s.replace(/(\d+)\s*x\s*(\d+)\s*\/\s*side/gi, '$1 sets of $2 per side');
    s = s.replace(/\bBILATERAL\b/g, 'both sides,');
    s = s.replace(/\b[A-Z]{2,}\b/g, (w) => (w === 'P' || w === 'N' || w === 'F' ? w : w.toLowerCase()));
    s = s.replace(/([^,])\s+(left|right)$/i, '$1, $2');
    s = s.replace(/,\s*,/g, ',').replace(/\s+/g, ' ').replace(/[\s,]+$/, '').trim();
    return s;
  }

  // File-name key for a spoken phrase.
  function slug(text) {
    return String(text).toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  const api = { DEFAULT_TEXT, POSITIONS, parse, parseSteps, partsText, serialize, spoken, slug };
  root.Routine = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
