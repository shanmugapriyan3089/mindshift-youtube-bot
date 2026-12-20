// =====================================================================
//  SCENES — The Invisible Gorilla (Simons & Chabris, 1999), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a viewer, terracotta t-shirt) · two teams of players (white / black shirts) · a person in a gorilla suit.
// =====================================================================

const GY = 1235;
const HITS = [when('huge'), when('thumps'), when('gorilla', 2), when('half'), when('blind')];
const FUR = '#3d3631', WHITE_TEE = '#fffdf6', BLACK_TEE = '#3b3b3b';

// a doodle gorilla (a person in a suit); (x, gy) = between the feet on the ground, s = scale (height ≈ 315 s)
function gorilla(x, gy, s, key, o = {}) {
  const a = o.a ?? 1, thump = o.thump ?? 0, step = o.step ?? 0;
  const hipY = gy - 120 * s, shY = gy - 225 * s, headY = gy - 268 * s;
  for (const k of [-1, 1]) gline([[x + k * 30 * s, hipY], [x + k * 36 * s + k * step * 14 * s * Math.sin(TT * 10), gy - 6]], { w: 26 * s, col: FUR, key: key + 'lg' + k, a, second: false });
  gfill(loopPts(x, gy - 170 * s, 72 * s, 82 * s, 0, 0, 30), FUR, { key: key + 'bf', off: [0, 0], a });
  gline(loopPts(x, gy - 170 * s, 72 * s, 82 * s, 0.05), { w: 4, key: key + 'bo', a });
  gfill(loopPts(x, gy - 178 * s, 40 * s, 46 * s, 0, 0, 24), '#6b5f57', { key: key + 'cf', off: [0, 0], a });
  for (const k of [-1, 1]) {
    const sh = [x + k * 60 * s, shY + 12 * s];
    const up = thump ? (Math.sin(TT * 14 + (k > 0 ? Math.PI : 0)) > 0 ? 1 : 0) : 0;
    const hd = thump ? [x + k * 24 * s, gy - 192 * s + (1 - up) * 26 * s] : [x + k * 94 * s, gy - 42 * s];
    const el = thump ? [x + k * 98 * s, gy - 150 * s] : [x + k * 92 * s, gy - 132 * s];
    gline([sh, el, hd], { w: 24 * s, col: FUR, key: key + 'ar' + k, a, second: false });
    gfill(loopPts(hd[0], hd[1], 17 * s, 15 * s, 0), FUR, { key: key + 'hn' + k, off: [0, 0], a });
  }
  gfill(loopPts(x, headY, 44 * s, 46 * s, 0, 0, 28), FUR, { key: key + 'hf', off: [0, 0], a });
  gline(loopPts(x, headY, 44 * s, 46 * s, 0.05), { w: 4, key: key + 'ho', a });
  gfill(loopPts(x, headY + 12 * s, 30 * s, 25 * s, 0, 0, 24), '#a8968a', { key: key + 'fp', off: [0, 0], a });
  for (const k of [-1, 1]) gfill(loopPts(x + k * 12 * s, headY + 2 * s, 4.5 * s, 4.5 * s, 0), SK.ink, { key: key + 'ey' + k, off: [0, 0], a });
  gline([[x - 12 * s, headY - 8 * s], [x + 12 * s, headY - 8 * s]], { w: 5 * s, key: key + 'br', a, second: false });
  gline([[x - 11 * s, headY + 26 * s], [x + 11 * s, headY + 26 * s]], { w: 3, key: key + 'mo', a, second: false });
}
// a basketball
function bball(x, y, r, key, a = 1) {
  gfill(loopPts(x, y, r, r, 0, 0, 20), '#e39a4c', { key: key + 'f', off: [2, 2], a });
  gline(loopPts(x, y, r, r, 0.06), { w: 3, key: key + 'o', a });
  gline([[x - r, y], [x + r, y]], { w: 2, key: key + 'h', second: false, a });
  gline([[x, y - r], [x, y + r]], { w: 2, key: key + 'v', second: false, a });
}
// where a ball being passed around `pts` is at time t (one pass every `per` seconds)
function passAt(pts, t, per) {
  const u = Math.max(0, t) / per, i = Math.floor(u) % pts.length, f = u - Math.floor(u);
  const P0 = pts[i], P1 = pts[(i + 1) % pts.length];
  return [lerp(P0[0], P1[0], f), lerp(P0[1], P1[1], f) - Math.sin(Math.PI * f) * 70];
}
// tally marks: n strokes, groups of five
function tally(x, y, n, key, h = 80) {
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5), j = i % 5, gx = x + g * 130;
    if (j < 4) gline([[gx + j * 24, y], [gx + j * 24 + 3, y + h]], { w: 5, key: key + i, second: false });
    else gline([[gx - 14, y + h * 0.8], [gx + 86, y + h * 0.15]], { w: 5, key: key + i, second: false });
  }
}
// viewfinder corners: "this is the video"
function viewfinder(x0, y0, x1, y1, part, key) {
  const L = 60;
  [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]].forEach(([x, y, dx, dy], i) =>
    gpencil([[x + dx * L, y], [x, y], [x, y + dy * L]], { key: key + i, w: 4, a: 0.8, part }));
}
// the six players: whites at 160/440/720, blacks at 300/580/860
const PLAY_X = [160, 300, 440, 580, 720, 860];
function players(r, key, o = {}) {
  PLAY_X.forEach((x, i) => {
    if (o.only === 'white' && i % 2) return;
    person(x, onGround(GY, r), r, { key: key + i, shirt: i % 2 ? BLACK_TEE : WHITE_TEE, hair: i % 3 ? 'short' : 'mop', hairCol: ['#2f2620', '#7a5a3c', '#555'][i % 3],
                                    mood: 'calm', look: [i < 3 ? 1 : -1, -0.3], arms: [-1.2, -1.2] });
  });
}
const WHITE_HANDS = (r) => [0, 2, 4].map((i) => [PLAY_X[i], onGround(GY, r) + r * 1.6]);

