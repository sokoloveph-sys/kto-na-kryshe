// The "place and roof" card: where the house stands and what its roof is made of, layer by layer.
// ROOFS lists the layers from the sky down to the room; texts live in PLACE and LAYER, one entry per language.
const ROOFS = {
  village: ['clay', 'batten', 'counter', 'membrane', 'wool', 'vapor'],
  villa: ['solar', 'seam', 'boards', 'counter', 'membrane', 'wool', 'vapor'],
  greek: ['clay', 'batten', 'counter', 'membrane', 'boards', 'wool', 'vapor'],
  brick: ['old', 'batten', 'counter', 'membrane', 'wool', 'vapor'],
  cabin: ['rib', 'batten', 'counter', 'membrane', 'wool', 'vapor'],
  chalet: ['snow', 'stone', 'batten', 'counter', 'membrane', 'wool', 'vapor'],
  castle: ['slate', 'boards', 'counter', 'membrane', 'wool', 'vapor'],
};
const ROOFTEXT = {
  ru: {
    roof: 'Крыша по слоям', tap: 'Нажмите на слой', back: 'Играть', next: 'К заданию', open: 'Показать, из чего сделана крыша', note: 'Это схема. Точный состав для вашего дома подберёт мастер.',
    place: {
      village: 'Село на севере от Кишинёва, в излучине реки Реут. Вокруг известняковые скалы, а в скале вырублен старый монастырь. Это музей под открытым небом Старый Орхей.',
      villa: 'Область в центре Италии, главный город Флоренция. Холмы, виноградники и кипарисы. Солнца много, поэтому на крыше Василе стоят панели.',
      greek: 'Деревня на холме в центре острова Санторини, в Эгейском море. Когда-то она была столицей острова, сверху видно море со всех сторон. Дождь здесь редкость, но у Василе всё равно течёт.',
      brick: 'Графство на севере Англии: зелёные холмы, каменные ограды и дождь в любое время года. Для дома с дырой в крыше место самое неудачное.',
      cabin: 'Самое большое озеро Финляндии, на юго-востоке страны. Тысячи островов, лес до самой воды, а в озере живёт редкая сайменская нерпа.',
      chalet: 'Горная деревня на юге Швейцарии, у подножия горы Маттерхорн, на высоте около 1600 метров. Машинам с бензиновым мотором въезд закрыт. Снег лежит долго и давит на крышу.',
      castle: 'Край в центре Румынии, окружённый Карпатами. Здесь стоят старые крепости и ходят легенды о Дракуле. Барон Капля боится только одного: протечки.',
    },
    layer: {
      clay: ['Керамическая черепица', 'Обожжённая глина. Первой встречает дождь, солнце и ветер.'], old: ['Старая черепица с дырами', 'Вода проходит внутрь. Эти дыры вы и чините тайком от Василе.'],
      seam: ['Фальцевый металл', 'Листы соединены высоким швом, и вода не попадает в стык.'], solar: ['Солнечные панели', 'Дают дому ток. Сначала проверяют крышу, потом ставят панели.'],
      rib: ['Профлист', 'Металл с волной. Лёгкий и быстро кладётся.'], stone: ['Каменные плиты', 'Старый способ в этих горах. Тяжёлые, их не сдувает ветер.'],
      snow: ['Снег', 'Тоже ложится на крышу. Мокрый снег очень тяжёлый, поэтому нужны прочные стропила.'], slate: ['Сланец', 'Природный камень, расколотый на тонкие плитки. Служит десятилетиями.'],
      batten: ['Обрешётка', 'Рейки поперёк ската. К ним крепят покрытие.'], counter: ['Контробрейка', 'Рейки вдоль ската. Под покрытием проходит воздух, и всё высыхает.'],
      membrane: ['Мембрана', 'Не пускает воду вниз, а пар из дома выпускает наружу.'], boards: ['Сплошной настил', 'Доски вплотную: ровная и прочная основа.'],
      wool: ['Стропила и утеплитель', 'Стропила держат крышу, утеплитель между ними держит тепло.'], vapor: ['Пароизоляция', 'Не пускает влажный воздух из комнат в утеплитель.'],
    },
  },
  ro: {
    roof: 'Acoperișul pe straturi', tap: 'Apasă pe un strat', back: 'Joacă', next: 'La misiune', open: 'Arată din ce e făcut acoperișul', note: 'Este o schemă. Straturile exacte pentru casa ta le alege meșterul.',
    place: {
      village: 'Sat la nord de Chișinău, într-un cot al râului Răut. În jur sunt stânci de calcar, iar în stâncă e săpată o mănăstire veche. Face parte din Orheiul Vechi, un muzeu în aer liber.',
      villa: 'Regiune din centrul Italiei, cu orașul principal Florența. Dealuri, vii și chiparoși. E mult soare, de aceea Vasile are panouri pe acoperiș.',
      greek: 'Sat pe un deal din centrul insulei Santorini, în Marea Egee. Cândva a fost capitala insulei, iar de sus se vede marea în toate părțile. Plouă rar aici, dar la Vasile tot curge.',
      brick: 'Comitat din nordul Angliei: dealuri verzi, garduri de piatră și ploaie în orice anotimp. Cel mai prost loc pentru o casă cu gaură în acoperiș.',
      cabin: 'Cel mai mare lac din Finlanda, în sud-estul țării. Mii de insule, pădure până la apă, iar în lac trăiește o focă rară, foca de Saimaa.',
      chalet: 'Sat de munte din sudul Elveției, la poalele muntelui Matterhorn, la vreo 1600 de metri. Mașinile pe benzină nu au voie să intre. Zăpada stă mult și apasă pe acoperiș.',
      castle: 'Regiune din centrul României, înconjurată de Carpați. Are cetăți vechi și legende despre Dracula. Baronul Picur se teme de un singur lucru: să nu-i curgă acoperișul.',
    },
    layer: {
      clay: ['Țiglă ceramică', 'Lut ars. Primește prima ploaia, soarele și vântul.'], old: ['Țiglă veche, cu găuri', 'Apa intră în casă. Găurile astea le repari pe ascuns.'],
      seam: ['Tablă fălțuită', 'Foile sunt unite printr-o îmbinare înaltă, iar apa nu intră în ea.'], solar: ['Panouri solare', 'Dau curent casei. Întâi se verifică acoperișul, apoi se pun panourile.'],
      rib: ['Tablă cutată', 'Metal ondulat. E ușoară și se montează repede.'], stone: ['Plăci de piatră', 'Metoda veche din acești munți. Sunt grele și nu le ia vântul.'],
      snow: ['Zăpadă', 'Și ea stă pe acoperiș. Zăpada udă e foarte grea, deci căpriorii trebuie să fie solizi.'], slate: ['Ardezie', 'Piatră naturală despicată în plăci subțiri. Ține zeci de ani.'],
      batten: ['Șipci', 'Se pun de-a curmezișul pantei. De ele se prinde învelitoarea.'], counter: ['Contrașipci', 'Se pun de-a lungul pantei. Pe sub învelitoare trece aerul și totul se usucă.'],
      membrane: ['Membrană', 'Nu lasă apa în jos, dar lasă aburul din casă să iasă.'], boards: ['Astereală', 'Scânduri lipite una de alta: o bază dreaptă și solidă.'],
      wool: ['Căpriori și izolație', 'Căpriorii țin acoperișul, iar izolația dintre ei ține căldura.'], vapor: ['Barieră de vapori', 'Nu lasă aerul umed din camere să ajungă în izolație.'],
    },
  },
  en: {
    roof: 'The roof, layer by layer', tap: 'Tap a layer', back: 'Play', next: 'To the mission', open: 'Show what the roof is made of', note: 'This is a diagram. A roofer picks the exact layers for your house.',
    place: {
      village: 'A village north of Chișinău, in a bend of the Răut river. Limestone cliffs stand all around, with an old monastery cut into the rock. It is part of Old Orhei, an open-air museum.',
      villa: 'A region in central Italy; its main city is Florence. Hills, vineyards and cypress trees. There is plenty of sun, so Vasile has panels on the roof.',
      greek: 'A hilltop village in the middle of Santorini, in the Aegean Sea. It was once the capital of the island, and from the top you see the sea on every side. Rain is rare here, yet Vasile still has a leak.',
      brick: 'A county in the north of England: green hills, stone walls and rain in every season. The worst place for a house with a hole in the roof.',
      cabin: 'The largest lake in Finland, in the south-east of the country. Thousands of islands, forest down to the water, and a rare seal that lives only here.',
      chalet: 'A mountain village in the south of Switzerland, at the foot of the Matterhorn, about 1,600 metres up. Petrol cars are not allowed in. Snow stays for months and presses on the roof.',
      castle: 'A region in central Romania, ringed by the Carpathians. Old fortresses and tales of Dracula. Baron Drip fears only one thing: a leak.',
    },
    layer: {
      clay: ['Clay tiles', 'Baked clay. The first to meet rain, sun and wind.'], old: ['Old tiles with holes', 'Water gets in. These are the holes you fix in secret.'],
      seam: ['Standing-seam metal', 'The sheets join in a raised seam, so water stays out of the joint.'], solar: ['Solar panels', 'They power the house. Check the roof first, then fit the panels.'],
      rib: ['Ribbed metal sheet', 'Metal with waves. Light and quick to lay.'], stone: ['Stone slabs', 'The old way in these mountains. Heavy, so the wind cannot lift them.'],
      snow: ['Snow', 'It sits on the roof too. Wet snow is very heavy, so the rafters must be strong.'], slate: ['Slate', 'Natural stone split into thin tiles. It lasts for decades.'],
      batten: ['Battens', 'Strips across the slope. The covering is fixed to them.'], counter: ['Counter-battens', 'Strips down the slope. Air flows under the covering and keeps it dry.'],
      membrane: ['Membrane', 'Keeps water from going down, but lets steam from the house out.'], boards: ['Roof boards', 'Boards laid side by side: a flat, strong base.'],
      wool: ['Rafters and insulation', 'Rafters hold the roof up; the insulation between them holds the heat.'], vapor: ['Vapour barrier', 'Keeps damp air from the rooms out of the insulation.'],
    },
  },
};
// Each layer is painted flat on a 240 x 150 sheet, then tilted into place.
const PLY = (() => {
  const R = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`, base = f => R(0, 0, 240, 150, f), rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const tiles = (a, b) => base(b) + rep(6, r => rep(12, c => `<path d="M${c * 20} ${r * 25}h20v15a10 10 0 0 1-20 0z" fill="${(r * 5 + c * 3) % 4 ? a : b}" stroke="#0004"/>`));
  const slabs = (cs, w, h) => rep(Math.ceil(150 / h), r => rep(Math.ceil(240 / w) + 1, c => { const x = c * w - (r % 2 ? w / 2 : 0), l = Math.max(0, x), e = Math.min(240, x + w); return e > l ? R(l, r * h, e - l, Math.min(h, 150 - r * h), cs[(r * 7 + c * 5) % cs.length], 'stroke="#0005"') : ''; }));
  return {
    clay: () => tiles('#c8553a', '#a53f2a'), old: () => tiles('#7d8f6c', '#61734f') + '<ellipse cx="80" cy="60" rx="26" ry="17" fill="#1b1512"/><ellipse cx="172" cy="102" rx="20" ry="13" fill="#1b1512"/>',
    seam: () => base('#4a525c') + rep(8, i => R(i * 30 + 1, 0, 4, 150, '#7b8794') + R(i * 30 + 5, 0, 3, 150, '#2f353c')), solar: () => rep(3, i => R(i * 78 + 8, 14, 70, 122, '#17305e', 'stroke="#cfd8e3" stroke-width="3"') + rep(4, k => `<path d="M${i * 78 + 8} ${k * 24 + 38}h70M${i * 78 + 25.5 + k * 17.5 - 0} 14v122" stroke="#5f82bd" stroke-width="1.2"/>`)),
    rib: () => base('#8a5a44') + rep(12, i => R(i * 20, 0, 9, 150, '#a9745b') + R(i * 20 + 15, 0, 4, 150, '#64402f')), stone: () => slabs(['#8b8f92', '#767b80', '#9da1a3', '#6b7075'], 48, 38), slate: () => slabs(['#4d5866', '#5c6878', '#424c59'], 30, 25),
    snow: () => base('#f7fbff') + rep(9, i => `<ellipse cx="${(i * 67) % 240}" cy="${(i * 41) % 150}" rx="24" ry="9" fill="#dbe8f5"/>`), batten: () => rep(5, i => R(0, i * 31 + 5, 240, 12, '#d9a566', 'stroke="#8a5f2c"')), counter: () => rep(5, i => R(i * 53 + 7, 0, 13, 150, '#c98f4e', 'stroke="#7d5424"')),
    membrane: () => base('#cfdde8') + R(0, 72, 240, 5, '#8fa9bf') + rep(8, i => `<path d="M${i * 30 + 8} 30h14M${i * 30 + 8} 112h14" stroke="#7f9ab2" stroke-width="3"/>`), boards: () => rep(6, i => R(0, i * 25, 240, 25, i % 2 ? '#dcae74' : '#e6bd86', 'stroke="#9a6d38"')),
    wool: () => base('#f3cf57') + rep(20, i => `<path d="M${(i * 53) % 230} ${(i * 37) % 145}q8-9 16 0" stroke="#d2a52c" stroke-width="3" fill="none"/>`) + rep(4, i => R(i * 72 + 2, 0, 20, 150, '#9a6535', 'stroke="#5f3b1a"')), vapor: () => base('#9fd3c0') + rep(6, i => `<path d="M${i * 45} 150L${i * 45 + 60} 0" stroke="#d3efe5" stroke-width="5"/>`).replace(/L(\d+)/g, (m, x) => 'L' + Math.min(240, x)),
  };
})();
const THICK = { wool: 20, snow: 16, stone: 9, batten: 0, counter: 0, solar: 5 }, EDGE = { wool: '#c79a2a', snow: '#c3d5e8' };
let roofPick = 0;
function roofSvg(kinds) {
  const step = 47, H = 150 + step * (kinds.length - 1) + 34;
  const one = (k, i) => {
    const y = 12 + i * step, t = THICK[k] === undefined ? 5 : THICK[k], e = EDGE[k] || '#0006', P = [[122, 0], [362, 62], [240, 142], [0, 80]].map(([a, b]) => [a + 34, b + y]);
    const side = t ? `<path d="M${P[3]}L${P[2]}l0 ${t}L${P[3][0]} ${P[3][1] + t}zM${P[2]}L${P[1]}l0 ${t}L${P[2][0]} ${P[2][1] + t}z" fill="${e}"/>` : '';
    return `<g class="sheet" data-i="${i}">${side}<g transform="matrix(1 .2583 -.8133 .5333 ${P[0]})">${PLY[k]()}</g><g class="num"><circle cx="${P[3][0] + 8}" cy="${P[3][1] - 2}" r="14"/><text x="${P[3][0] + 8}" y="${P[3][1] + 4}">${i + 1}</text></g></g>`;
  };
  return `<svg viewBox="0 0 410 ${H}" aria-hidden="true">${kinds.map((k, i) => one(k, i)).reverse().join('')}</svg>`;
}
function pickLayer(i) {
  roofPick = i; document.querySelectorAll('#rSvg .sheet').forEach(e => { e.classList.toggle('on', +e.dataset.i === i); });
  document.querySelectorAll('#rList button').forEach((e, k) => { e.classList.toggle('on', k === i); e.setAttribute('aria-expanded', k === i); });
}
// n is the level. With go the card leads on to the mission; without it the game waits behind the card.
function showPlace(n, go) {
  const X = ROOFTEXT[save.lang], h = LEVELS[n].house, ks = ROOFS[h];
  $('rT').textContent = T.levels[n]; $('rW').textContent = T.placeName[n]; $('rP').textContent = X.place[h]; $('rH').textContent = X.roof; $('rTap').textContent = X.tap; $('rNote').textContent = X.note;
  $('rPic').style.backgroundImage = `url(img/${FILES[HOUSES[h].bg]})`;
  $('rSvg').innerHTML = roofSvg(ks); $('rSvg').querySelectorAll('.sheet').forEach(e => { e.onclick = () => pickLayer(+e.dataset.i); });
  $('rList').replaceChildren(...ks.map((k, i) => { const b = document.createElement('button'), s = document.createElement('i'), t = document.createElement('b'), d = document.createElement('span'); s.textContent = i + 1; t.textContent = X.layer[k][0]; d.textContent = X.layer[k][1]; b.append(s, t, d); b.onclick = () => pickLayer(i); return b; }));
  $('rMenu').hidden = !go; $('rMenu').textContent = T.menu; $('rGo').textContent = go ? X.next : X.back;
  $('rGo').onclick = () => { $('place').hidden = true; if (go) go(); else { G.mode = 'play'; $('hud').hidden = false; } };
  $('rMenu').onclick = () => { $('place').hidden = true; menu(); };
  $('place').hidden = false; $('place').scrollTop = 0; pickLayer(0);
}
function roofCard() { if (!G || G.mode !== 'play') return; keys = {}; G.mode = 'pause'; $('hud').hidden = true; showPlace(G.n, null); }
// The round mark that sits on the roof tiles during the game.
const MARKX = { village: 860, villa: 1000, greek: 900, brick: 900, cabin: 900, chalet: 900, castle: 900 };
function placeMark() {
  // Slide the mark along the ridge so that a narrow phone screen still shows it.
  const m = $('bRoof'), pad = 40 / view.s, x = clamp(MARKX[LEVELS[G.n].house], Math.max(300, view.x + pad), Math.min(1080, view.x + view.w - pad)), sx = (x - view.x) * view.s, sy = (floorY('R', x) + 34 - view.y) * view.s, ok = sx > 26 && sx < innerWidth - 26 && sy > 62 && sy < innerHeight - 120;
  m.style.visibility = ok ? 'visible' : 'hidden'; m.style.transform = `translate(${sx - 24}px,${sy - 24}px)`;
}
