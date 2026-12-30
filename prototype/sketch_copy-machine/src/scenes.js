// =====================================================================
//  SCENES — The Copy Machine Excuse (Langer, Blank & Chanowitz, 1978), sketchbook. Times come from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (terracotta t-shirt, at the copier) · the stranger who cuts in (blue) · Ellen Langer (lab coat).
// =====================================================================

const GY = 1235;
const HITS = [when('yes', 1), when('because', 2), when('still'), when('twist')];
const STR = { shirt: '#8fa7c2', hair: 'short', hairCol: '#2f2620' };

// a floor-standing copy machine; (x, y) = top-left of the lid, body runs down to the ground
function copier(x, y, k, key) {
  if (k <= 0) return;
  const w = 220, body = sketchBox(x, y + 50, w, GY - y - 50, 8, 0.02), lid = sketchBox(x - 8, y, w + 16, 50, 6, 0.02);
  gfill(body, '#d9d4c7', { key: key + 'f', off: [4, 4], a: clamp(k * 2) });
  gline(body, { closed: true, key: key + 'o', w: 5, part: k });
  gfill(lid, '#ebe7dc', { key: key + 'lf', off: [3, 3], a: clamp(k * 2) });
  gline(lid, { closed: true, key: key + 'lo', w: 5, part: k });
  gline(sketchBox(x + w - 90, y + 75, 70, 44, 4, 0.02), { closed: true, key: key + 'pn', w: 3, part: k });
  gfill(loopPts(x + w - 55, y + 97, 11, 11, 0), SK.green, { key: key + 'bt', off: [0, 0], a: clamp(k * 2) });
  gline([[x - 46, y + 160], [x, y + 150]], { key: key + 'tr', w: 4, second: false, part: k });
  gfill([[x - 40, y + 150], [x - 4, y + 146], [x - 4, y + 156], [x - 40, y + 158]], '#fffdf6', { key: key + 'sh', off: [0, 0], a: clamp(k * 2) });
  for (let i = 0; i < 2; i++) gline([[x + 20, y + 240 + i * 120], [x + w - 20, y + 240 + i * 120]], { key: key + 'dr' + i, w: 3, col: SK.graph, second: false, part: k });
}
// a pile of n sheets, bottom centre (x, y)
function pile(x, y, n, key, k = 1) {
  if (k <= 0) return;
  for (let i = 0; i < n; i++) {
    const P = sketchBox(x - 46 + (i % 2) * 4, y - 9 - i * 8, 92, 10, 2, 0.01);
    gfill(P, '#fffdf6', { key: key + 'f' + i, off: [0, 0], a: clamp(k * 2) });
    gline(P, { closed: true, key: key + 'o' + i, w: 2, second: false, part: k });
  }
}
// a horizontal "said yes" bar: label left, bar fills to v percent at t0, value written at tv
function hbar(y, v, lab, col, t0, key, tv, x0 = 300, wmax = 560, lx = 180) {
  if (TT < t0 - 0.2) return;
  const P = sketchBox(x0, y, wmax, 70, 6, 0.02);
  gline(P, { closed: true, key: key + 'o', w: 4, part: ev(t0, 0.3) });
  const k = EZ.io(ev(t0 + 0.2, 0.6));
  if (k > 0) { const w = wmax * v / 100 * k; scribbleFill([[x0 + 4, y + 4], [x0 + w, y + 4], [x0 + w, y + 66], [x0 + 4, y + 66]], col, { key: key + 's', gap: 12, w: 4, base: 0.25 }); }
  handLetter(lab, lx, y + 50, 44, { col: SK.ink, key: key + 'l', reveal: ev(t0, 0.3) });
  if (TT >= tv) handLetter('~' + v + '%', x0 + wmax * v / 100 - 75, y + 52, 46, { face: 'marker', col: SK.ink, key: key + 'v', reveal: ev(tv, 0.3) });
}

