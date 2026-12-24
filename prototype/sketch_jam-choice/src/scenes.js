// =====================================================================
//  SCENES — Too Many Jams (Iyengar & Lepper, 2000), sketchbook. Every time comes from the narration: when('word', n).
//  Shared helpers (person, say, speech, iconPeople, stamp, ...) live in ../sketch_kit/people.js.
//  Cast: YOU (a shopper, terracotta t-shirt) · two psychologists (lab coats) · jars of jam.
// =====================================================================

const GY = 1235;
const HITS = [when('nothing'), when('attention'), when('jar'), when('times'), when('missing')];
const JAMS = ['#c0392b', '#8e3b5f', '#e67e22', '#d4a017', '#6c3483', '#a93226', '#7d6608', '#cb4335'];

// a jar of jam: (x, y) = bottom centre, s = scale (height ≈ 80 s)
function jar(x, y, s, col, key, a = 1) {
  if (a <= 0) return;
  const w = 26 * s, h = 62 * s, B = sketchBox(x - w, y - h, 2 * w, h, 8 * s, 0.03);
  gfill(B, col, { key: key + 'f', off: [2, 2], a });
  gline(B, { closed: true, key: key + 'o', w: Math.max(2, 3 * s), second: false, a });
  const L = sketchBox(x - w * 1.08, y - h - 16 * s, 2.16 * w, 16 * s, 3, 0.03);
  gfill(L, '#f1e2b8', { key: key + 'lf', off: [1, 1], a }); gline(L, { closed: true, key: key + 'lo', w: Math.max(2, 3 * s), second: false, a });
  gfill(sketchBox(x - w * 0.6, y - h * 0.65, w * 1.2, h * 0.35, 2, 0.02), '#fffdf6', { key: key + 'lb', off: [0, 0], a: a * 0.9 });
}
// a grid of jars: cols x rows from (x0, y0) bottom-left of the first jar, spacing dx, dy; k = 0..1 how many are on the table
function jarGrid(x0, y0, cols, rows, dx, dy, s, key, k = 1) {
  const n = cols * rows, on = Math.ceil(n * clamp(k));
  for (let i = 0; i < on; i++) jar(x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy, s, JAMS[(i * 3) % JAMS.length], key + i);
}
// a table top with two legs
function table(x0, x1, y, key, part = 1) {
  const T = [[x0, y], [x1, y], [x1 - 15, y + 40], [x0 + 15, y + 40]];
  gfill(T, SK.wood, { key: key + 'f', off: [4, 4], a: clamp(part * 2) }); gline(T, { closed: true, key, w: 5, part });
  for (const x of [x0 + 40, x1 - 40]) gline([[x, y + 40], [x, GY]], { key: key + 'lg' + x, w: 5, second: false, part });
}
// the two 100-shopper grids for "who buys": left = 24 jams (3 of 100), right = 6 jams (30 of 100)
function buyGrids(tL, tR) {
  handLetter('24 jams', 300, 565, 52, { face: 'marker', col: SK.ink, key: 'bgl', reveal: ev(tL - 0.6, 0.3) });
  iconPeople(150, 625, 10, 10, 34, 3, ev(tL, 0.6), 'gl', SK.red);
  handLetter('6 jams', 760, 565, 52, { face: 'marker', col: SK.ink, key: 'bgr', reveal: ev(tR - 0.6, 0.3) });
  if (TT >= tR - 0.6) iconPeople(610, 625, 10, 10, 34, 30, ev(tR, 1.2), 'gr', SK.green);
  if (TT >= tL) handLetter('~3% buy', 300, 1120, 52, { face: 'marker', col: SK.red, key: 'bvl', reveal: ev(tL + 0.4, 0.3) });
  if (TT >= tR) handLetter('~30% buy', 760, 1120, 52, { face: 'marker', col: SK.green, key: 'bvr', reveal: ev(tR + 0.8, 0.3) });
}

