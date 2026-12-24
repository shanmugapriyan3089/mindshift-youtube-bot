// =====================================================================
//  SCENES — Shouting Together (Latane, Williams & Harkins, 1979), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a student, terracotta t-shirt, blindfold + headphones) · researchers (lab coats) · other students (blue/green/khaki).
// =====================================================================

const GY = 1235;
const HITS = [when('everything'), when('trick'), when('nobody', 1), when('quarter'), when('noticing')];

// blindfold + headphones drawn over a person's head at (x, y) radius r
function gear(x, y, r, key, o = {}) {
  if (o.phones ?? true) {
    gline(arcPts(x, y - r * 0.1, r * 1.12, Math.PI * 1.05, Math.PI * 1.95, 20), { key: key + 'hb', w: Math.max(5, r * 0.1), second: false });
    for (const k of [-1, 1]) { const C = sketchBox(x + k * r * 1.08 - r * 0.2, y - r * 0.25, r * 0.4, r * 0.55, r * 0.15, 0.03);
      gfill(C, '#3b3632', { key: key + 'cp' + k, off: [2, 2] }); gline(C, { closed: true, key: key + 'co' + k, w: 3, second: false }); }
  }
  if (o.blind ?? true) { const Bd = [[x - r * 0.98, y - r * 0.32], [x + r * 0.98, y - r * 0.36], [x + r * 0.98, y + r * 0.04], [x - r * 0.98, y + r * 0.08]];
    gfill(Bd, '#2f3a4f', { key: key + 'bd', off: [0, 0] }); gline(Bd, { closed: true, key: key + 'bo', w: 3, second: false }); }
}
// sound waves from (x, y) toward +dir; k 0..1 = loudness, animated
function waves(x, y, dir, k, key, col = SK.terra) {
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const ph = (TT * 2 + i / 3) % 1, rr = 40 + ph * 120 * k;
    gline(arcPts(x, y, rr, dir > 0 ? -0.6 : Math.PI - 0.6, dir > 0 ? 0.6 : Math.PI + 0.6, 12), { key: key + i, w: 5, col, second: false, a: (1 - ph) * clamp(k * 1.5) }); }
}
// a loudness meter: vertical tube with a jittering level 0..1
function meter(x, y0, y1, level, key, part = 1) {
  const P = sketchBox(x - 40, y1, 80, y0 - y1, 20, 0.03);
  gfill(P, '#fffdf6', { key: key + 'f', off: [4, 4], a: clamp(part * 2) }); gline(P, { closed: true, key, w: 5, part });
  if (part < 1) return;
  const lv = clamp(level + 0.04 * Math.sin(TT * 23)), top = lerp(y0 - 10, y1 + 10, lv);
  scribbleFill([[x - 28, y0 - 10], [x - 28, top], [x + 28, top], [x + 28, y0 - 10]], lv > 0.85 ? SK.red : SK.green, { key: key + 'l', gap: 10, w: 4, part: 1, base: 0.4 });
}
// a simple chair (empty seat) facing front
function chair(x, gy, s, key, part = 1) {
  const C = [[x - 40 * s, gy - 100 * s], [x + 40 * s, gy - 100 * s]];
  gline([[x - 40 * s, gy - 220 * s], [x - 40 * s, gy]], { key: key + 'b', w: 5, second: false, part });
  gline(C, { key: key + 's', w: 6, second: false, part });
  gline([[x + 40 * s, gy - 100 * s], [x + 40 * s, gy]], { key: key + 'l', w: 5, second: false, part });
}
// the noise bars: alone 100, +1 82, +5 74
function noiseBars(t1, t5) {
  const base = 1130, H = 480;
  gline([[120, base], [930, base]], { key: 'axb', w: 5 });
  [['alone', 210, 100, -1, SK.green], ['+1 voice', 520, 82, t1, SK.terra], ['+5 voices', 830, 74, t5, SK.red]].forEach(([lab, x, v, t, col], i) => {
    if (t > 0 && TT < t - 0.2) return;
    const g = t < 0 ? 1 : EZ.io(ev(t, 0.7)), h = H * v / 100 * g, P = [[x - 85, base], [x - 85, base - h], [x + 85, base - h], [x + 85, base]];
    scribbleFill(P, col, { key: 'nb' + i, gap: 14, w: 4, part: 1, base: 0.3 }); gline(P, { closed: true, key: 'nbo' + i, w: 5 });
    handLetter(lab, x, base + 55, 42, { col: SK.ink, key: 'nl' + i, reveal: t < 0 ? 1 : ev(t, 0.3) });
    handLetter(v + '%', x, base - H * v / 100 - 25, 58, { face: 'marker', col, key: 'nv' + i, reveal: t < 0 ? 1 : ev(t + 0.6, 0.3) });
  });
}