const SCENES = [
// ---- 1. the stranger cuts in: a full first frame -------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('CAN I CUT IN?', 520, 380, 100, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  copier(690, 700, 1, 'c1');
  const asked = TT >= when('stranger');
  person(470, onGround(GY, 110), 110, { key: 'hero', mood: TT >= when('yes', 1) ? 'scared' : (asked ? 'puzzled' : 'calm'), look: asked ? [-1, 0] : [1, 0.3], arms: [-1.2, 0.2] });
  const sx = lerp(60, 165, EZ.io(ev(0.2, 1.0)));
  person(sx, onGround(GY, 70), 70, { key: 'st', ...STR, mood: 'happy', look: [1, 0], arms: [-1.2, 0.3] });
  pile(sx + 120, 1060, 5, 'pl1');
  speech(80, 520, 330, 140, ['can I go first?'], [180, 880], ev(when('asks'), 0.3), 'sp1', { face: 'hand', size: 46 });
  if (TT >= when('yes', 1)) handLetter('?', 620, 720, 100, { face: 'marker', col: SK.ink, key: 'q1', reveal: ev(when('yes', 1), 0.2) });
  say([[S[0], ['next at the', 'copy machine.'], [[1, 'copy machine.']]], [when('stranger'), ['a stranger asks', 'to cut in front.'], [[1, 'cut in']]],
       [when('do'), ['do you say yes?'], [[0, 'yes?']]]], S[0]);
},
// ---- 2. 1978, New York: Langer's strangers -------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('NEW YORK', 540, 470, 80, { face: 'marker', col: SK.ink, key: 'ny2', reveal: ev(S[1] + 0.2, 0.4) });
  copier(700, 780, ev(S[1] + 0.3, 0.5), 'c2');
  if (TT >= S[1] + 0.5) {
    person(600, onGround(GY, 45), 45, { key: 'q1', shirt: '#7fa77a', hair: 'mop', hairCol: '#7a5a3c', mood: 'calm', look: [1, 0], arms: [-1.2, 0.2] });
    person(480, onGround(GY, 45), 45, { key: 'hero', mood: TT >= when('line') ? 'puzzled' : 'calm', look: TT >= when('line') ? [-1, 0] : [1, 0], arms: [-1.2, -1.2] });
  }
  if (TT >= when('team') - 0.2) {
    person(160, onGround(GY, 55), 55, { key: 'el', outfit: 'coat', hair: 'mop', hairCol: '#a0703c', mood: 'happy', look: [1, 0], arms: [-1.2, 0.4] });
    handLetter('Langer', 160, 940, 40, { col: SK.graph, key: 'n2', reveal: ev(when('team'), 0.3) });
  }
  if (TT >= when('strangers') - 0.2) person(330, onGround(GY, 45), 45, { key: 'st', ...STR, mood: 'happy', look: [1, 0], arms: [-1.2, -1.2] });
  if (TT >= when('line')) {
    ctx.save(); ctx.setLineDash([12, 10]);
    gpencil([[350, 950], [470, 800], [620, 820], [660, 900]], { key: 'ar2', w: 4, part: ev(when('line'), 0.5) });
    ctx.restore();
    handLetter('cut in!', 480, 760, 50, { face: 'marker', col: SK.red, key: 'ci2', reveal: ev(when('line') + 0.3, 0.3) });
  }
  pageTag('1978');
  say([[S[1], ['1978:', 'the copier test.'], [[1, 'copier']]], [when('team'), ['strangers cut in', 'at a copier.'], [[0, 'cut in']]]], S[1]);
},
// ---- 3. version one: no reason, about 60% ------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  handLetter('VERSION 1', 540, 490, 72, { face: 'marker', col: SK.ink, key: 'v3', reveal: ev(when('version', 1), 0.3) });
  person(160, onGround(GY, 60), 60, { key: 'st', ...STR, mood: 'happy', look: [1, -0.4], arms: [-1.2, -1.2] });
  const may = TT >= when('may');
  if (!may) speech(280, 560, 620, 190, ['excuse me,', 'I have 5 pages.'], [220, 940], ev(when('excuse'), 0.3), 'sp3a', { face: 'hand', size: 50 });
  else speech(280, 560, 620, 190, ['may I use', 'the machine?'], [220, 940], ev(when('may'), 0.3), 'sp3b', { face: 'hand', size: 50 });
  hbar(990, 60, 'nothing', '#8fa7c2', when('about', 1) - 0.4, 'b3', when('said', 1), 410, 490, 330);
  pageTag('version 1');
  say([[S[2], ['excuse me,', 'I have 5 pages.'], [[1, '5 pages.']]], [when('may'), ['may I use', 'the machine?'], [[1, 'machine?']]],
       [when('about', 1), ['about 60%', 'said yes.'], [[0, '60%']]]], S[2]);
},
// ---- 4. version two: a real reason, about 94% ---------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g4', GY);
  handLetter('VERSION 2', 540, 490, 72, { face: 'marker', col: SK.ink, key: 'v4', reveal: ev(S[3], 0.3) });
  person(160, onGround(GY, 60), 60, { key: 'st', ...STR, mood: TT >= when('rush') ? 'scared' : 'calm', look: [1, -0.4], arms: [-1.2, -1.2] });
  speech(280, 560, 620, 190, ['...because', "I'm in a rush!"], [220, 940], ev(when('because', 1), 0.4), 'sp4', { face: 'hand', size: 50 });
  if (TT >= when('rush')) for (let i = 0; i < 3; i++) sweat(225 - i * 12, 960 + i * 10, ((TT * 1.4 + i * 0.33) % 1), 'sw4' + i);
  hbar(990, 60, 'nothing', '#8fa7c2', S[3] - 2, 'b3', S[3] - 2, 410, 490, 330);
  hbar(1100, 94, 'rush', SK.green, when('about', 2) - 0.4, 'b4', when('said', 2), 410, 490, 330);
  pageTag('version 2');
  say([[S[3], ['add a real reason:', "I'm in a rush."], [[1, 'rush.']]], [when('about', 2), ['about 94%', 'said yes.'], [[0, '94%']]]], S[3]);
},
// ---- 5. version three: an empty reason -----------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g5', GY);
  handLetter('VERSION 3', 540, 490, 72, { face: 'marker', col: SK.ink, key: 'v5', reveal: ev(S[4], 0.3) });
  copier(700, 820, 1, 'c5');
  person(160, onGround(GY, 60), 60, { key: 'st', ...STR, mood: 'happy', look: [1, -0.4], arms: [-1.2, 0.3] });
  pile(285, 1110, 5, 'pl5');
  person(500, onGround(GY, 60), 60, { key: 'hero', mood: TT >= when('reason', 2) ? 'puzzled' : 'calm', look: [-1, 0], arms: [-1.2, -1.2] });
  speech(260, 540, 640, 190, ['...because I have', 'to make copies.'], [200, 940], ev(when('because', 2), 0.4), 'sp5', { face: 'hand', size: 50 });
  stamp('EMPTY', 430, 880, when('reason', 2), -0.08, 'st5');
  pageTag('version 3');
  say([[S[4], ['because I have', 'to make copies.'], [[1, 'copies.']]], [when('reason', 2), ["that's no reason", 'at all.'], [[0, 'no reason']]]], S[4]);
},
// ---- 6. the result: about 93%, nearly the same --------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('WHO SAID YES?', 540, 490, 76, { face: 'marker', col: SK.ink, key: 't6', reveal: ev(S[5], 0.3) });
  hbar(600, 60, 'nothing', '#8fa7c2', S[5] - 2, 'b6a', S[5] - 2);
  hbar(760, 94, 'rush', SK.green, S[5] - 2, 'b6b', S[5] - 2);
  hbar(920, 93, 'copies', SK.hilite, when('yet') - 0.2, 'b6c', when('still'));
  if (TT >= when('almost')) {
    gline([[900, 800], [935, 800], [935, 960], [900, 960]], { key: 'br6', w: 4, second: false, part: ev(when('almost'), 0.3) });
    handLetter('almost the same', 540, 1120, 58, { face: 'marker', col: SK.ink, key: 'as6', reveal: ev(when('almost'), 0.4) });
  }
  pageTag('the result');
  say([[S[5], ['yet about 93%', 'still said yes.'], [[0, '93%']]], [when('almost'), ['almost the same as', 'the real reason.'], [[0, 'same']]]], S[5]);
},
// ---- 7. the magic word: because -----------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g7', GY);
  const xs = handLetter('BECAUSE', 540, 540, 130, { face: 'marker', col: SK.ink, key: 'bc7', reveal: ev(when('because', 3), 0.4) });
  if (TT >= when('because', 3) + 0.4) highlight(xs[0], xs[1], 505, 70, ev(when('because', 3) + 0.4, 0.4));
  person(540, onGround(GY, 84), 84, { key: 'hero', mood: TT >= when('stopped', 1) ? 'happy' : 'calm', look: [0, -0.4], arms: [-1.2, -1.2] });
  speech(80, 650, 330, 150, ['a reason!'], [440, 880], ev(when('shape'), 0.3), 'sp7', { face: 'hand', size: 50 });
  if (TT >= when('stopped', 1)) {
    handLetter('check it', 790, 730, 50, { col: SK.graph, key: 'ck7', reveal: ev(when('stopped', 1), 0.3) });
    gline([[690, 716], [900, 700]], { key: 'x7', w: 6, col: SK.red, second: false, part: ev(when('checking') , 0.3) });
  }
  pageTag('the word');
  say([[S[6], ['the magic word', 'was because.'], [[1, 'because.']]], [when('brain'), ['your brain heard', 'just the shape.'], [[1, 'shape.']]],
       [when('stopped', 1), ['and stopped', 'checking.'], [[1, 'checking.']]]], S[6]);
},
// ---- 8. the twist: twenty pages, and a failed repeat --------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g8', GY);
  handLetter('THE TWIST', 540, 490, 80, { face: 'marker', col: SK.red, key: 't8', reveal: ev(when('twist'), 0.3) });
  person(150, onGround(GY, 55), 55, { key: 'st', ...STR, mood: TT >= when('working') ? 'scared' : 'happy', look: [1, -0.4], arms: [-1.2, 0.3] });
  pile(310, 1180, 20, 'pl8', ev(when('pages', 2) - 0.3, 0.4));
  if (TT >= when('pages', 2)) handLetter('20 pages', 330, 975, 40, { col: SK.graph, key: 'pg8', reveal: ev(when('pages', 2), 0.3) });
  if (TT < when('later')) {
    speech(260, 570, 640, 170, ['...because I have', 'to make copies.'], [200, 960], ev(when('empty'), 0.3), 'sp8', { face: 'hand', size: 48 });
    if (TT >= when('working')) { gline([[300, 590], [860, 720]], { key: 'x8a', w: 8, col: SK.red, second: false, part: ev(when('working'), 0.2) });
      gline([[860, 590], [300, 720]], { key: 'x8b', w: 8, col: SK.red, second: false, part: ev(when('working') + 0.15, 0.2) }); }
  } else {
    const P = sketchBox(480, 580, 340, 300, 8, 0.03), k = ev(when('later'), 0.4);
    gfill(P, '#fffdf6', { key: 'pp8f', off: [5, 5], a: clamp(k * 2) }); gline(P, { closed: true, key: 'pp8', w: 5, part: k });
    handLetter('a repeat', 650, 650, 46, { face: 'marker', col: SK.ink, key: 'rp8', reveal: ev(when('later') + 0.2, 0.3) });
    for (let i = 0; i < 4; i++) gpencil([[520, 710 + i * 40], [780, 710 + i * 40]], { key: 'ln8' + i, w: 3, a: 0.6, part: ev(when('later') + 0.3 + i * 0.1, 0.2) });
    stamp('FAILED', 650, 790, when('failed'), -0.1, 'sf8');
  }
  person(800, onGround(GY, 55), 55, { key: 'hero', mood: 'puzzled', look: [-1, 0], arms: [-1.2, -1.2] });
  pageTag('the twist');
  say([[S[7], ['with 20 pages, the', 'empty reason failed.'], [[1, 'failed.']]], [when('later'), ['and a later study', 'failed to repeat it.'], [[1, 'repeat']]]], S[7]);
},
// ---- 9. your turn: listen to what comes after -----------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('JUST SAY YES?', 540, 490, 84, { face: 'marker', col: SK.ink, key: 't9', reveal: ev(when('often'), 0.4) });
  person(200, onGround(GY, 60), 60, { key: 'st', ...STR, mood: 'happy', look: [1, -0.3], arms: [-1.2, 0.3] });
  speech(80, 600, 330, 140, ['because...'], [210, 930], ev(when('because', 4), 0.3), 'sp9', { face: 'hand', size: 52 });
  person(640, onGround(GY, 84), 84, { key: 'hero', mood: TT >= when('listen') ? 'puzzled' : 'calm', look: [-1, -0.2], arms: TT >= when('listen') ? [-1.2, 0.9] : [-1.2, -1.2] });
  if (TT >= when('listen')) handLetter('...and then?', 700, 680, 50, { face: 'marker', col: SK.graph, key: 'at9', reveal: ev(when('listen'), 0.4) });
  pageTag('your turn');
  say([[S[8], ['when you hear', 'because...'], [[1, 'because...']]], [when('listen'), ['listen to what', 'comes after.'], [[1, 'after.']]],
       [when('often'), ['how often do you', 'just say yes?'], [[1, 'yes?']]]], S[8]);
},
];
