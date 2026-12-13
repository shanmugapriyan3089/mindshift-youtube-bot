// =====================================================================
//  SCENES — The Good Samaritan in a Hurry (Darley & Batson, 1973), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a trainee minister, terracotta t-shirt) · the man in the doorway (grey, an actor) · a researcher (lab coat).
// =====================================================================

const GY = 1235;
const HITS = [when('late', 2), when('stop'), when('stepped'), when('actor')];

// the man slumped against the doorway: a person tipped over, head low, legs along the ground
function slumped(x, r, key, o = {}) {
  person(x, GY - 1.55 * r, r, { key, shirt: '#9aa3ad', hair: 'short', hairCol: '#555', mood: o.mood ?? 'scared', look: [0.6, 0.6], arms: [-0.4, -1.4], rot: o.rot ?? -1.2 });
}
// a doorway: a dark frame with a step
function doorway(x, w, key, part = 1) {
  const D = [[x, GY], [x, 840], [x + w, 840], [x + w, GY]];
  gfill(D, '#d6cfc2', { key: key + 'f', off: [5, 5], a: clamp(part * 2) });
  ctx.save(); gclip(D); ghatch(x, 840, x + w, GY, { ang: -0.9, gap: 24, col: SK.graph, w: 1.8, a: 0.35 * clamp(part), key: key + 'h' }); ctx.restore();
  gline(D, { key, w: 6, part });
  gline([[x - 20, 835], [x + w + 20, 835]], { key: key + 'top', w: 6, second: false, part });
}
// a clock face; spin = how fast the minute hand runs
function clock(cx, cy, r, key, part = 1, spin = 0.3, col = SK.ink) {
  const R = loopPts(cx, cy, r, r, 0.06);
  gfill(R, '#fffdf6', { key: key + 'f', off: [5, 5], a: clamp(part * 2) }); gline(R, { key, w: 6, col, part });
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; gline([[cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82], [cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.94]], { key: key + 't' + i, w: 3, second: false, a: clamp(part * 2) }); }
  const m = -Math.PI / 2 + TT * spin * TAU, h = -Math.PI / 2 + TT * spin * TAU / 12 + 2;
  gline([[cx, cy], [cx + Math.cos(m) * r * 0.78, cy + Math.sin(m) * r * 0.78]], { key: key + 'm', w: 6, col: SK.red, second: false, a: clamp(part * 2) });
  gline([[cx, cy], [cx + Math.cos(h) * r * 0.5, cy + Math.sin(h) * r * 0.5]], { key: key + 'h', w: 8, second: false, a: clamp(part * 2) });
}
// a topic card
function card(x, y, w, h, title, key, part, sub, col = SK.ink) {
  const P = sketchBox(x, y, w, h, 10, 0.03);
  gfill(P, '#fffdf6', { key: key + 'f', off: [5, 5], a: clamp(part * 2) }); gline(P, { closed: true, key, w: 5, part });
  title.forEach((t, i) => handLetter(t, x + w / 2, y + 70 + i * 58, 48, { face: 'marker', col, key: key + 't' + i, reveal: clamp(part * 2 - 0.5 - i * 0.2) }));
  if (sub) handLetter(sub, x + w / 2, y + h - 30, 34, { col: SK.graph, key: key + 's', reveal: clamp(part * 2 - 1) });
}