const SCENES = [
// ---- 1. shout as loud as you can: a full first frame ----------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('SHOUT AS LOUD', 540, 370, 92, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  handLetter('AS YOU CAN.', 540, 475, 100, { face: 'marker', col: SK.red, key: 'h2', reveal: 1 });
  const r = 110, hx = 400, hy = onGround(GY, r), sh = TT >= 0.6;
  person(hx, hy, r, { key: 'hero', mood: sh ? 'scream' : 'calm', arms: sh ? [0.5, 0.5] : [-1.2, -1.2], shake: sh ? 3 : 0 });
  gear(hx, hy, r, 'gr1');
  waves(hx + r * 0.9, hy + r * 0.5, 1, sh ? 1 : 0, 'wv1');
  meter(840, 1150, 600, sh ? (TT >= when('think', 1) ? 0.7 : 0.92) : 0.1, 'mt1');
  if (TT >= when('think', 1)) handLetter('?', 840, 560, 90, { face: 'marker', col: SK.red, key: 'q1', reveal: ev(when('think', 1), 0.2) });
  say([[S[0], ['blindfolded,', 'headphones on.'], [[1, 'headphones']]], [when('told'), ['shout as loud', 'as you can.'], [[0, 'shout']]], [when('give'), ['you give it everything.', 'or so you think.'], [[1, 'think.']]]], S[0]);
},
// ---- 2. 1979, Ohio State ---------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('OHIO STATE', 540, 470, 76, { face: 'marker', col: SK.ink, key: 'oh2', reveal: ev(when('ohio'), 0.4) });
  person(170, onGround(GY, 52), 52, { key: 'res', outfit: 'coat', glasses: true, hair: 'short', hairCol: '#555', mood: 'calm', look: [1, 0], arms: [-1.2, 0.3] });
  // the microphone and the sound meter
  const mp = ev(when('measure') - 0.3, 0.4);
  gline([[560, 760], [560, GY]], { key: 'ms', w: 5, second: false, part: mp });
  gline([[500, GY], [620, GY]], { key: 'mb', w: 6, second: false, part: mp });
  gfill(loopPts(560, 720, 34, 46, 0, 0, 24), '#3b3632', { key: 'mh', off: [2, 2], a: clamp(mp * 2) });
  meter(830, 1150, 640, TT >= when('measure') ? 0.3 + 0.5 * Math.abs(Math.sin(TT * 2)) : 0, 'mt2', ev(when('measure'), 0.4));
  if (TT >= when('clap')) handLetter('CLAP', 340, 690, 56, { face: 'marker', col: SK.terra, key: 'cl2', reveal: ev(when('clap'), 0.3) });
  if (TT >= when('shout', 2)) handLetter('SHOUT', 340, 790, 56, { face: 'marker', col: SK.red, key: 'sh2', reveal: ev(when('shout', 2), 0.3) });
  if (TT >= when('groups')) handLetter('alone or in groups', 560, 580, 46, { col: SK.graph, key: 'ag2', reveal: ev(when('groups') - 0.5, 0.5) });
  pageTag('1979');
  say([[S[1], ['1979, Ohio State.'], [[0, 'Ohio State.']]], [when('measure'), ['they measure how loud', 'you clap and shout...'], [[1, 'clap and shout...']]], [when('groups') - 0.5, ['...alone or', 'in groups.'], [[1, 'groups.']]]], S[1]);
},
// ---- 3. you can't hear, you can't see ------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  const r = 80, hy = onGround(GY, r);
  person(540, hy, r, { key: 'hero', mood: 'puzzled', arms: [-1.2, -1.2] });
  gear(540, hy, r, 'gr3', { blind: TT >= when('blindfold') - 0.2 });
  if (TT >= when('noise')) for (let i = 0; i < 2; i++) { const k = (TT * 3 + i * 0.5) % 1; for (const d of [-1, 1]) gpencil([[540 + d * (110 + k * 60), hy - 20], [540 + d * (125 + k * 60), hy - 5], [540 + d * (110 + k * 60), hy + 10], [540 + d * (125 + k * 60), hy + 25]], { key: 'nz' + i + d, w: 3, a: 1 - k }); }
  if (TT >= when('hear')) { handLetter("can't hear", 270, 620, 54, { face: 'marker', col: SK.ink, key: 'ch3', reveal: ev(when('hear'), 0.3) });
    gline([[200, 680], [340, 720]], { key: 'x3a', w: 6, col: SK.red, second: false, part: ev(when('hear') + 0.3, 0.2) }); }
  if (TT >= when('see')) { handLetter("can't see", 800, 620, 54, { face: 'marker', col: SK.ink, key: 'cs3', reveal: ev(when('see'), 0.3) });
    gline([[730, 680], [870, 720]], { key: 'x3b', w: 6, col: SK.red, second: false, part: ev(when('see') + 0.3, 0.2) }); }
  pageTag('no clues');
  say([[S[2], ['the headphones play noise:', "you can't hear anyone."], [[1, "can't hear"]]], [when('blindfold'), ['the blindfold:', "you can't see them."], [[1, "can't see"]]]], S[2]);
},
// ---- 4. alone, or with others ---------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g4', GY);
  const L = sketchBox(110, 520, 360, 330, 10, 0.03), R = sketchBox(560, 520, 360, 330, 10, 0.03), kl = ev(when('alone', 2) - 0.3, 0.4), kr = ev(when('others', 1) - 0.3, 0.4);
  if (kl > 0) { gfill(L, '#fffdf6', { key: 'l4f', off: [5, 5], a: clamp(kl * 2) }); gline(L, { closed: true, key: 'l4', w: 5, part: kl });
    handLetter('ALONE', 290, 600, 54, { face: 'marker', col: SK.ink, key: 'l4t', reveal: kl }); iconPeople(290, 650, 1, 1, 110, 1, 1, 'i4a', SK.terra); }
  if (kr > 0) { gfill(R, '#fffdf6', { key: 'r4f', off: [5, 5], a: clamp(kr * 2) }); gline(R, { closed: true, key: 'r4', w: 5, part: kr });
    handLetter('GROUP', 740, 600, 54, { face: 'marker', col: SK.ink, key: 'r4t', reveal: kr }); iconPeople(640, 650, 3, 2, 100, 6, ev(when('others', 1), 0.6), 'i4b', SK.blue); }
  const r = 64, hy = onGround(GY, r);
  person(540, hy, r, { key: 'hero', mood: 'scream', arms: [0.4, 0.4] }); gear(540, hy, r, 'gr4');
  waves(540 + r, hy + r * 0.5, 1, 0.8, 'wv4');
  pageTag('the rounds');
  say([[S[3], ["sometimes you're told:", "you're shouting alone."], [[1, 'alone.']]], [when('times'), ['other times:', 'others shout with you.'], [[1, 'others']]]], S[3]);
},
// ---- 5. the trick: nobody else is there ----------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g5', GY);
  handLetter('THE TRICK', 540, 470, 76, { face: 'marker', col: SK.red, key: 't5', reveal: ev(when('trick'), 0.3) });
  // the "group": five classmates who are not really there
  const gone = TT >= when('actually');
  [[150, '#8fa7c2'], [290, '#7fa77a'], [770, '#c9b27c'], [900, '#8fa7c2'], [430, '#7fa77a']].forEach(([x, c], i) => {
    if (!gone) { if (i < 4) person(x, onGround(GY, 42), 42, { key: 'g5' + i, shirt: c, hair: i % 2 ? 'mop' : 'short', hairCol: ['#2f2620', '#7a5a3c', '#555', '#333'][i], mood: 'scream', arms: [0.4, 0.4] }); }
    else if (i < 4) { ctx.save(); ctx.setLineDash([10, 10]); gpencil(loopPts(x, onGround(GY, 42), 42, 42, 0.05), { key: 'gh' + i, w: 3, a: 0.6 }); gpencil([[x - 28, onGround(GY, 42) + 50], [x - 26, GY], [x + 26, GY], [x + 28, onGround(GY, 42) + 50]], { key: 'gb' + i, w: 3, a: 0.6 }); ctx.restore(); }
  });
  const r = 66, hy = onGround(GY, r);
  person(540, hy, r, { key: 'hero', mood: 'scream', arms: [0.4, 0.4] }); gear(540, hy, r, 'gr5');
  waves(540 + r, hy + r * 0.5, 1, 0.8, 'wv5');
  stamp('NOBODY THERE', 540, 700, when('nobody', 1), -0.06, 's5');
  pageTag('the trick');
  say([[S[4], ["but here's", 'the trick.'], [[1, 'the trick.']]], [when('in', 2), ["in some group rounds,", "you're actually alone."], [[1, 'actually alone.']]], [when('nobody', 1), ['nobody else', 'makes a sound.'], [[0, 'nobody']]]], S[4]);
},
// ---- 6. with one imagined partner: 82% --------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('YOUR NOISE', 540, 470, 76, { face: 'marker', col: SK.ink, key: 't6', reveal: ev(S[5], 0.3) });
  noiseBars(when('person'), 1e9);
  pageTag('one partner');
  say([[S[5], ['think one other', 'person is shouting?'], [[1, 'person']]], [when('make'), ['you make about 82%', 'of your solo noise.'], [[0, '82%']]]], S[5]);
},
// ---- 7. with five: 74% ------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('YOUR NOISE', 540, 470, 76, { face: 'marker', col: SK.ink, key: 't6', reveal: 1 });
  noiseBars(S[6] - 5, when('others', 2));
  if (TT >= when('quarter')) handLetter('~1/4 less', 830, 560, 52, { face: 'marker', col: SK.red, key: 'ql7', reveal: ev(when('quarter'), 0.3) });
  pageTag('five partners');
  say([[S[6], ['think five others', 'are with you?'], [[1, 'with you?']]], [when('drops'), ['it drops to about 74%.', 'roughly a quarter less.'], [[1, 'quarter less.']]]], S[6]);
},
// ---- 8. nobody to slack off with ----------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g8', GY);
  [160, 300, 780, 910].forEach((x, i) => chair(x, GY, 0.9, 'ch' + i, ev(S[7] + i * 0.15, 0.3)));
  const r = 66, hy = onGround(GY, r);
  person(540, hy, r, { key: 'hero', mood: TT >= when('try') ? 'calm' : 'scream', arms: TT >= when('try') ? [-0.5, -0.5] : [0.4, 0.4] }); gear(540, hy, r, 'gr8');
  waves(540 + r, hy + r * 0.5, 1, TT >= when('try') ? 0.35 : 0.8, 'wv8');
  if (TT >= when('slack')) handLetter('empty seats', 540, 760, 50, { col: SK.graph, key: 'es8', reveal: ev(when('slack'), 0.4) });
  stamp('SOCIAL LOAFING', 540, 560, when('noticing'), -0.05, 's8');
  pageTag('the twist');
  say([[S[7], ['nobody was there', 'to slack off with.'], [[1, 'slack off']]], [when('just'), ['just believing it made', 'you try less...'], [[1, 'try less...']]], [when('without'), ['...without', 'noticing.'], [[1, 'noticing.']]]], S[7]);
},
// ---- 9. your turn: the group project ------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('PULLING LESS?', 540, 480, 84, { face: 'marker', col: SK.red, key: 't9', reveal: ev(when('pull'), 0.3) });
  gline([[90, 930], [950, 960]], { key: 'rope', w: 9, col: '#a0703c', part: ev(S[8] + 0.2, 0.5) });
  [[220, '#8fa7c2', 'short'], [400, '#7fa77a', 'mop'], [580, '#c9b27c', 'short']].forEach(([x, c, h], i) =>
    person(x, onGround(GY, 50), 50, { key: 'pl' + i, shirt: c, hair: h, hairCol: ['#2f2620', '#7a5a3c', '#333'][i], mood: 'angry', look: [-1, 0], arms: [-0.1, -0.1], rot: -0.12 }));
  person(800, onGround(GY, 56), 56, { key: 'hero', mood: TT >= when('someone') ? 'happy' : 'calm', look: [-1, 0], arms: [-0.9, -0.9] });
  if (TT >= when('project')) handLetter('group project', 540, 590, 50, { col: SK.graph, key: 'gp9', reveal: ev(when('project'), 0.4) });
  pageTag('your turn');
  say([[S[8], ['in which group project', 'do you pull less?'], [[1, 'pull less?']]], [when('because'), ['because someone', 'else will?'], [[0, 'someone']]], [when('tell'), ['tell me below.'], [[0, 'below.']]]], S[8]);
},
];