const SCENES = [
// ---- 1. so many jams: a full first frame ---------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g1', GY);
  handLetter('SO MANY JAMS.', 540, 380, 100, { face: 'marker', col: SK.ink, key: 'h1', reveal: 1 });
  if (TT >= when('nothing')) handLetter('YOU BUY NONE.', 540, 490, 90, { face: 'marker', col: SK.red, key: 'h2', reveal: ev(when('nothing'), 0.3) });
  table(90, 590, 830, 'tb1');
  jarGrid(130, 640, 6, 3, 80, 95, 0.85, 'j1', TT / 1.2);
  const tasted = TT >= when('taste');
  person(770, onGround(GY, 105), 105, { key: 'hero', mood: TT >= when('nothing') ? 'puzzled' : (tasted ? 'happy' : 'wow'), look: [-1, -0.2], arms: [-1.2, tasted ? 0.6 : -1.2] });
  if (TT >= when('walk')) arrowPencil([[700, 1290], [820, 1290], [930, 1280]], ev(when('walk'), 0.5), { key: 'aw1', w: 4 });
  say([[S[0], ['a table piled', 'with jam.'], [[1, 'jam.']]], [when('taste'), ['you taste a few...'], [[0, 'taste']]], [when('walk'), ['...and walk away', 'with nothing.'], [[1, 'nothing.']]]], S[0]);
},
// ---- 2. 2000, a grocery store in California -------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' }); ground('g2', GY);
  // the shop awning
  const ap = ev(when('grocery') - 0.3, 0.5);
  for (let i = 0; i < 6; i++) { const x = 130 + i * 130, P = [[x, 560], [x + 130, 560], [x + 130, 640], [x, 640]];
    gfill(P, i % 2 ? '#fffdf6' : '#e6b7a6', { key: 'aw' + i, off: [3, 3], a: clamp(ap * 2 - i * 0.15) }); }
  gline([[130, 560], [910, 560], [910, 640], [130, 640]], { closed: true, key: 'awo', w: 5, part: ap });
  handLetter('GROCERY', 520, 520, 60, { face: 'marker', col: SK.ink, key: 'gr2', reveal: ev(when('grocery'), 0.3) });
  handLetter('California', 540, 450, 56, { col: SK.graph, key: 'ca2', reveal: ev(when('california'), 0.4) });
  // the tasting booth
  if (TT >= when('booth') - 0.6) {
    table(330, 750, 980, 'tb2', ev(when('booth') - 0.6, 0.4));
    jarGrid(380, 975, 6, 1, 64, 0, 0.7, 'j2', ev(when('booth'), 0.5));
    handLetter('free tasting', 540, 800, 50, { face: 'marker', col: SK.red, key: 'ft2', reveal: ev(when('tasting'), 0.4) });
  }
  if (TT >= when('psychologists')) [[200, 0], [880, 1]].forEach(([x, i]) =>
    person(x, onGround(GY, 50), 50, { key: 'ps' + i, outfit: 'coat', glasses: !i, hair: i ? 'mop' : 'short', hairCol: i ? '#2f2620' : '#555', mood: 'happy', look: [i ? -1 : 1, 0], arms: [-1.2, -1.2] }));
  pageTag('2000');
  say([[S[1], ['the year 2000.'], [[0, '2000.']]], [when('fancy'), ['a fancy grocery store', 'in California.'], [[1, 'California.']]], [when('psychologists'), ['a jam', 'tasting booth.'], [[1, 'tasting booth.']]]], S[1]);
},
// ---- 3. big table or small table -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g3', GY);
  table(90, 500, 900, 'tb3a', ev(S[2], 0.4));
  jarGrid(130, 760, 6, 4, 64, 70, 0.62, 'j3a', ev(when('shows'), 1));
  handLetter('24 jams', 295, 560, 56, { face: 'marker', col: SK.ink, key: 'l3a', reveal: ev(when('jams'), 0.3) });
  if (TT >= when('other') - 0.3) {
    table(580, 900, 900, 'tb3b', ev(when('other') - 0.3, 0.4));
    jarGrid(660, 830, 3, 2, 80, 70, 0.62, 'j3b', ev(when('other'), 0.6));
    handLetter('6 jams', 740, 560, 56, { face: 'marker', col: SK.ink, key: 'l3b', reveal: ev(when('other') + 0.3, 0.3) });
  }
  handLetter('days A', 295, 640, 40, { col: SK.graph, key: 'd3a', reveal: ev(when('days', 1), 0.3) });
  if (TT >= when('days', 2)) handLetter('days B', 740, 640, 40, { col: SK.graph, key: 'd3b', reveal: ev(when('days', 2), 0.3) });
  // the coupon
  if (TT >= when('coupon') - 0.2) { const k = ev(when('coupon') - 0.2, 0.4), C = sketchBox(360, 1020, 360, 150, 8, 0.03);
    gfill(C, SK.tape, { key: 'cpf', off: [5, 5], a: clamp(k * 2) });
    ctx.save(); ctx.setLineDash([14, 10]); gline(C, { closed: true, key: 'cp', w: 4, part: k }); ctx.restore();
    handLetter('COUPON', 540, 1115, 56, { face: 'marker', col: SK.terra, key: 'cpt', reveal: ev(when('coupon'), 0.3) }); }
  pageTag('big or small');
  say([[S[2], ['some days:', '24 jams.'], [[1, '24 jams.']]], [when('other'), ['other days:', 'only 6.'], [[1, 'only 6.']]], [when('everyone'), ['everyone who stops', 'gets a coupon.'], [[1, 'coupon.']]]], S[2]);
},
// ---- 4. who stops: 60% vs 40% ------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' });
  handLetter('WHO STOPS?', 540, 480, 76, { face: 'marker', col: SK.ink, key: 't4', reveal: ev(S[3], 0.4) });
  handLetter('24 jams', 300, 600, 50, { face: 'marker', col: SK.ink, key: 'l4a', reveal: ev(when('attention'), 0.3) });
  iconPeople(170, 680, 5, 2, 64, 6, ev(when('shoppers'), 0.8), 'i4a', SK.terra);
  handLetter('~60%', 300, 930, 72, { face: 'marker', col: SK.terra, key: 'v4a', reveal: ev(when('shoppers') + 0.6, 0.3) });
  if (TT >= when('compared')) {
    handLetter('6 jams', 760, 600, 50, { face: 'marker', col: SK.ink, key: 'l4b', reveal: ev(when('compared'), 0.3) });
    iconPeople(630, 680, 5, 2, 64, 4, ev(when('percent', 2) - 0.4, 0.6), 'i4b', SK.graph);
    handLetter('~40%', 760, 930, 72, { face: 'marker', col: SK.graph, key: 'v4b', reveal: ev(when('percent', 2), 0.3) });
  }
  if (TT >= when('attention')) checkMark(300, 1060, 1.2, ev(when('attention') + 0.3, 0.3), SK.green, 'ck4');
  pageTag('attention');
  say([[S[3], ['the big table', 'wins attention.'], [[1, 'attention.']]], [when('about', 1), ['about 60% stop.', 'small table: 40%.'], [[0, '60%']]]], S[3]);
},
// ---- 5. who buys: the big table ---------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' });
  handLetter('WHO BUYS?', 540, 470, 70, { face: 'marker', col: SK.ink, key: 't5', reveal: ev(when('buys'), 0.4) });
  buyGrids(when('percent', 3), 1e9);
  pageTag('buying');
  say([[S[4], ['but who actually', 'buys?'], [[1, 'buys?']]], [when('big', 2), ['big table: only', 'about 3% buy a jar.'], [[1, '3%']]]], S[4]);
},
// ---- 6. who buys: the small table -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'ruled' });
  handLetter('WHO BUYS?', 540, 470, 70, { face: 'marker', col: SK.ink, key: 't5', reveal: 1 });
  buyGrids(S[5] - 3, when('small', 2));
  stamp('10x MORE', 560, 1215, when('times'), -0.07, 's6');
  pageTag('buying');
  say([[S[5], ['small table:', 'about 30%.'], [[1, '30%.']]], [when('roughly'), ['roughly ten times more,', 'with fewer choices.'], [[0, 'ten times more,']]]], S[5]);
},
// ---- 7. the twist: dozens of studies ----------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g7', GY);
  handLetter('DOZENS OF STUDIES', 540, 480, 64, { face: 'marker', col: SK.ink, key: 't7', reveal: ev(when('dozens'), 0.4) });
  // a stack of papers
  for (let i = 0; i < 6; i++) { const k = ev(when('reviews') + i * 0.12, 0.3), P = sketchBox(130 + i * 14, 620 - i * 14, 280, 340, 6, 0.03);
    if (k <= 0) continue;
    gfill(P, '#fffdf6', { key: 'pp' + i, off: [4, 4], a: clamp(k * 2) }); gline(P, { closed: true, key: 'ppo' + i, w: 4, part: k });
    if (i === 5) for (let j = 0; j < 5; j++) gpencil([[230, 680 + j * 50], [440, 680 + j * 50]], { key: 'pl' + j, w: 3, a: 0.6, part: ev(when('reviews') + 0.8 + j * 0.1, 0.2) }); }
  // the effect meter: needle near zero
  if (TT >= when('effect') - 0.2) {
    const cx = 720, cy = 940, r = 150, k = ev(when('effect') - 0.2, 0.4);
    gline(arcPts(cx, cy, r, Math.PI, TAU, 24), { key: 'em', w: 6, part: k });
    const a = Math.PI + lerp(0.5, 0.08, EZ.io(ev(when('small', 3), 0.8))) * Math.PI;
    gline([[cx, cy], [cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8]], { key: 'emn', w: 7, col: SK.red, second: false, a: clamp(k * 2) });
    handLetter('none', 600, 990, 38, { col: SK.graph, key: 'em0', reveal: k });
    handLetter('big', 845, 990, 38, { col: SK.graph, key: 'em1', reveal: k });
    handLetter('the effect', 720, 1060, 46, { col: SK.ink, key: 'eml', reveal: ev(when('effect'), 0.3) });
  }
  stamp('OFTEN SMALL', 540, 1170, when('missing'), -0.05, 's7');
  pageTag('the twist');
  say([[S[6], ["here's the twist."], [[0, 'twist.']]], [when('later'), ['reviews of dozens', 'of studies...'], [[0, 'dozens']]], [when('found'), ['...the effect is often', 'small, or missing.'], [[1, 'missing.']]]], S[6]);
},
// ---- 8. when choice freezes you -------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g8', GY);
  handLetter('FROZEN WHEN...', 540, 480, 70, { face: 'marker', col: SK.blue, key: 't8', reveal: ev(when('freeze'), 0.4) });
  if (TT >= when('hard')) { checkMark(150, 610, 1, ev(when('hard'), 0.3), SK.blue, 'c8a');
    handLetter('the choice is hard', 210, 625, 50, { col: SK.ink, align: 'left', key: 'l8a', reveal: ev(when('hard'), 0.4) }); }
  if (TT >= when('know')) { checkMark(150, 720, 1, ev(when('know'), 0.3), SK.blue, 'c8b');
    handLetter("you don't know", 210, 735, 50, { col: SK.ink, align: 'left', key: 'l8b', reveal: ev(when('know'), 0.4) });
    handLetter('what you want', 210, 800, 50, { col: SK.ink, align: 'left', key: 'l8c', reveal: ev(when('want'), 0.4) }); }
  const fz = TT >= when('freeze');
  person(540, onGround(GY, 70), 70, { key: 'hero', mood: fz ? 'scared' : 'puzzled', look: [0, -1], arms: [-1.2, -1.2], shake: fz ? 2 : 0 });
  if (fz) { const k = ev(when('freeze'), 0.5); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; gline([[540 + Math.cos(a) * 150, 1080 + Math.sin(a) * 150], [540 + Math.cos(a) * 190, 1080 + Math.sin(a) * 190]], { key: 'fr' + i, w: 4, col: SK.glass, second: false, part: k }); } }
  pageTag('when?');
  say([[S[7], ['too many options', 'can freeze you...'], [[1, 'freeze']]], [when('mainly'), ["...when it's hard and", "you don't know what you want."], [[1, 'want.']]]], S[7]);
},
// ---- 9. your turn ---------------------------------------------------------------------------------------
() => {
  sketchPage({ grid: 'dots' }); ground('g9', GY);
  handLetter('TOO MANY OPTIONS?', 540, 480, 66, { face: 'marker', col: SK.red, key: 't9', reveal: ev(when('options', 2), 0.4) });
  for (let i = 0; i < 8; i++) {
    const x = 130 + (i % 4) * 200, y = 560 + Math.floor(i / 4) * 150, k = ev(S[8] + 0.2 + i * 0.12, 0.3), P = sketchBox(x, y, 160, 110, 6, 0.03);
    if (k <= 0) continue;
    gfill(P, '#fffdf6', { key: 'o9f' + i, off: [4, 4], a: clamp(k * 2) }); gline(P, { closed: true, key: 'o9' + i, w: 4, part: k });
    jar(x + 80, y + 95, 0.55, JAMS[(i * 3) % JAMS.length], 'oj' + i, clamp(k * 2));
  }
  person(540, onGround(GY, 76), 76, { key: 'hero', mood: 'puzzled', look: [0, -1], arms: [-1.2, -1.2] });
  pageTag('your turn');
  say([[S[8], ['where are too many', 'options stopping you?'], [[1, 'stopping']]], [when('tell'), ['tell me below.'], [[0, 'below.']]]], S[8]);
},
];