const SCENES = [
// ---- 1. you're late, a man is groaning: full first frame -----------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter("YOU'RE LATE.", 540, 410, 110, { face: 'marker', col: SK.red, key: 'h1', reveal: 1 });
  doorway(110, 230, 'dw1', 1);
  slumped(170, 54, 'man1');
  if (TT >= when('groaning')) for (let i = 0; i < 2; i++) handLetter('ugh...', 270 + i * 30, 780 - i * 60, 46, { col: SK.graph, key: 'ug1' + i, reveal: ev(when('groaning') + i * 0.4, 0.3) });
  const walk = 30 * Math.sin(TT * 6);
  person(690, onGround(GY, 100), 100, { key: 'hero', mood: TT >= 1 ? 'scared' : 'calm', look: TT >= 1 ? [-1, 0.4] : [1, 0], arms: [-1.2 + walk / 100, -1.2 - walk / 100] });
  clock(830, 560, 70, 'ck1', 1, 0.8);
  if (TT >= when('strangers', 1)) { const NC = sketchBox(120, 500, 460, 120, 8, 0.03), k = ev(when('talk', 1), 0.4);
    gfill(NC, '#fffdf6', { key: 'nc1f', off: [4, 4], a: clamp(k * 2) }); gline(NC, { closed: true, key: 'nc1', w: 4, part: k });
    handLetter('my talk: helping', 350, 550, 40, { col: SK.ink, key: 'nt1a', reveal: ev(when('helping', 1), 0.3) });
    handLetter('strangers', 350, 600, 44, { face: 'marker', col: SK.green, key: 'nt1b', reveal: ev(when('strangers', 1), 0.3) }); }
  say([[S[0], ["you're late.", 'a man is groaning.'], [[1, 'groaning.']]], [when('talk', 1), ['your talk: helping', 'strangers.'], [[1, 'strangers.']]]], S[0]);
},
// ---- 2. 1973: a trainee minister -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  person(260, onGround(GY, 64), 64, { key: 'hero', mood: 'calm', look: [1, 0], arms: [-1.2, -0.6] });
  if (TT >= when('minister')) handLetter('trainee minister', 260, 860, 42, { face: 'marker', col: SK.ink, key: 'tm2', reveal: ev(when('minister'), 0.4) });
  // "another building"
  const bp = ev(when('building') - 0.4, 0.5), BL = [[620, GY], [620, 560], [900, 560], [900, GY]];
  gfill(BL, '#e6dccb', { key: 'blf', off: [5, 5], a: clamp(bp * 2) }); gline(BL, { closed: true, key: 'bl', w: 5, part: bp });
  gline([[600, 560], [760, 470], [920, 560]], { key: 'roof', w: 5, second: false, part: bp });
  for (let i = 0; i < 6; i++) { const W2 = sketchBox(655 + (i % 2) * 140, 610 + Math.floor(i / 2) * 150, 90, 90, 4, 0.02); gline(W2, { closed: true, key: 'win' + i, w: 3, part: bp }); }
  const DR = sketchBox(725, 1100, 70, 135, 4, 0.02); gfill(DR, '#c9b27c', { key: 'drf', off: [0, 0], a: clamp(bp * 2) }); gline(DR, { closed: true, key: 'dr', w: 4, part: bp });
  if (TT >= when('walk', 1)) { ctx.save(); ctx.setLineDash([14, 12]); arrowPencil([[340, 1180], [470, 1150], [600, 1180]], ev(when('walk', 1), 0.6), { key: 'ar2', w: 4 }); ctx.restore(); }
  pageTag('1973');
  say([[S[1], ['1973, Princeton.'], [[0, 'Princeton.']]], [when('training'), ['you are training to', 'become a minister.'], [[1, 'minister.']]], [when('must'), ['you must walk to', 'another building.'], [[1, 'building.']]]], S[1]);
},
// ---- 3. two talk topics ---------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  card(110, 450, 400, 420, ['THE GOOD', 'SAMARITAN'], 'cA', ev(when('samaritan', 1) - 0.3, 0.5), 'helping a stranger', SK.green);
  // little doodle: one figure helping another up
  if (TT >= when('stranger')) { const k = ev(when('stranger'), 0.5);
    gline([[220, 780], [260, 730], [300, 780]], { key: 'hp1', w: 4, part: k, second: false }); gline(loopPts(260, 705, 16, 16, 0.05), { key: 'hp2', w: 4, part: k });
    gline([[330, 790], [400, 770]], { key: 'hp3', w: 4, part: k, second: false }); gline(loopPts(415, 765, 14, 14, 0.05), { key: 'hp4', w: 4, part: k });
    gline([[285, 745], [345, 775]], { key: 'hp5', w: 4, col: SK.green, part: k, second: false }); }
  if (TT >= when('jobs', 1) - 0.3) {
    card(570, 450, 360, 420, ['JOBS'], 'cB', ev(when('jobs', 1) - 0.3, 0.5), 'careers', SK.ink);
    const k = ev(when('jobs', 1), 0.5), BC = sketchBox(680, 640, 140, 100, 8, 0.02);
    gfill(BC, '#a0703c', { key: 'bcf', off: [3, 3], a: clamp(k * 2) }); gline(BC, { closed: true, key: 'bc', w: 4, part: k });
    gline([[725, 640], [725, 615], [775, 615], [775, 640]], { key: 'bch', w: 4, part: k, second: false });
  }
  person(540, onGround(GY, 56), 56, { key: 'hero', mood: 'puzzled', look: [TT >= when('jobs', 1) ? 1 : -1, -0.6], arms: [-1.2, -1.2] });
  pageTag('the talk');
  say([[S[2], ['some will talk about', 'the Good Samaritan...'], [[1, 'Good Samaritan...']]], [when('others'), ['...others,', 'about jobs.'], [[1, 'jobs.']]]], S[2]);
},
// ---- 4. look at the clock: hurry --------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g4', GY);
  clock(700, 620, 170, 'ck4', ev(when('clock', 1) - 0.3, 0.4), TT >= when('late', 2) ? 1.6 : 0.2);
  person(230, onGround(GY, 58), 58, { key: 'res', outfit: 'coat', hair: 'short', hairCol: '#555', glasses: true, mood: 'calm', look: [1, 0], arms: [-1.2, 0.3] });
  speech(110, 450, 400, 230, TT >= when('expecting') ? ['"they expected', 'you minutes ago."'] : ['"oh, you\'re', 'late!"'], [230, 950], ev(when('late', 2) - 0.1, 0.3), TT >= when('expecting') ? 'b4b' : 'b4a', { size: 44 });
  const sc = TT >= when('late', 2);
  person(720, onGround(GY, 58), 58, { key: 'hero', mood: sc ? 'scared' : 'calm', look: [0, -1], arms: [-1.2, -1.2] });
  if (sc) for (let i = 0; i < 3; i++) sweat(790 - i * 10, 1000 + i * 12, ((TT * 1.4 + i * 0.33) % 1), 'sw4' + i);
  stamp('HURRY', 700, 880, when('hurry', 1), -0.07, 's4');
  pageTag('the clock');
  say([[S[3], ['they look at', 'the clock.'], [[1, 'clock.']]], [when('late', 2), ["you're late.", 'hurry.'], [[1, 'hurry.']]]], S[3]);
},
// ---- 5. the man in the doorway ----------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g5', GY);
  doorway(110, 240, 'dw5', ev(when('alley') - 0.3, 0.5));
  if (TT >= when('slumped') - 0.2) slumped(180, 56, 'man5');
  if (TT >= when('coughs')) handLetter('*cough*', 300, 760, 44, { col: SK.graph, key: 'cg5', reveal: ev(when('coughs'), 0.3) });
  if (TT >= when('groans')) handLetter('*groan*', 330, 690, 44, { col: SK.graph, key: 'gr5', reveal: ev(when('groans'), 0.3) });
  person(680, onGround(GY, 64), 64, { key: 'hero', mood: TT >= when('stop') ? 'scared' : 'puzzled', look: [-1, 0.6], arms: [-1.2, -1.2] });
  clock(850, 760, 60, 'ck5', 1, 1.2);
  if (TT >= when('stop')) handLetter('STOP?', 600, 560, 110, { face: 'marker', col: SK.red, key: 'st5', reveal: ev(when('stop'), 0.3) });
  pageTag('the alley');
  say([[S[4], ['a man is slumped', 'in a doorway.'], [[0, 'slumped']]], [when('coughs'), ['he coughs', 'and groans.'], [[1, 'groans.']]], [when('stop') - 0.4, ['do you stop?'], [[0, 'stop?']]]], S[4]);
},
// ---- 6. the result ----------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('stopped to help', 540, 450, 60, { face: 'marker', col: SK.ink, key: 't6', reveal: ev(S[5], 0.4) });
  gline([[540, 520], [540, 1150]], { key: 'div6', w: 4, col: SK.graph, part: ev(S[5] + 0.2, 0.4) });
  handLetter('time to spare', 300, 580, 46, { col: SK.ink, key: 'l6a', reveal: ev(when('spare') - 0.4, 0.4) });
  if (TT >= when('spare')) { iconPeople(150, 670, 5, 2, 72, 6, ev(when('stopped'), 0.8), 'ip6a', SK.green);
    handLetter('about 63%', 300, 960, 64, { face: 'marker', col: SK.green, key: 'v6a', reveal: ev(when('stopped') - 0.3, 0.4) }); }
  if (TT >= when('big')) { handLetter('in a big hurry', 780, 580, 46, { col: SK.ink, key: 'l6b', reveal: ev(when('big') - 0.2, 0.4) });
    iconPeople(630, 670, 5, 2, 72, 1, ev(when('only'), 0.4), 'ip6b', SK.red);
    handLetter('about 10%', 780, 960, 64, { face: 'marker', col: SK.red, key: 'v6b', reveal: ev(when('only'), 0.4) });
    clock(780, 1080, 50, 'ck6', clamp(ev(when('big'), 0.4)), 1.2); }
  pageTag('the result');
  say([[S[5], ['time to spare:', 'about 63% helped.'], [[1, '63%']]], [when('big') - 0.2, ['in a big hurry:', 'about 10%.'], [[1, '10%.']]]], S[5]);
},
// ---- 7. the topic made no difference -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g7', GY);
  card(110, 430, 360, 250, ['GOOD', 'SAMARITAN'], 'cA7', ev(when('topic') - 0.2, 0.4), null, SK.green);
  card(580, 430, 340, 250, ['JOBS'], 'cB7', ev(when('topic'), 0.4), null, SK.ink);
  handLetter('=', 525, 580, 90, { face: 'marker', col: SK.ink, key: 'eq7', reveal: ev(when('difference'), 0.3) });
  stamp('NO DIFFERENCE', 520, 800, when('difference'), -0.05, 's7');
  if (TT >= when('hurried')) { slumped(170, 50, 'man7');
    const x = lerp(520, 820, EZ.io(ev(when('hurried'), 2.4))), sw = 30 * Math.sin(TT * 9);
    person(x, onGround(GY, 46), 46, { key: 'hu7', shirt: '#8fa7c2', hair: 'mop', hairCol: '#333', mood: 'calm', look: [1, 0], arms: [-1.2 + sw / 100, -1.2 - sw / 100] });
    person(x - 130, onGround(GY, 46), 46, { key: 'hu7b', shirt: '#c9b27c', hair: 'short', hairCol: '#7a5a3c', mood: 'calm', look: [1, -0.5], arms: [-1.2 - sw / 100, -1.2 + sw / 100] }); }
  pageTag('the topic');
  say([[S[6], ['the topic made', 'no real difference.'], [[1, 'no real difference.']]], [when('hurried'), ['hurried people', 'walked past.'], [[1, 'walked past.']]]], S[6]);
},
// ---- 8. stepped over him: the twist ------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g8', GY);
  slumped(165, 54, 'man8', { rot: -1.45 });
  const up = TT >= when('stepped') ? EZ.io(ev(when('stepped'), 0.6)) : 0;
  person(lerp(560, 430, up), onGround(GY, 62) - 40 * Math.sin(Math.PI * up), 62, { key: 'hero', mood: 'calm', look: [1, 0], arms: [-1.0, -1.0] });
  if (TT >= when('stepped')) { arrowPencil(arcPts(330, 1150, 110, Math.PI * 1.1, Math.PI * 1.9, 14), ev(when('stepped'), 0.5), { key: 'ar8', w: 4, col: SK.red });
    handLetter('STEPPED OVER HIM', 540, 470, 76, { face: 'marker', col: SK.red, key: 'so8', reveal: ev(when('stepped'), 0.4) }); }
  if (TT >= when('strangers', 2) - 0.3) { const NC = sketchBox(560, 560, 360, 160, 8, 0.03), k = ev(when('strangers', 2) - 0.3, 0.4);
    gfill(NC, '#fffdf6', { key: 'nc8f', off: [4, 4], a: clamp(k * 2) }); gline(NC, { closed: true, key: 'nc8', w: 4, part: k });
    handLetter('talk: helping', 740, 625, 40, { col: SK.ink, key: 'nt8a', reveal: ev(when('helping', 3), 0.3) });
    handLetter('strangers', 740, 685, 46, { face: 'marker', col: SK.green, key: 'nt8b', reveal: ev(when('strangers', 2), 0.3) }); }
  stamp('ACTOR', 250, 820, when('actor'), -0.08, 's8');
  pageTag('the twist');
  say([[S[7], ['some literally', 'stepped over him...'], [[1, 'stepped over']]], [when('way'), ['...on the way to talk', 'about helping.'], [[1, 'helping.']]], [when('actor') - 0.4, ['he was an actor.'], [[0, 'actor.']]]], S[7]);
},
// ---- 9. your turn ----------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  clock(300, 560, 120, 'ck9', ev(S[8], 0.4), 0.8);
  // a heart, pencilled, losing to the clock
  const HP = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; HP.push([760 + 16 * Math.pow(Math.sin(a), 3) * 6, 560 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 6]); }
  const fade = TT >= when('lost') ? 1 - 0.65 * ev(when('lost'), 0.6) : 1;
  gfill(HP, '#ef9aa6', { key: 'hf9', off: [4, 4], a: fade * clamp(ev(S[8], 0.4) * 2) }); gline(HP, { closed: true, key: 'h9', w: 5, part: ev(S[8], 0.4), a: fade });
  if (TT >= when('lost')) handLetter('>', 530, 590, 110, { face: 'marker', col: SK.red, key: 'gt9', reveal: ev(when('lost'), 0.3) });
  if (TT >= when('who')) { handLetter('who did you', 540, 770, 58, { face: 'marker', col: SK.ink, key: 'q9a', reveal: ev(when('who'), 0.4) });
    handLetter('walk past today?', 540, 845, 62, { face: 'marker', col: SK.red, key: 'q9b', reveal: ev(when('past', 2), 0.4) }); }
  person(540, onGround(GY, 70), 70, { key: 'hero', mood: TT >= when('who') ? 'puzzled' : 'calm', look: [0, -1], arms: [-1.2, -1.2] });
  pageTag('your turn');
  say([[S[8], ['kindness lost', 'to the clock.'], [[1, 'clock.']]], [when('who'), ['who did YOU', 'walk past today?'], [[0, 'YOU']]]], S[8]);
},
];