const SCENES = [
// ---- 1. count the passes: a full first frame ------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('COUNT THE', 540, 370, 100, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  handLetter('PASSES.', 540, 480, 110, { face: 'marker', col: SK.red, key: 'h2', reveal: 1 });
  const hu = TT >= when('huge');
  if (hu) gorilla(830, GY, 0.95, 'gh1', { a: 0.3 * ev(when('huge'), 0.6) });
  // a ball flies across the hero's view from the first second
  const [bx, by] = passAt([[150, 700], [780, 640]], TT + 0.6, 1.2);
  bball(bx, by, 30, 'b1');
  person(450, onGround(GY, 110), 110, { key: 'hero', mood: hu ? 'puzzled' : 'calm', look: [(bx - 450) / 300, -0.8], arms: [-1.2, -1.2] });
  if (TT >= when('counting')) { tally(110, 870, Math.min(9, Math.floor((TT - when('counting')) * 1.3) + 1), 't1', 60); }
  if (TT >= when('white', 1)) handLetter('white only', 200, 1000, 44, { col: SK.graph, key: 'wo1', reveal: ev(when('white', 1), 0.4) });
  if (hu) handLetter('?', 830, 860, 100, { face: 'marker', col: SK.red, key: 'q1', reveal: ev(when('huge') + 0.3, 0.2) });
  say([[S[0], ["you're counting", 'basketball passes.'], [[1, 'passes.']]], [when('white', 1), ['white shirts only.', 'easy.'], [[1, 'easy.']]],
       [when('something'), ['but something HUGE', 'is about to walk by.'], [[0, 'HUGE']]]], S[0]);
},
// ---- 2. 1999, Harvard: two teams ------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  handLetter('HARVARD', 540, 460, 72, { face: 'marker', col: SK.ink, key: 'hv', reveal: ev(when('harvard'), 0.4) });
  viewfinder(100, 600, 940, 1270, ev(when('film'), 0.5), 'vf2');
  const r = 42;
  if (TT >= when('teams')) players(r, 'p2', { only: TT >= when('black') ? null : 'white' });
  if (TT >= when('white', 2)) { gfill(sketchBox(250, 650, 40, 40, 4), WHITE_TEE, { key: 'sw2a', off: [2, 2] }); gline(sketchBox(250, 650, 40, 40, 4), { closed: true, key: 'sw2ao', w: 3 });
    handLetter('white', 360, 685, 46, { col: SK.ink, key: 'lw2', reveal: ev(when('white', 2), 0.3) }); }
  if (TT >= when('black')) { gfill(sketchBox(570, 650, 40, 40, 4), BLACK_TEE, { key: 'sw2b', off: [2, 2] });
    handLetter('black', 680, 685, 46, { col: SK.ink, key: 'lb2', reveal: ev(when('black'), 0.3) }); }
  if (TT >= when('passing')) { const [bx, by] = passAt(WHITE_HANDS(r), TT - when('passing'), 0.8); bball(bx, by, 22, 'b2'); }
  pageTag('1999');
  say([[S[1], ['1999, Harvard.']], [when('teams'), ['two teams: white', 'and black.'], [[0, 'white']]], [when('passing'), ['passing', 'basketballs.'], [[1, 'basketballs.']]]], S[1]);
},
// ---- 3. your job: count the white passes ------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  const cp = ev(when('count', 1) - 0.3, 0.4), P = sketchBox(110, 430, 500, 440, 10, 0.03);
  gfill(P, '#fffdf6', { key: 'cdf', off: [5, 5], a: clamp(cp * 2) }); gline(P, { closed: true, key: 'cd', w: 5, part: cp });
  handLetter('WHITE PASSES', 360, 510, 46, { face: 'marker', col: SK.graph, key: 'cdh', reveal: ev(when('white', 3), 0.4) });
  if (TT >= when('passes', 2)) tally(170, 600, Math.min(9, Math.floor((TT - when('passes', 2)) * 1.6) + 1), 't3', 90);
  if (TT >= when('ball')) bball(360, 790, 34, 'b3');
  if (TT >= when('lose')) { const [x0, x1] = handLetter("don't lose count!", 360, 960, 48, { face: 'marker', col: SK.ink, key: 'dl3', reveal: ev(when('lose') - 0.3, 0.4) });
    underline(x0, x1, 985, { col: SK.red, part: ev(when('lose') + 0.3, 0.3) }); }
  person(790, onGround(GY, 66), 66, { key: 'hero', mood: 'puzzled', look: [-1, -0.6], arms: [-1.2, 0.5] });
  pencilTool(700, 1000, -0.75, 1);
  pageTag('your job');
  say([[S[2], ['your job is simple.'], [[0, 'simple.']]], [when('count', 1), ['count the', 'white passes.'], [[1, 'white passes.']]], [when('lose'), ["don't lose count."], [[0, 'count.']]]], S[2]);
},
// ---- 4. a gorilla walks into the middle -------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g4', GY);
  viewfinder(100, 450, 940, 1270, 1, 'vf4');
  const r = 38, XS = [140, 260, 800, 900];
  XS.forEach((x, i) => person(x, onGround(GY, r), r, { key: 'pl4' + i, shirt: i % 2 ? BLACK_TEE : WHITE_TEE, hair: i % 2 ? 'short' : 'mop', mood: 'calm', look: [i < 2 ? 1 : -1, -0.3], arms: [-0.3, -0.3] }));
  const [bx, by] = passAt([[140, onGround(GY, r) + 60], [800, onGround(GY, r) + 60]], TT - S[3], 1.1); bball(bx, by, 20, 'b4');
  if (TT >= when('gorilla', 1) - 0.2) {
    const k = EZ.io(ev(when('gorilla', 1) - 0.2, Math.max(0.6, when('stops') - when('gorilla', 1)))), th = TT >= when('thumps');
    gorilla(lerp(900, 530, k), GY, 1.1, 'go4', { thump: th ? 1 : 0, step: k < 1 ? 1 : 0, a: clamp(k * 3) });
    if (th) { handLetter('THUMP', 530, 740, 72, { face: 'marker', col: SK.ink, key: 'th4', reveal: ev(when('thumps'), 0.2) });
      sparkle(530, 1040, 120, ((TT - when('thumps')) * 2) % 1, 'sp4', SK.ink); }
  }
  if (TT >= when('suit')) handLetter('a person in a suit', 520, 560, 44, { col: SK.graph, key: 'su4', reveal: ev(when('suit'), 0.5) });
  pageTag('halfway');
  say([[S[3], ['halfway through:', 'a gorilla suit.'], [[1, 'gorilla']]], [when('middle'), ['into the middle.'], [[0, 'middle.']]], [when('thumps'), ['it thumps', 'its chest.'], [[1, 'chest.']]]], S[3]);
},
// ---- 5. it leaves; "did you see the gorilla?" ----------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g5', GY);
  if (TT < when('walks', 2) + 2) { const k = EZ.io(ev(when('walks', 2), 1.8)); gorilla(lerp(560, 960, k), GY, 0.8, 'go5', { step: 1, a: 1 - k }); }
  if (TT >= when('ends') && TT < when('proudly') - 0.1) stamp('THE END', 540, 560, when('ends'), -0.06, 's5');
  const ask = TT >= when('gorilla', 2) - 0.3;
  person(280, onGround(GY, 66), 66, { key: 'hero', mood: ask ? 'wow' : (TT >= when('proudly') ? 'happy' : 'calm'), look: [ask ? 1 : 0, -0.4], arms: TT >= when('proudly') && !ask ? [0.6, -1.2] : [-1.2, -1.2] });
  if (TT >= when('proudly')) speech(90, 470, 380, 190, ['I counted', 'them all!'], [280, 900], ev(when('proudly'), 0.4), 'sb5a', { size: 50 });
  if (TT >= when('ask')) person(760, onGround(GY, 62), 62, { key: 'exp5', outfit: 'coat', glasses: true, hair: 'short', hairCol: '#555', mood: 'calm', look: [-1, 0], arms: [-1.2, 0.3] });
  if (ask) { speech(510, 480, 410, 210, ['did you see', 'the gorilla?'], [760, 940], ev(when('gorilla', 2) - 0.3, 0.4), 'sb5b', { size: 50, face: 'marker' });
    handLetter('?!', 400, 820, 80, { face: 'marker', col: SK.red, key: 'q5', reveal: ev(when('gorilla', 2) + 0.4, 0.2) }); }
  pageTag('the question');
  say([[S[4], ['then it walks off.', 'the video ends.'], [[1, 'ends.']]], [when('proudly'), ['you proudly say', 'your number.'], [[1, 'number.']]], [when('ask'), ['did you see', 'the gorilla?'], [[1, 'gorilla?']]]], S[4]);
},
// ---- 6. about half never saw it ----------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g6', GY);
  handLetter('ABOUT HALF', 540, 470, 96, { face: 'marker', col: SK.red, key: 'ah6', reveal: ev(when('half'), 0.4) });
  iconPeople(280, 600, 5, 2, 130, 5, ev(when('half') + 0.2, 0.8), 'ip6', SK.red);
  if (TT >= when('never')) handLetter('never saw it', 540, 960, 58, { face: 'marker', col: SK.ink, key: 'ns6', reveal: ev(when('never'), 0.4) });
  stamp('NOT A GLIMPSE', 470, 1100, when('glimpse'), -0.05, 's6');
  if (TT >= when('there')) gorilla(850, GY, 0.42, 'go6', { a: clamp(ev(when('there'), 0.3) * 2) });
  pageTag('the result');
  say([[S[5], ['about half never', 'saw it.'], [[0, 'half']]], [when('not'), ['not a glimpse.'], [[0, 'glimpse.']]], [when('was'), ['it was right there.'], [[0, 'right there.']]]], S[5]);
},
// ---- 7. "I would see it" -----------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g7', GY);
  const miss = TT >= when('missed');
  person(300, onGround(GY, 70), 70, { key: 'hero', mood: miss ? 'puzzled' : (TT >= when('sure') ? 'happy' : 'calm'), look: [miss ? 1 : 0, -0.6], arms: miss ? [-1.2, -1.2] : [-1.2, 0.9] });
  if (TT >= when('sure')) speech(90, 430, 420, 190, ["I'd see it!"], [300, 900], ev(when('sure'), 0.3), 'sb7', { size: 58, face: 'marker' });
  if (TT >= when('shown')) {
    const tp = ev(when('shown') - 0.2, 0.4), TV = sketchBox(560, 650, 340, 250, 14, 0.03);
    gfill(TV, '#fffdf6', { key: 'tvf', off: [5, 5], a: clamp(tp * 2) }); gline(TV, { closed: true, key: 'tv', w: 5, part: tp });
    gline([[680, 900], [650, 960]], { key: 'tvl1', w: 4, second: false, part: tp }); gline([[780, 900], [810, 960]], { key: 'tvl2', w: 4, second: false, part: tp });
    if (TT >= when('different')) gorilla(730, 880, 0.62, 'go7', { a: clamp(ev(when('different'), 0.3) * 2) });
  }
  if (TT >= when('different')) { handLetter('a different', 730, 1030, 46, { face: 'marker', col: SK.ink, key: 'dv7a', reveal: ev(when('different'), 0.3) });
    handLetter('video?!', 730, 1095, 52, { face: 'marker', col: SK.red, key: 'dv7b', reveal: ev(when('video', 2), 0.3) }); }
  pageTag('so sure');
  say([[S[6], ['almost everyone', 'is so sure.'], [[1, 'sure.']]], [when('some'), ['some who missed it...'], [[0, 'missed']]], [when('different') - 0.3, ['...blamed a', 'different video.'], [[1, 'different video.']]]], S[6]);
},
// ---- 8. eyes vs attention: the twist ---------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g8', GY);
  // left: the eye saw it
  const ep = ev(when('eyes') - 0.2, 0.4);
  gline([...arcPts(300, 700, 120, Math.PI * 1.15, Math.PI * 1.85, 14)], { key: 'ey8a', w: 5, part: ep });
  gline([...arcPts(300, 540, 120, Math.PI * 0.15, Math.PI * 0.85, 14)], { key: 'ey8b', w: 5, part: ep });
  gfill(loopPts(300, 620, 34, 34, 0), SK.ink, { key: 'ey8i', off: [0, 0], a: clamp(ep * 2) });
  handLetter('EYES', 300, 500, 56, { face: 'marker', col: SK.ink, key: 'el8', reveal: ev(when('eyes'), 0.3) });
  if (TT >= when('saw', 2)) checkMark(300, 790, 1.3, ev(when('saw', 2), 0.3));
  // right: attention, a spotlight on the ball only
  if (TT >= when('attention')) {
    const ap = ev(when('attention'), 0.5);
    handLetter('ATTENTION', 720, 500, 52, { face: 'marker', col: SK.ink, key: 'al8', reveal: ap });
    scribbleFill([[700, 545], [740, 545], [820, 760], [620, 760]], SK.hilite, { key: 'cone8', gap: 12, w: 4, part: ap, base: 0.2 });
    bball(720, 780, 34, 'b8');
    const xp = ev(when('attention') + 0.7, 0.3);
    gline([[660, 830], [780, 930]], { key: 'x8a', w: 7, col: SK.red, second: false, part: xp }); gline([[780, 830], [660, 930]], { key: 'x8b', w: 7, col: SK.red, second: false, part: ev(when('attention') + 0.85, 0.3) });
  }
  if (TT >= when('focusing')) gorilla(860, GY, 0.42, 'go8', { a: 0.3 });
  person(180, onGround(GY, 52), 52, { key: 'hero', mood: 'puzzled', look: [1, -0.5], arms: [-1.2, -1.2] });
  stamp('BLIND SPOT', 570, 1090, when('blind'), -0.05, 's8');
  pageTag('the twist');
  say([[S[7], ['your eyes saw it.'], [[0, 'eyes']]], [when('attention') - 0.3, ['your attention', "didn't."], [[0, 'attention']]], [when('focusing'), ['focus hard on one', 'thing: blind to all.'], [[1, 'blind']]]], S[7]);
},
// ---- 9. your turn -------------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  if (TT >= when('gorilla', 3)) gorilla(770, GY, 1.0, 'go9', { a: clamp(ev(when('gorilla', 3), 0.5) * 2) });
  person(450, onGround(GY, 80), 80, { key: 'hero', mood: 'puzzled', look: [-0.6, -0.6], arms: [-1.2, -1.2] });
  if (TT >= when('gorilla', 3)) handLetter('what are YOU', 540, 470, 80, { face: 'marker', col: SK.ink, key: 'w9a', reveal: ev(when('gorilla', 3), 0.4) });
  if (TT >= when('missing')) handLetter('MISSING?', 540, 585, 96, { face: 'marker', col: SK.red, key: 'w9b', reveal: ev(when('missing'), 0.3) });
  if (TT >= when('counting', 2)) tally(110, 700, Math.min(9, Math.floor((TT - when('counting', 2)) * 2) + 1), 't9', 70);
  pageTag('your turn');
  say([[S[8], ['what gorilla are', 'YOU missing?'], [[1, 'missing?']]], [when('busy'), ["while you're busy", 'counting passes?'], [[1, 'counting passes?']]], [when('tell'), ['tell me in', 'the comments.'], [[1, 'comments.']]]], S[8]);
},
];
