// Every house: its picture, posts between rooms, ladders, things to use and what the owner does there.
// Coordinates are house units (picture scaled to 1376 x 774). Floors: G ground, U upper, A attic, R roof, Y yard.
const rightWay = { outside: [1168, 1112], slide: [242, 262] }, leftWay = { outside: [180, 268], slide: [1134, 1118] };
const bushes = { bushL: { s: 'Y', x: 62, y: 640, hide: 668 }, bushR: { s: 'Y', x: 1300, y: 660, hide: 688 } };
const HOUSES = {
  village: {
    bg: 'day', posts: { G: [609, 780], U: [609, 780] }, step: 685, gu: [656, 656], ua: [656, 656], hatch: 760, ...rightWay, cat: 815, tv: [955, 555, 33, 31],
    obj: {
      table: { s: 'G', x: 350, y: 590, box: 1 }, cabinet: { s: 'G', x: 752, y: 560, box: 1 }, basket: { s: 'G', x: 1035, y: 620, box: 1 }, night: { s: 'U', x: 506, y: 395, box: 1 }, shelf: { s: 'U', x: 958, y: 340, box: 1 }, chest: { s: 'U', x: 748, y: 420, box: 1 }, sacks: { s: 'A', x: 433, y: 240, box: 1 }, crates: { s: 'A', x: 905, y: 222, box: 1 },
      pot: { s: 'G', x: 440, y: 555 }, sofa: { s: 'G', x: 868, y: 560, hide: 577 }, chimney: { s: 'R', x: 562, y: 66, hide: 82 }, wardrobe: { s: 'U', x: 562, y: 350, slit: 1 }, trunk: { s: 'A', x: 526, y: 226, hide: 240 }, ...bushes
    },
    task: { eat: { s: 'G', x: 520, dir: -1, t: 5, look: [500, 610] }, stove: { s: 'G', x: 400, dir: 1, t: 4, look: [405, 570] }, tv: { s: 'G', x: 868, dir: 1, t: 8, look: [975, 565], pose: 'sit', py: 655 }, sleep: { s: 'U', x: 415, dir: 1, t: 8, look: [420, 425], pose: 'sleep', px: 420, py: 432 }, wash: { s: 'U', x: 850, dir: 1, t: 4, look: [870, 375] }, yard: { s: 'Y', x: 1215, dir: 1, t: 5, look: [1180, 640] } }
  },
  villa: {
    bg: 'villa', posts: { G: [779], U: [783] }, gu: [1008, 999], ua: [991, 979], hatch: 760, ...leftWay, cat: 700, tv: [469, 552, 82, 47],
    obj: {
      tvstand: { s: 'G', x: 575, y: 615, box: 1 }, cabinet: { s: 'G', x: 752, y: 590, box: 1 }, counter: { s: 'G', x: 930, y: 570, box: 1 }, night: { s: 'U', x: 533, y: 410, box: 1 }, desk: { s: 'U', x: 880, y: 385, box: 1 }, sacks: { s: 'A', x: 433, y: 242, box: 1 }, boxes: { s: 'A', x: 800, y: 235, box: 1 },
      linen: { s: 'U', x: 812, y: 420 }, plant: { s: 'G', x: 388, y: 590 }, fridge: { s: 'G', x: 968, y: 535 }, carton: { s: 'A', x: 618, y: 228 }, dish: { s: 'R', x: 602, y: 60 },
      sofa: { s: 'G', x: 478, y: 595, hide: 620 }, wardrobe: { s: 'U', x: 603, y: 370, slit: 1 }, trunk: { s: 'A', x: 520, y: 212, hide: 233 }, ...bushes
    },
    task: { tv: { s: 'G', x: 620, dir: -1, t: 7, look: [510, 575] }, eat: { s: 'G', x: 845, dir: 1, t: 5, look: [890, 610] }, work: { s: 'U', x: 850, dir: 1, t: 6, look: [885, 400] }, sleep: { s: 'U', x: 440, dir: 1, t: 8, look: [440, 430], pose: 'sleep', px: 440, py: 440 }, drive: { s: 'Y', x: 1262, dir: -1, t: 5, look: [1180, 595] } }
  },
  greek: {
    bg: 'greek', posts: { G: [517, 783], U: [517, 783] }, step: 450, gu: [354, 379], ua: [374, 398], hatch: 690, ...rightWay, cat: 740,
    obj: {
      jar: { s: 'G', x: 497, y: 590, box: 1 }, radio: { s: 'G', x: 823, y: 595, box: 1 }, basket: { s: 'G', x: 1042, y: 625, box: 1 }, linen: { s: 'U', x: 807, y: 425, box: 1 }, night: { s: 'U', x: 738, y: 410, box: 1 }, shelf: { s: 'U', x: 1040, y: 430, box: 1 }, nets: { s: 'A', x: 455, y: 240, box: 1 }, crates: { s: 'A', x: 872, y: 225, box: 1 },
      pot: { s: 'G', x: 628, y: 585 }, sofa: { s: 'G', x: 935, y: 580, hide: 602 }, blanket: { s: 'U', x: 657, y: 400 }, basin: { s: 'U', x: 870, y: 385 }, tub: { s: 'U', x: 968, y: 405 }, chimney: { s: 'R', x: 562, y: 60, hide: 80 },
      door: { s: 'G', x: 447, y: 550, eyes: 545 }, barrel: { s: 'A', x: 598, y: 205, hide: 222 }, bushL: { s: 'Y', x: 70, y: 605, hide: 632 }, bushR: { s: 'Y', x: 1240, y: 565, hide: 586 }
    },
    task: { eat: { s: 'G', x: 695, dir: -1, t: 5, look: [650, 610] }, rest: { s: 'G', x: 925, dir: -1, t: 7, look: [930, 610], pose: 'sit', py: 662 }, bath: { s: 'U', x: 912, dir: 1, t: 5, look: [965, 425] }, wash: { s: 'U', x: 848, dir: 1, t: 4, look: [870, 390] }, sleep: { s: 'U', x: 655, dir: 1, t: 8, look: [655, 425], pose: 'sleep', px: 655, py: 440 }, yard: { s: 'Y', x: 1200, dir: 1, t: 5, look: [1240, 600] } }
  },
  cabin: {
    bg: 'cabin', dark: true, posts: { G: [506, 785], U: [506, 785] }, step: 681, gu: [360, 387], ua: [979, 962], hatch: 695, outside: [208, 290], slide: [1134, 1118], cat: 750, tv: [955, 574, 34, 26],
    obj: {
      coat: { s: 'G', x: 470, y: 560, box: 1 }, cupboard: { s: 'G', x: 722, y: 560, box: 1 }, basket: { s: 'G', x: 1033, y: 625, box: 1 }, linen: { s: 'U', x: 812, y: 425, box: 1 }, shelf: { s: 'U', x: 404, y: 360, box: 1 }, crates: { s: 'A', x: 512, y: 236, box: 1 }, boxes: { s: 'A', x: 812, y: 230, box: 1 },
      antenna: { s: 'R', x: 506, y: 56 }, drip: { s: 'A', x: 588, y: 215 }, basin: { s: 'U', x: 460, y: 385 }, night: { s: 'U', x: 665, y: 385 }, chimney: { s: 'R', x: 870, y: 52 },
      sofa: { s: 'G', x: 868, y: 560, hide: 578 }, wardrobe: { s: 'U', x: 722, y: 355, slit: 1 }, trunk: { s: 'U', x: 878, y: 398, hide: 416 }, barrel: { s: 'A', x: 932, y: 212, hide: 229 }, bushL: { s: 'Y', x: 62, y: 635, hide: 662 }, bushR: { s: 'Y', x: 1235, y: 585, hide: 605 }
    },
    task: { tv: { s: 'G', x: 868, dir: 1, t: 8, look: [975, 585], pose: 'sit', py: 655 }, eat: { s: 'G', x: 640, dir: 1, t: 5, look: [668, 605] }, stove: { s: 'G', x: 535, dir: 1, t: 4, look: [575, 605] }, wash: { s: 'U', x: 438, dir: 1, t: 4, look: [460, 390] }, sleep: { s: 'U', x: 588, dir: 1, t: 8, look: [590, 425], pose: 'sleep', px: 592, py: 436 }, yard: { s: 'Y', x: 1160, dir: 1, t: 5, look: [1235, 625] } }
  },
  brick: {
    bg: 'brick', rain: true, posts: { G: [609, 780], U: [609, 780] }, step: 685, gu: [656, 656], ua: [656, 656], hatch: 650, ...rightWay, outside: [1160, 1116], cat: 930,
    obj: {
      cans: { s: 'G', x: 370, y: 615, box: 1 }, bench: { s: 'G', x: 460, y: 565, box: 1 }, toolbox: { s: 'G', x: 562, y: 565, box: 1 }, cabinet: { s: 'G', x: 752, y: 570, box: 1 }, boxes: { s: 'U', x: 1030, y: 430, box: 1 }, linen: { s: 'U', x: 822, y: 430, box: 1 }, planks: { s: 'A', x: 800, y: 230, box: 1 }, pallet: { s: 'Y', x: 1243, y: 585, box: 1 },
      holeA: { s: 'R', x: 503, y: 95 }, chimney: { s: 'R', x: 562, y: 60, hide: 82 }, ridge: { s: 'R', x: 735, y: 92 }, holeB: { s: 'R', x: 856, y: 95 }, eave: { s: 'R', x: 1080, y: 205 },
      armchair: { s: 'G', x: 828, y: 565, hide: 582 }, trunk: { s: 'U', x: 550, y: 415, hide: 432 }, wool: { s: 'A', x: 432, y: 218, hide: 238 }, bushL: { s: 'Y', x: 55, y: 635, hide: 662 }
    },
    task: { eat: { s: 'G', x: 965, dir: 1, t: 5, look: [1005, 610] }, stove: { s: 'G', x: 870, dir: 1, t: 4, look: [905, 595] }, rest: { s: 'G', x: 828, dir: 1, t: 7, look: [828, 610], pose: 'sit', py: 655 }, work: { s: 'G', x: 500, dir: -1, t: 6, look: [460, 580] }, sleep: { s: 'U', x: 405, dir: 1, t: 7, look: [405, 430], pose: 'sleep', px: 408, py: 443 }, wash: { s: 'U', x: 850, dir: 1, t: 4, look: [870, 415] } }
  },
  chalet: {
    bg: 'chalet', posts: { G: [519, 764], U: [482, 784] }, step: 685, gu: [1018, 999], ua: [367, 398], hatch: 700, ...rightWay, cat: 640, tv: [454, 557, 33, 29],
    obj: {
      gifts: { s: 'G', x: 545, y: 640, box: 1 }, firewood: { s: 'G', x: 633, y: 630, box: 1 }, cupboard: { s: 'G', x: 958, y: 560, box: 1 }, chest: { s: 'U', x: 438, y: 435, box: 1 }, night: { s: 'U', x: 662, y: 400, box: 1 }, linen: { s: 'U', x: 807, y: 430, box: 1 }, sacks: { s: 'A', x: 460, y: 240, box: 1 }, crates: { s: 'A', x: 905, y: 225, box: 1 },
      pot: { s: 'G', x: 873, y: 580 }, sofa: { s: 'G', x: 372, y: 580, hide: 600 }, tree: { s: 'G', x: 580, y: 545, eyes: 580 }, chimney: { s: 'R', x: 562, y: 64, hide: 82 }, antenna: { s: 'R', x: 873, y: 70 }, basin: { s: 'U', x: 870, y: 385 }, snow: { s: 'R', x: 1052, y: 180 },
      wardrobe: { s: 'U', x: 717, y: 355, slit: 1 }, trunk: { s: 'A', x: 530, y: 206, hide: 227 }, ...bushes
    },
    task: { tv: { s: 'G', x: 372, dir: 1, t: 8, look: [470, 575], pose: 'sit', py: 662 }, eat: { s: 'G', x: 930, dir: -1, t: 5, look: [885, 600] }, stove: { s: 'G', x: 655, dir: 1, t: 4, look: [695, 590] }, gift: { s: 'G', x: 625, dir: -1, t: 4, look: [578, 600] }, wash: { s: 'U', x: 848, dir: 1, t: 4, look: [870, 390] }, sleep: { s: 'U', x: 575, dir: 1, t: 8, look: [578, 425], pose: 'sleep', px: 578, py: 437 }, yard: { s: 'Y', x: 1215, dir: 1, t: 5, look: [1180, 640] } }
  },
  castle: {
    bg: 'castle', posts: { G: [860], U: [603, 860] }, step: 685, gu: [400, 408], ua: [409, 420], hatch: 640, ...rightWay, cat: 690,
    obj: {
      coffer: { s: 'G', x: 346, y: 610, box: 1 }, globe: { s: 'G', x: 895, y: 585, box: 1 }, books: { s: 'G', x: 965, y: 535, box: 1 }, bookBasket: { s: 'G', x: 1040, y: 625, box: 1 }, benchUp: { s: 'U', x: 345, y: 425, box: 1 }, night: { s: 'U', x: 693, y: 405, box: 1 }, paintings: { s: 'A', x: 745, y: 225, box: 1 }, crates: { s: 'A', x: 938, y: 230, box: 1 },
      pot: { s: 'G', x: 592, y: 575 }, bed: { s: 'U', x: 770, y: 390 }, tub: { s: 'U', x: 977, y: 405 }, chimney: { s: 'R', x: 858, y: 40, hide: 78 }, slate: { s: 'R', x: 720, y: 95 },
      knight: { s: 'G', x: 472, y: 500, eyes: 535 }, wardrobe: { s: 'U', x: 560, y: 355, slit: 1 }, trunk: { s: 'A', x: 563, y: 214, hide: 233 }, well: { s: 'Y', x: 1262, y: 595, hide: 617 }, bushL: { s: 'Y', x: 62, y: 640, hide: 668 }
    },
    task: { eat: { s: 'G', x: 655, dir: -1, t: 5, look: [600, 595] }, throne: { s: 'G', x: 703, dir: -1, t: 7, look: [703, 610], pose: 'sit', py: 658 }, stove: { s: 'G', x: 805, dir: -1, t: 4, look: [763, 605] }, read: { s: 'G', x: 925, dir: 1, t: 6, look: [955, 590] }, bath: { s: 'U', x: 922, dir: 1, t: 5, look: [977, 430] }, sleep: { s: 'U', x: 770, dir: 1, t: 8, look: [770, 425], pose: 'sleep', px: 770, py: 446 } }
  }
};
// Missions. kind: trap (he walks into it), hide (he looks for the thing and rages), fix (mended at once, but noisy).
const trap = (item, at, task, fx, check) => ({ kind: 'trap', item, at, task, fx, check }), hideIt = (item, at, task) => ({ kind: 'hide', item, at, task, fx: 'miss' }), fix = (item, at) => ({ kind: 'fix', item, at });
const LEVELS = [
  { house: 'village', kind: 'trap', jobs: { soup: trap(0, 'pot', 'eat', 'fire'), sofa: trap(6, 'sofa', 'tv', 'prr'), chimney: trap(2, 'chimney', 'stove', 'soot', ['R', 575]) }, in: { cabinet: 6, shelf: 0, night: 2 }, order: ['tv', 'eat', 'wash', 'yard', 'stove', 'sleep'], see: 300, walk: 78, chase: 158, climb: 92 },
  { house: 'villa', kind: 'hide', show: true, jobs: { remote: hideIt(9, 'linen', 'tv'), keys: hideIt(8, 'plant', 'drive'), phone: hideIt(11, 'fridge', 'work'), sausage: hideIt(17, 'dish', 'eat') }, in: { tvstand: 9, cabinet: 8, desk: 11, counter: 17 }, order: ['sleep', 'tv', 'work', 'eat', 'drive'], see: 270, walk: 78, chase: 158, climb: 92 },
  { house: 'greek', kind: 'trap', jobs: { octopus: trap(23, 'tub', 'bath', 'scare'), spider: trap(13, 'blanket', 'sleep', 'scare'), paint: trap(22, 'basin', 'wash', 'blue'), soup: trap(0, 'pot', 'eat', 'fire'), sofa: trap(6, 'sofa', 'rest', 'prr') }, in: { nets: 23, jar: 13, crates: 22, radio: 0, night: 6 }, order: ['rest', 'wash', 'eat', 'sleep', 'bath', 'yard'], see: 285, walk: 80, chase: 160, climb: 94 },
  { house: 'brick', kind: 'fix', own: [19], jobs: { tileA: fix(14, 'holeA'), tileB: fix(14, 'holeB'), seal: fix(15, 'chimney'), screws: fix(20, 'ridge'), gutter: fix(21, 'eave') }, in: { pallet: 14, boxes: 14, toolbox: 15, bench: 20, planks: 21 }, order: ['work', 'rest', 'wash', 'eat', 'stove', 'sleep'], see: 245, walk: 78, chase: 154, climb: 88 },
  { house: 'cabin', kind: 'trap', jobs: { antenna: trap(3, 'antenna', 'tv', 'zap', ['R', 520]), alarm: trap(12, 'night', 'sleep', 'ring'), basin: trap(7, 'basin', 'wash', 'stuck'), bed: trap(5, 'drip', 'sleep', 'leak', ['A', 600]), chimney: trap(2, 'chimney', 'stove', 'soot', ['R', 850]) }, in: { boxes: 3, basket: 12, cupboard: 7, coat: 5, linen: 2 }, order: ['tv', 'wash', 'eat', 'stove', 'sleep', 'yard'], see: 225, walk: 80, chase: 156, climb: 90 },
  { house: 'chalet', kind: 'trap', own: [1], jobs: { snow: trap(1, 'snow', 'yard', 'snow'), gift: trap(13, 'tree', 'gift', 'scare'), soup: trap(0, 'pot', 'eat', 'fire'), antenna: trap(3, 'antenna', 'tv', 'zap', ['R', 860]), sofa: trap(6, 'sofa', 'tv', 'prr'), basin: trap(7, 'basin', 'wash', 'stuck'), chimney: trap(2, 'chimney', 'stove', 'soot', ['R', 575]) }, in: { firewood: 13, cupboard: 0, crates: 3, night: 6, linen: 7, chest: 2 }, order: ['eat', 'tv', 'yard', 'gift', 'wash', 'stove', 'sleep'], see: 280, walk: 86, chase: 166, climb: 100 },
  { house: 'castle', kind: 'mix', own: [19], jobs: { crown: hideIt(18, 'well', 'throne'), glasses: hideIt(16, 'knight', 'read'), slate: fix(14, 'slate'), soup: trap(0, 'pot', 'eat', 'fire'), spider: trap(13, 'bed', 'sleep', 'scare'), octopus: trap(23, 'tub', 'bath', 'scare'), chimney: trap(2, 'chimney', 'stove', 'soot', ['R', 840]) }, in: { coffer: 18, books: 16, crates: 14, globe: 0, benchUp: 13, bookBasket: 23, night: 2 }, order: ['throne', 'read', 'eat', 'bath', 'stove', 'sleep'], see: 245, walk: 82, chase: 158, climb: 92 }
];
