// Furnishings for the 3D cut-away floor plans (see js/viewer/floorplan3d.js
// and js/viewer/furniture.js), keyed by the plan's src in floorplans.js.
//
// Coordinates are in the ORIGINAL plan image (the same system as model3d.box),
// measured on a `grid` of [GW, GH] units across the whole image — i.e. the
// fraction is x / GW, y / GH (grids are the image's size or a scaled view of it).
//
//   base  : floor finish everywhere inside the footprint
//   rooms : [finish, x0, y0, x1, y1, ('x' | 'y' plank direction on screen)]
//           or { f: finish, poly: [[x, y], ...], along } for rooms that are
//           not axis-aligned rectangles (diagonal lobbies, chamfered suites)
//           finishes: oak, oakDark, carpet, carpetBlue, tile, stone,
//           concrete, terrace, shaft, stair
//   erase : [x0, y0, x1, y1] — text labels and flat furniture symbols painted
//           out of the drawing (the 3D items replace them)
//   tags  : [text, x, y, size m] — small room numbers painted on the floor
//   items : { t: type, x, y, r, ...params } — r = degrees CLOCKWISE in the
//           drawing; r = 0 means the item's front (seat / user side) faces DOWN
//           the drawing. Sizes are in metres. Types: see js/viewer/furniture.js,
//           plus `office` = { box: [x0, y0, x1, y1], desks, wall, layout } which
//           lays out desks for a room from its desk count.
//   wallH : height of the raised walls (m)
//   compose: (optional) other drawings laid into this one — see
//           js/viewer/floorplan3d.js and js/data/compose.js. Layouts keyed by
//           name rather than src are picked by a plan's model3d.layout.

import { layouts120e56 } from './layouts-120-e-56th.js';
import { merge } from './compose.js';

const F = (id, file) => `assets/properties/${id}/plans/${file}.webp`;

const W51 = F('370-w-51st', 'typical-floor');

// Number-plate rectangles to erase, around label centres (grid units).
const box = (x, y, hw = 34, hh = 16) => [x - hw, y - hh, x + hw, y + hh];

export const furnishings = {
  // ------------------------------------------------------------------ 12 E 44th St, 7th floor
  // Entire floor (Metro Manhattan listing). East 44th Street is the right edge
  // of the drawing; the core (stair, restrooms, shaft, elevator) runs along the
  // west party wall at the top. Elevator opens into reception.
  [F('12-e-44th', 'floor-07')]: {
    grid: [3130, 920],
    base: 'oak',
    rooms: [
      // large conference room on 44th Street, two conference rooms
      ['carpet', 2388, 100, 2936, 838], ['carpetBlue', 1035, 545, 1442, 826], ['carpetBlue', 1450, 548, 1906, 828],
      // reception
      ['stone', 1945, 270, 2378, 832],
      // pantry, restrooms
      ['tile', 588, 100, 932, 372], ['tile', 1488, 108, 1742, 366], ['tile', 1742, 262, 1944, 366], ['tile', 1852, 128, 1944, 262],
      // shaft, elevator, stair
      ['shaft', 1708, 104, 1832, 250], ['shaft', 1966, 104, 2192, 236], ['stair', 1028, 100, 1452, 370],
    ],
    erase: [
      // labels
      [640, 190, 835, 245], [238, 455, 452, 560], [1572, 222, 1630, 268], [1855, 238, 1910, 285], [2272, 182, 2342, 234],
      [2535, 350, 2670, 450], [1152, 662, 1292, 714], [1552, 676, 1692, 726], [2008, 652, 2282, 706],
      // elevator cab (box + label), shaft X, stair treads and UP/DN
      [1996, 106, 2186, 234], [1712, 106, 1830, 246], [1030, 104, 1354, 368], [1360, 138, 1402, 174], [1360, 252, 1402, 292],
      // restroom fixtures (toilets, the two sinks either side of the partition)
      [1500, 108, 1562, 186], [1866, 130, 1922, 216], [1702, 284, 1737, 342], [1749, 284, 1786, 342],
      // the drawn wall line across the large conference room's door
      [2366, 422, 2394, 516],
    ],
    items: [
      // --- open bullpen: two benches across the floor, lounge by the rear windows
      { t: 'desks', x: 300, y: 600, r: 90, n: 3, w: 1.25, d: 0.7, double: true },
      { t: 'desks', x: 650, y: 600, r: 90, n: 3, w: 1.25, d: 0.7, double: true },
      { t: 'rug', x: 300, y: 240, r: 90, w: 2.2, d: 2.8, color: 'Grey' },
      { t: 'sofa', x: 132, y: 240, r: 270, seats: 3, w: 2.2, fab: 'navy' },
      { t: 'coffeeTable', x: 245, y: 240, r: 90, w: 1.1, d: 0.55 },
      { t: 'armchair', x: 390, y: 172, r: 70, fab: 'cognac' }, { t: 'armchair', x: 390, y: 308, r: 110, fab: 'cognac' },
      { t: 'plant', x: 535, y: 135, size: 'tall' }, { t: 'plant', x: 120, y: 405, size: 'small' },
      { t: 'plant', x: 900, y: 785, size: 'bush' },

      // --- pantry: counter along the party wall, small café table
      { t: 'kitchen', x: 760, y: 132, r: 0, w: 3.0, d: 0.62, sink: -0.5, fridge: 'right' },
      { t: 'cafeTable', x: 712, y: 275, r: 0.4, chairs: 2, a0: 0 },

      // --- stair, elevator
      { t: 'stair', x: 1192, y: 236, r: 90, w: 2.5, d: 3.1, flights: 2 },
      { t: 'elevator', x: 2133, y: 277, r: 0, w: 0.85 },

      // --- restrooms
      { t: 'toilet', x: 1528, y: 137, r: 0 }, { t: 'toilet', x: 1893, y: 157, r: 0 },
      { t: 'vanity', x: 1721, y: 315, r: 0, w: 0.32 }, { t: 'vanity', x: 1766, y: 315, r: 0, w: 0.32 },

      // --- conference rooms
      { t: 'confTable', x: 1238, y: 690, r: 0, w: 2.2, d: 1.0, seats: 6, ends: 0 },
      { t: 'tv', x: 1054, y: 690, r: 270, w: 1.2, console: false },
      { t: 'confTable', x: 1680, y: 695, r: 0, w: 2.6, d: 1.05, seats: 8, ends: 0 },
      { t: 'tv', x: 1886, y: 695, r: 90, w: 1.3, console: false },

      // --- reception facing the elevator, waiting chairs along the conference wall
      { t: 'reception', x: 2165, y: 645, r: 180, R: 1.05, span: 1.7, deep: 0.55 },
      { t: 'armchair', x: 1962, y: 638, r: 270, fab: 'sand' }, { t: 'armchair', x: 1962, y: 770, r: 270, fab: 'sand' },
      { t: 'sideTable', x: 1950, y: 704 },
      { t: 'plant', x: 2340, y: 800, size: 'tall' }, { t: 'plant', x: 2340, y: 302, size: 'small' },

      // --- large conference room on East 44th Street
      { t: 'confTable', x: 2634, y: 470, r: 90, w: 3.6, d: 1.2, seats: 12, ends: 2 },
      { t: 'tv', x: 2634, y: 122, r: 0, w: 1.6 },
      { t: 'credenza', x: 2634, y: 811, r: 180, w: 1.8, d: 0.45 },
      { t: 'plant', x: 2840, y: 150, size: 'tall' }, { t: 'plant', x: 2840, y: 785, size: 'tall' },
    ],
  },

  // ------------------------------------------------------------------ 115 E 23rd St, 4th floor
  // Coworking floor: offices 401–420 (desk counts from the drawing's legend:
  // dark 1–2, green 2–3, magenta 3–4, blue 4–5, gold 6–8).
  [F('115-e-23rd', 'floor-04')]: {
    grid: [2000, 1333],
    base: 'oak',
    rooms: [
      // offices (carpet tile)
      ['carpet', 95, 90, 262, 250], ['carpet', 265, 90, 485, 245], ['carpet', 65, 262, 262, 555], ['carpet', 65, 560, 262, 805],
      ['carpet', 90, 808, 262, 1190], ['carpet', 262, 1005, 370, 1190], ['carpet', 370, 1005, 515, 1190],
      ['carpet', 362, 332, 550, 548], ['carpet', 362, 552, 550, 672], ['carpet', 362, 676, 520, 908], ['carpet', 520, 676, 700, 908],
      ['carpet', 790, 1010, 1830, 1190], ['carpet', 1665, 480, 1850, 1190],
      ['carpet', 1118, 425, 1402, 725], ['carpet', 1398, 575, 1590, 725], ['carpet', 1318, 730, 1590, 935],
      // meeting rooms
      ['carpetBlue', 788, 330, 1115, 545], ['carpetBlue', 552, 435, 785, 672],
      // reception / elevator lobby
      ['stone', 490, 245, 830, 432],
      // kitchen & restrooms
      ['tile', 1400, 245, 1860, 485], ['tile', 1120, 85, 1520, 248], ['tile', 1118, 330, 1402, 425],
      // elevator shafts, stairs
      ['shaft', 503, 93, 637, 234], ['shaft', 665, 93, 799, 234], ['shaft', 533, 1018, 672, 1170],
      ['stair', 882, 92, 1103, 236], ['stair', 1545, 92, 1847, 236],
    ],
    erase: [
      // labels
      [1530, 312, 1665, 348], [865, 415, 1065, 485], [575, 528, 770, 596], [965, 825, 1162, 860], [712, 1078, 762, 1106],
      // phone booths (outlines + TEL)
      [798, 550, 1106, 625],
      // lounge: plants, sofa, rug, high table
      [783, 636, 845, 694], [1066, 638, 1122, 694], [781, 736, 854, 930], [858, 736, 968, 930], [1166, 772, 1300, 892],
      // kitchen: café tables, counter
      [1462, 362, 1592, 494], [1695, 336, 1822, 460], [1516, 246, 1754, 294],
      // reception desk
      [586, 302, 760, 428],
      // drawn desks in 403 / 404
      [72, 568, 258, 662], [72, 712, 162, 802], [92, 812, 182, 898],
      // elevators (X + labels), stairs
      [503, 93, 637, 234], [665, 93, 799, 234], [533, 1018, 672, 1170], [884, 92, 1100, 234], [1548, 92, 1844, 234],
      // restroom fixtures
      [1126, 92, 1180, 145], [1212, 92, 1258, 128], [1414, 92, 1460, 140], [1485, 92, 1518, 135], [1283, 92, 1400, 150],
      [1122, 360, 1150, 400], [1196, 360, 1310, 400], [1365, 360, 1398, 400],
      // the chair drawn by the column in 411
      [1782, 682, 1822, 772],
      // room numbers (redrawn small as tags)
      box(167, 168), box(378, 169), box(167, 433), box(457, 440), box(468, 612), box(163, 688), box(439, 791), box(613, 791),
      box(166, 946), box(447, 1095), box(879, 1095), box(1076, 1095), box(1288, 1095), box(1464, 1095), box(1599, 1095),
      box(1766, 1064), box(1759, 838), box(1771, 661), box(1761, 538), box(1260, 570), box(1492, 653), box(1449, 833),
    ],
    tags: [
      ['402', 230, 230], ['401', 300, 222], ['402', 230, 300], ['420', 385, 520], ['419', 385, 650], ['403', 240, 690], ['418', 440, 885], ['417', 615, 885],
      ['404', 240, 980], ['404', 395, 1030], ['405', 820, 1035], ['406', 1000, 1035], ['407', 1215, 1035], ['408', 1420, 1035], ['409', 1555, 1035],
      ['410', 1700, 975], ['411', 1700, 900], ['412', 1700, 710], ['413', 1700, 570], ['414', 1375, 450], ['415', 1560, 600], ['416', 1345, 915],
    ],
    items: [
      // --- offices
      { t: 'office', box: [95, 92, 262, 248], desks: 2, wall: 'left' },
      { t: 'office', box: [268, 92, 482, 245], desks: 2, wall: 'top' },
      { t: 'office', box: [70, 265, 262, 555], desks: 4, layout: 'bench' },
      // 403: desks as drawn
      { t: 'desk', x: 115, y: 598, r: 0, w: 1.2, d: 0.6 }, { t: 'desk', x: 210, y: 598, r: 0, w: 1.2, d: 0.6 },
      { t: 'desk', x: 115, y: 775, r: 180, w: 1.2, d: 0.6 },
      // 404: drawn desk + bench in the long room + two desks in the side room
      { t: 'desk', x: 137, y: 840, r: 0, w: 1.2, d: 0.6 },
      { t: 'office', box: [100, 920, 262, 1180], desks: 4, layout: 'bench', axis: 'y' },
      { t: 'office', box: [375, 1012, 512, 1180], desks: 2, wall: 'bottom' },
      { t: 'office', box: [798, 1015, 965, 1180], desks: 2, wall: 'bottom' },
      { t: 'office', box: [978, 1015, 1180, 1180], desks: 3, wall: 'bottom' },
      { t: 'office', box: [1192, 1015, 1388, 1180], desks: 3, wall: 'bottom' },
      { t: 'office', box: [1402, 1015, 1528, 1180], desks: 1, wall: 'bottom' },
      { t: 'office', box: [1538, 1015, 1663, 1180], desks: 1, wall: 'bottom' },
      { t: 'office', box: [1672, 955, 1845, 1180], desks: 4, layout: 'bench', axis: 'y' },
      { t: 'office', box: [1672, 742, 1780, 942], desks: 2, wall: 'right', w: 1.3 },
      { t: 'office', box: [1672, 602, 1845, 728], desks: 2, wall: 'right' },
      { t: 'office', box: [1672, 488, 1845, 590], desks: 1, wall: 'right' },
      { t: 'office', box: [1125, 432, 1398, 718], desks: 6, layout: 'bench', axis: 'y' },
      { t: 'office', box: [1405, 582, 1582, 718], desks: 2, wall: 'bottom' },
      { t: 'office', box: [1325, 738, 1582, 928], desks: 4, layout: 'bench' },
      { t: 'office', box: [525, 682, 698, 902], desks: 4, layout: 'bench', axis: 'y' },
      { t: 'office', box: [370, 692, 515, 902], desks: 3, wall: 'left' },
      { t: 'office', box: [368, 558, 545, 668], desks: 1, wall: 'top' },
      { t: 'office', box: [368, 338, 545, 545], desks: 4, layout: 'bench', axis: 'y' },

      // --- reception (curved desk facing the elevator lobby)
      { t: 'reception', x: 672, y: 398, r: 180, R: 1.28, span: 2.3, deep: 0.55 },
      { t: 'plant', x: 525, y: 300, size: 'tall' },
      // --- elevators, stairs
      { t: 'elevator', x: 570, y: 245, r: 0, w: 1.15 }, { t: 'elevator', x: 733, y: 245, r: 0, w: 1.15 },
      { t: 'elevator', x: 603, y: 1008, r: 180, w: 1.3 },
      { t: 'stair', x: 990, y: 163, r: 90, w: 2.0, d: 3.1, flights: 2 },
      { t: 'stair', x: 1697, y: 163, r: 90, w: 2.0, d: 4.2, flights: 2 },

      // --- conference room: 8-seat table + screen on the end wall
      { t: 'confTable', x: 965, y: 438, r: 0, w: 2.9, d: 1.15, seats: 8, ends: 1 },
      { t: 'tv', x: 1095, y: 438, r: 90, w: 1.5, console: false },
      { t: 'credenza', x: 830, y: 438, r: 270, w: 1.6, d: 0.42 },
      // --- conference & podcast: table with mics, acoustic panels, screen
      { t: 'confTable', x: 670, y: 560, r: 90, w: 1.9, d: 1.0, seats: 6, top: 'oak', fab: 'navy', ends: 0 },
      { t: 'mic', x: 640, y: 525, r: 270 }, { t: 'mic', x: 700, y: 525, r: 90 }, { t: 'mic', x: 640, y: 600, r: 270 }, { t: 'mic', x: 700, y: 600, r: 90 },
      { t: 'panels', x: 568, y: 560, r: 270, w: 2.4 },
      { t: 'tv', x: 670, y: 452, r: 0, w: 1.3 },
      // --- phone booths
      { t: 'booth', x: 835, y: 587, r: 0, w: 1.0, d: 1.0 }, { t: 'booth', x: 913, y: 587, r: 0, w: 1.0, d: 1.0 },
      { t: 'booth', x: 991, y: 587, r: 0, w: 1.0, d: 1.0 }, { t: 'booth', x: 1068, y: 587, r: 0, w: 1.0, d: 1.0 },
      { t: 'booth', x: 737, y: 1122, r: 180, w: 1.1, d: 1.4 },

      // --- lounge area
      { t: 'plant', x: 812, y: 662, size: 'tall' }, { t: 'plant', x: 1094, y: 666, size: 'bush' },
      { t: 'rug', x: 935, y: 833, r: 90, w: 2.9, d: 2.4, color: 'Sand' },
      { t: 'sofa', x: 818, y: 833, r: 270, seats: 3, w: 2.6, fab: 'charcoal' },
      { t: 'coffeeTable', x: 912, y: 833, r: 90, w: 1.2, d: 0.6 },
      { t: 'armchair', x: 1010, y: 785, r: 60, fab: 'cognac' }, { t: 'armchair', x: 1010, y: 885, r: 120, fab: 'cognac' },
      { t: 'sideTable', x: 818, y: 735, lamp: true },
      { t: 'highTable', x: 1233, y: 840, r: 0, w: 1.85, d: 0.85, stools: 3 },

      // --- kitchen
      { t: 'kitchen', x: 1640, y: 272, r: 0, w: 3.6, d: 0.62, sink: -0.6, fridge: 'right' },
      { t: 'cafeTable', x: 1527, y: 432, r: 0.4, chairs: 4 },
      { t: 'cafeTable', x: 1760, y: 397, r: 0.4, chairs: 4 },
      { t: 'plant', x: 1830, y: 462, size: 'small' },

      // --- restrooms
      { t: 'toilet', x: 1150, y: 118, r: 0 }, { t: 'vanity', x: 1235, y: 112, r: 0, w: 0.55 },
      { t: 'toilet', x: 1437, y: 118, r: 0 }, { t: 'vanity', x: 1500, y: 114, r: 90, w: 0.55 },
      { t: 'toilet', x: 1228, y: 380, r: 90 }, { t: 'toilet', x: 1290, y: 380, r: 270 },
      { t: 'vanity', x: 1137, y: 380, r: 270, w: 0.55 }, { t: 'vanity', x: 1383, y: 380, r: 90, w: 0.55 },
    ],
  },
  // ------------------------------------------------------------------ 115 E 23rd St, 5th floor
  // Legend: dark 1–2, green 3–4, magenta 5–6, blue 6–8, gold 8–11 desks.
  [F('115-e-23rd', 'floor-05')]: {
    grid: [2000, 1295],
    base: 'oak',
    rooms: [
      ['carpet', 95, 68, 492, 392], ['carpet', 70, 300, 140, 440], ['carpet', 905, 388, 1032, 672], ['carpet', 1518, 362, 1848, 560],
      ['carpet', 1518, 562, 1848, 852], ['carpet', 1518, 852, 1848, 1155], ['carpet', 1205, 675, 1410, 900], ['carpet', 1205, 1000, 1515, 1155],
      ['carpet', 378, 690, 525, 1160],
      ['carpetBlue', 525, 680, 800, 905], ['carpetBlue', 1035, 388, 1208, 672],
      ['stone', 490, 215, 880, 392],
      ['tile', 1210, 388, 1520, 680], ['tile', 1128, 70, 1522, 298],
      ['shaft', 504, 71, 643, 214], ['shaft', 664, 71, 804, 214], ['shaft', 536, 1005, 679, 1150],
      ['stair', 880, 70, 1102, 214], ['stair', 1543, 70, 1845, 214],
    ],
    erase: [
      // labels
      [610, 290, 768, 324], [200, 536, 462, 572], [1050, 510, 1192, 537], [1300, 528, 1430, 562], [885, 952, 1112, 1016],
      [1548, 250, 1590, 275], [290, 1086, 372, 1165], [928, 673, 1006, 750], [1006, 673, 1082, 750], [1128, 673, 1204, 750],
      // vestibule bench + plant, suite plant, sofa + rug
      [612, 348, 780, 382], [496, 332, 550, 390], [152, 395, 212, 460], [737, 394, 798, 552], [673, 410, 731, 535],
      // oval conference table and chairs; lounge sofa, oval table, high table, plant
      [559, 712, 773, 875], [698, 999, 757, 1151], [775, 1045, 818, 1105], [952, 798, 1084, 917], [1130, 1081, 1195, 1151],
      // desks drawn in 504 / 508, kitchen sink
      [919, 584, 1002, 681], [1530, 566, 1806, 656], [1530, 756, 1806, 846], [1222, 523, 1256, 570],
      // elevators, stairs, restroom fixtures
      [504, 71, 643, 214], [664, 71, 804, 214], [536, 1005, 679, 1150], [882, 72, 1100, 212], [1546, 72, 1842, 212],
      [1223, 80, 1270, 113], [1223, 137, 1270, 170], [1416, 84, 1461, 109], [1359, 152, 1406, 184], [1237, 221, 1270, 259], [1359, 239, 1427, 284], [1282, 71, 1404, 132],
      // room numbers
      box(280, 219), box(970, 459), box(967, 562), box(1680, 465), box(1673, 702), box(1313, 800), box(1358, 1076), box(1675, 1008),
    ],
    tags: [
      ['501', 420, 250], ['503', 968, 412], ['504', 968, 548], ['509', 1585, 392], ['508', 1600, 705], ['510', 1250, 712], ['506', 1262, 1030], ['507', 1580, 885],
    ],
    items: [
      // --- offices
      { t: 'office', box: [100, 72, 488, 388], desks: 8, layout: 'bench', axis: 'x' },
      { t: 'desk', x: 967, y: 470, r: 0, w: 1.2, d: 0.6 },
      { t: 'desk', x: 962, y: 640, r: 180, w: 1.2, d: 0.6 },
      { t: 'office', box: [1522, 368, 1845, 556], desks: 6, layout: 'bench', axis: 'x' },
      { t: 'desk', x: 1578, y: 598, r: 0, w: 1.22, d: 0.66 }, { t: 'desk', x: 1667, y: 598, r: 0, w: 1.22, d: 0.66 }, { t: 'desk', x: 1758, y: 598, r: 0, w: 1.22, d: 0.66 },
      { t: 'desk', x: 1578, y: 808, r: 180, w: 1.22, d: 0.66 }, { t: 'desk', x: 1667, y: 808, r: 180, w: 1.22, d: 0.66 }, { t: 'desk', x: 1758, y: 808, r: 180, w: 1.22, d: 0.66 },
      { t: 'office', box: [1522, 860, 1845, 1150], desks: 8, layout: 'bench', axis: 'x' },
      { t: 'office', box: [1212, 682, 1402, 893], desks: 6, layout: 'bench', axis: 'y' },
      { t: 'office', box: [1212, 1008, 1508, 1150], desks: 4, layout: 'wall', wall: 'bottom' },
      // enterprise suite: two benches, two private offices, a small meeting room, a phone booth
      { t: 'office', box: [150, 445, 700, 670], desks: 8, layout: 'bench', axis: 'x', dx: 0 },
      { t: 'office', box: [85, 700, 368, 1080], desks: 6, layout: 'bench', axis: 'y' },
      { t: 'office', box: [386, 696, 518, 795], desks: 1, wall: 'right' },
      { t: 'office', box: [386, 812, 518, 905], desks: 1, wall: 'right' },
      { t: 'confTable', x: 450, y: 1080, r: 0, shape: 'round', w: 1.1, d: 1.1, seats: 4, top: 'oak', a0: 0.785 },
      { t: 'booth', x: 330, y: 1124, r: 180, w: 1.0, d: 1.05 },
      { t: 'plant', x: 182, y: 428, size: 'tall' },
      { t: 'shelf', x: 92, y: 1110, r: 270, w: 1.4, h: 1.1 },

      // --- vestibule: bench console, plant, sofa + rug
      { t: 'credenza', x: 695, y: 366, r: 180, w: 2.3, d: 0.42, h: 0.75, top: 'oak' },
      { t: 'plant', x: 522, y: 360, size: 'bush' },
      { t: 'sofa', x: 768, y: 473, r: 90, seats: 3, w: 2.3, fab: 'navy' },
      { t: 'rug', x: 700, y: 473, r: 90, w: 2.4, d: 1.6, color: 'Grey' },
      { t: 'coffeeTable', x: 700, y: 473, r: 90, w: 1.0, d: 0.55, top: 'oak' },
      { t: 'armchair', x: 620, y: 473, r: 270, fab: 'sand' },
      // --- elevators, stairs
      { t: 'elevator', x: 573, y: 222, r: 0, w: 1.15 }, { t: 'elevator', x: 734, y: 222, r: 0, w: 1.15 },
      { t: 'elevator', x: 607, y: 992, r: 180, w: 1.3 },
      { t: 'stair', x: 990, y: 141, r: 90, w: 2.0, d: 3.1, flights: 2 },
      { t: 'stair', x: 1694, y: 141, r: 90, w: 2.0, d: 4.2, flights: 2 },

      // --- conference (oval, 8 seats) and small conference (6 seats)
      { t: 'confTable', x: 666, y: 795, r: 0, shape: 'oval', w: 2.5, d: 1.05, seats: 8 },
      { t: 'tv', x: 538, y: 795, r: 270, w: 1.5, console: false },
      { t: 'confTable', x: 1120, y: 545, r: 90, w: 2.2, d: 1.0, seats: 6, ends: 0, top: 'oak', fab: 'navy' },
      { t: 'tv', x: 1120, y: 402, r: 0, w: 1.3 },
      // --- phone booths
      { t: 'booth', x: 968, y: 712, r: 0, w: 1.0, d: 1.0 }, { t: 'booth', x: 1044, y: 712, r: 0, w: 1.0, d: 1.0 }, { t: 'booth', x: 1166, y: 712, r: 0, w: 1.0, d: 1.0 },
      { t: 'booth', x: 1570, y: 262, r: 0, w: 0.95, d: 0.85 },

      // --- lounge & event space
      { t: 'rug', x: 815, y: 1075, r: 90, w: 2.8, d: 2.3, color: 'Navy' },
      { t: 'sofa', x: 727, y: 1075, r: 270, seats: 3, w: 2.2, fab: 'charcoal', pillow: 'mustard' },
      { t: 'coffeeTable', x: 800, y: 1075, r: 90, round: true, w: 1.0, d: 0.55 },
      { t: 'armchair', x: 885, y: 1030, r: 110, fab: 'sand' }, { t: 'armchair', x: 885, y: 1120, r: 70, fab: 'sand' },
      { t: 'highTable', x: 1018, y: 864, r: 0, w: 1.85, d: 0.8, stools: 3 },
      { t: 'plant', x: 1162, y: 1112, size: 'tall' },
      { t: 'cafeTable', x: 1040, y: 1060, r: 0.4, chairs: 3, a0: 1.57 },

      // --- kitchen: counter with sink on the wall, island with stools
      { t: 'kitchen', x: 1242, y: 535, r: 270, w: 3.6, d: 0.62, sink: 0, fridge: 'right' },
      { t: 'island', x: 1385, y: 535, r: 270, w: 2.2, d: 0.95, stools: 3 },
      { t: 'cafeTable', x: 1460, y: 440, r: 0.4, chairs: 2, a0: 0 },

      // --- restrooms
      { t: 'toilet', x: 1246, y: 97, r: 90 }, { t: 'toilet', x: 1246, y: 154, r: 90 },
      { t: 'toilet', x: 1440, y: 97, r: 270 }, { t: 'toilet', x: 1383, y: 168, r: 270 },
      { t: 'vanity', x: 1255, y: 240, r: 90, w: 0.5 }, { t: 'vanity', x: 1393, y: 258, r: 180, w: 0.9, sinks: 2 },
    ],
  },

  // ------------------------------------------------------------------ 10 E 38th St (loft floors; the drawings
  // are the architect's plans with no furniture — open areas are furnished
  // sparsely: benches between the columns, reception by the elevators,
  // meeting tables where the drawing shows rooms).
  [F('10-e-38th', 'floor-03')]: {
    grid: [2000, 1027],
    base: 'concrete',
    rooms: [
      ['oak', 100, 410, 1700, 990], ['stone', 320, 205, 520, 410],
      ['carpet', 100, 62, 325, 335], ['carpet', 1504, 697, 1700, 882], ['carpetBlue', 520, 222, 818, 372],
      ['tile', 1275, 90, 1545, 305], ['tile', 1545, 45, 1595, 325],
      ['shaft', 332, 67, 498, 203], ['shaft', 542, 67, 660, 203], ['shaft', 682, 67, 801, 203], ['stair', 848, 40, 1005, 207],
    ],
    erase: [[332, 67, 498, 203], [542, 67, 660, 203], [682, 67, 801, 203], [850, 40, 1005, 205], [1555, 240, 1590, 285], [1505, 150, 1532, 232]],
    items: [
      // private office on the street and the meeting room off the lobby
      { t: 'desk', x: 215, y: 130, r: 0, w: 1.6, d: 0.75 },
      { t: 'credenza', x: 215, y: 76, r: 0, w: 1.8, d: 0.42 },
      { t: 'boardChair', x: 185, y: 215, r: 180 }, { t: 'boardChair', x: 245, y: 215, r: 180 },
      { t: 'plant', x: 135, y: 300, size: 'tall' },
      { t: 'confTable', x: 668, y: 292, r: 0, w: 3.0, d: 1.05, seats: 8, ends: 0 },
      { t: 'tv', x: 532, y: 292, r: 270, w: 1.3, console: false },
      // reception facing the elevators
      { t: 'reception', x: 425, y: 330, r: 180, R: 1.05, span: 1.7, deep: 0.55 },
      { t: 'plant', x: 500, y: 240, size: 'small' },
      // workstation benches between the column lines
      { t: 'desks', x: 300, y: 560, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 690, y: 560, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 1080, y: 560, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 390, y: 862, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      // lounge beside the half-height partition
      { t: 'rug', x: 880, y: 860, r: 0, w: 3.0, d: 2.3, color: 'Grey' },
      { t: 'sofa', x: 880, y: 935, r: 180, seats: 3, w: 2.4, fab: 'navy' },
      { t: 'coffeeTable', x: 880, y: 858, r: 0, w: 1.2, d: 0.6 },
      { t: 'armchair', x: 820, y: 790, r: 340, fab: 'cognac' }, { t: 'armchair', x: 940, y: 790, r: 20, fab: 'cognac' },
      { t: 'highTable', x: 1190, y: 870, r: 0, w: 2.0, d: 0.85, stools: 3 },
      // pantry counter and café tables by the restrooms
      { t: 'kitchen', x: 1572, y: 187, r: 90, w: 4.3, d: 0.55, sink: 1.3, fridge: 'left' },
      { t: 'cafeTable', x: 1330, y: 520, r: 0.42, chairs: 4 }, { t: 'cafeTable', x: 1480, y: 520, r: 0.42, chairs: 4 },
      // private office at the rear
      { t: 'office', box: [1510, 703, 1696, 878], desks: 2, wall: 'right' },
      // restrooms
      { t: 'toilet', x: 1305, y: 122, r: 0 }, { t: 'toilet', x: 1370, y: 122, r: 0 }, { t: 'toilet', x: 1445, y: 122, r: 0 },
      { t: 'vanity', x: 1395, y: 255, r: 90, w: 0.5 }, { t: 'vanity', x: 1518, y: 190, r: 90, w: 0.9, sinks: 2 },
      // elevators, stair, plants
      { t: 'elevator', x: 423, y: 213, r: 0, w: 1.15 }, { t: 'elevator', x: 586, y: 213, r: 0, w: 0.85 }, { t: 'elevator', x: 735, y: 213, r: 0, w: 0.85 },
      { t: 'stair', x: 928, y: 122, r: 90, w: 2.6, d: 2.6, flights: 2 },
      { t: 'plant', x: 135, y: 690, size: 'tall' }, { t: 'plant', x: 1650, y: 420, size: 'tall' }, { t: 'plant', x: 630, y: 955, size: 'bush' },
    ],
  },

  [F('10-e-38th', 'floor-08')]: {
    grid: [2000, 1109],
    base: 'oak',
    rooms: [
      ['stone', 335, 225, 555, 455],
      ['carpet', 99, 59, 337, 345], ['carpet', 99, 760, 316, 1057], ['carpet', 851, 455, 1050, 634], ['carpet', 820, 634, 1050, 796],
      ['carpet', 1049, 459, 1247, 752], ['carpet', 622, 903, 1386, 1057],
      ['carpetBlue', 554, 238, 851, 352], ['carpetBlue', 555, 634, 820, 796], ['carpetBlue', 1572, 673, 1817, 947],
      ['tile', 1238, 70, 1585, 345], ['tile', 1585, 62, 1630, 270],
      ['shaft', 352, 67, 536, 215], ['shaft', 578, 67, 711, 215], ['shaft', 729, 67, 862, 215], ['stair', 878, 52, 1090, 216],
    ],
    erase: [
      [352, 67, 536, 215], [578, 67, 711, 215], [729, 67, 862, 215], [878, 52, 1125, 216], [1585, 62, 1632, 272],
      [1258, 82, 1296, 140], [1364, 82, 1400, 140], [1425, 85, 1462, 112], [1520, 82, 1556, 140], [1352, 256, 1388, 296], [1412, 256, 1450, 296],
    ],
    items: [
      // street-side offices
      { t: 'desk', x: 215, y: 125, r: 0, w: 1.6, d: 0.75 },
      { t: 'credenza', x: 215, y: 72, r: 0, w: 1.8, d: 0.42 },
      { t: 'boardChair', x: 185, y: 215, r: 180 }, { t: 'boardChair', x: 245, y: 215, r: 180 },
      { t: 'plant', x: 300, y: 85, size: 'small' },
      { t: 'office', box: [128, 768, 312, 1050], desks: 2, wall: 'left' },
      { t: 'shelf', x: 300, y: 980, r: 90, w: 1.2, h: 1.1 },
      // open workstations by the street windows
      { t: 'desks', x: 330, y: 455, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 330, y: 655, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      // reception and meeting room off the elevator lobby
      { t: 'reception', x: 380, y: 292, r: 270, R: 1.0, span: 1.6, deep: 0.55 },
      { t: 'confTable', x: 702, y: 292, r: 0, w: 3.0, d: 1.0, seats: 8, ends: 0 },
      { t: 'tv', x: 566, y: 292, r: 270, w: 1.2, console: false },
      { t: 'printer', x: 1020, y: 270, r: 0 },
      // interior rooms: team room, offices, small meeting room
      { t: 'desks', x: 703, y: 545, r: 0, n: 3, w: 1.3, d: 0.65, double: true },
      { t: 'office', box: [858, 462, 1045, 628], desks: 2, wall: 'right' },
      { t: 'confTable', x: 688, y: 712, r: 0, w: 2.2, d: 1.0, seats: 6, ends: 0, top: 'oak', fab: 'navy' },
      { t: 'office', box: [826, 640, 1045, 790], desks: 2, wall: 'top' },
      { t: 'office', box: [1055, 470, 1242, 745], desks: 4, layout: 'bench', axis: 'y' },
      { t: 'confTable', x: 1335, y: 668, r: 0, shape: 'round', w: 1.1, d: 1.1, seats: 4, top: 'oak', a0: 0.785 },
      // offices along the rear wall
      { t: 'office', box: [626, 910, 958, 1050], desks: 3, wall: 'bottom' },
      { t: 'office', box: [968, 910, 1136, 1050], desks: 2, wall: 'bottom' },
      { t: 'office', box: [1146, 910, 1382, 1050], desks: 2, wall: 'bottom' },
      // conference room and lounge on the east side
      { t: 'confTable', x: 1694, y: 808, r: 90, w: 3.0, d: 1.15, seats: 10, ends: 2 },
      { t: 'rug', x: 1700, y: 575, r: 0, w: 2.6, d: 2.0, color: 'Sand' },
      { t: 'armchair', x: 1650, y: 560, r: 300, fab: 'cognac' }, { t: 'armchair', x: 1750, y: 560, r: 60, fab: 'cognac' },
      { t: 'coffeeTable', x: 1700, y: 610, round: true, w: 0.8, d: 0.8 },
      { t: 'plant', x: 1770, y: 380, size: 'tall' },
      // café corner by the street side
      { t: 'highTable', x: 450, y: 880, r: 90, w: 2.0, d: 0.8, stools: 3 },
      // pantry, restrooms, core
      { t: 'kitchen', x: 1606, y: 168, r: 90, w: 3.4, d: 0.5, sink: 0.25, fridge: 'left' },
      { t: 'toilet', x: 1276, y: 112, r: 0 }, { t: 'toilet', x: 1382, y: 112, r: 0 }, { t: 'toilet', x: 1538, y: 112, r: 0 },
      { t: 'vanity', x: 1441, y: 96, r: 0, w: 0.45 }, { t: 'vanity', x: 1371, y: 276, r: 90, w: 0.5 }, { t: 'vanity', x: 1431, y: 276, r: 270, w: 0.5 },
      { t: 'elevator', x: 455, y: 228, r: 0, w: 1.15 }, { t: 'elevator', x: 637, y: 228, r: 0, w: 0.9 }, { t: 'elevator', x: 796, y: 228, r: 0, w: 0.9 },
      { t: 'stair', x: 982, y: 134, r: 90, w: 2.6, d: 3.4, flights: 2 },
      { t: 'plant', x: 135, y: 720, size: 'tall' }, { t: 'plant', x: 560, y: 980, size: 'bush' },
    ],
  },

  [F('10-e-38th', 'floor-10')]: {
    grid: [2000, 1095],
    base: 'concrete',
    rooms: [
      ['oak', 100, 360, 1810, 1050], ['stone', 336, 235, 900, 360],
      ['carpetBlue', 1552, 669, 1806, 935],
      ['tile', 1232, 86, 1588, 348], ['tile', 1588, 60, 1652, 278],
      ['shaft', 350, 72, 532, 217], ['shaft', 575, 72, 706, 217], ['shaft', 725, 72, 856, 217], ['stair', 868, 48, 1090, 215],
    ],
    erase: [
      [350, 72, 532, 217], [575, 72, 706, 217], [725, 72, 856, 217], [868, 48, 1090, 215], [1588, 60, 1652, 278],
      [1290, 95, 1330, 150], [1350, 95, 1395, 150], [1415, 92, 1465, 122], [1485, 95, 1530, 150], [1368, 252, 1405, 298], [1415, 300, 1450, 340],
    ],
    items: [
      { t: 'reception', x: 452, y: 365, r: 180, R: 1.05, span: 1.7, deep: 0.55 },
      { t: 'plant', x: 340, y: 255, size: 'small' },
      { t: 'desks', x: 300, y: 545, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 728, y: 545, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 1135, y: 545, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 300, y: 905, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'rug', x: 735, y: 905, r: 0, w: 3.0, d: 2.4, color: 'Sand' },
      { t: 'sofaL', x: 735, y: 965, r: 180, w: 2.6, l: 1.7, side: 1, fab: 'charcoal', pillow: 'mustard' },
      { t: 'coffeeTable', x: 735, y: 890, r: 0, w: 1.1, d: 0.6 },
      { t: 'armchair', x: 690, y: 815, r: 0, fab: 'sand' },
      { t: 'highTable', x: 1140, y: 905, r: 0, w: 2.2, d: 0.85, stools: 3 },
      { t: 'cafeTable', x: 1480, y: 450, r: 0.42, chairs: 4 }, { t: 'cafeTable', x: 1640, y: 450, r: 0.42, chairs: 4 },
      { t: 'confTable', x: 1680, y: 812, r: 90, w: 2.9, d: 1.1, seats: 8, ends: 0 },
      { t: 'tv', x: 1680, y: 683, r: 0, w: 1.4, console: false },
      { t: 'kitchen', x: 1610, y: 168, r: 90, w: 3.6, d: 0.55, sink: 0.42, fridge: 'left' },
      { t: 'toilet', x: 1305, y: 118, r: 0 }, { t: 'toilet', x: 1372, y: 118, r: 0 }, { t: 'toilet', x: 1511, y: 118, r: 0 },
      { t: 'vanity', x: 1442, y: 105, r: 0, w: 0.45 }, { t: 'vanity', x: 1388, y: 275, r: 90, w: 0.5 }, { t: 'vanity', x: 1430, y: 320, r: 270, w: 0.5 },
      { t: 'elevator', x: 452, y: 226, r: 0, w: 1.15 }, { t: 'elevator', x: 633, y: 226, r: 0, w: 0.9 }, { t: 'elevator', x: 791, y: 226, r: 0, w: 0.9 },
      { t: 'stair', x: 978, y: 132, r: 90, w: 2.7, d: 3.6, flights: 2 },
      { t: 'plant', x: 140, y: 730, size: 'tall' }, { t: 'plant', x: 1770, y: 380, size: 'tall' }, { t: 'plant', x: 1000, y: 1010, size: 'bush' },
    ],
  },

  [F('10-e-38th', 'floor-11')]: {
    grid: [2000, 1102],
    base: 'oak',
    rooms: [
      ['stone', 345, 228, 551, 420],
      ['carpet', 128, 50, 340, 326], ['carpet', 128, 334, 340, 588], ['carpet', 128, 596, 340, 864], ['carpet', 940, 760, 1140, 1060], ['carpet', 1147, 760, 1363, 1060],
      ['carpetBlue', 128, 872, 515, 1060], ['carpetBlue', 519, 760, 940, 1060],
      ['tile', 1497, 47, 1800, 330],
      ['shaft', 354, 72, 533, 217], ['shaft', 582, 72, 709, 217], ['shaft', 732, 72, 860, 217], ['stair', 868, 48, 1090, 214],
    ],
    erase: [[354, 72, 533, 217], [582, 72, 709, 217], [732, 72, 860, 217], [868, 48, 1142, 214], [1495, 45, 1770, 100]],
    items: [
      // street-side private offices
      { t: 'desk', x: 230, y: 120, r: 0, w: 1.6, d: 0.75 },
      { t: 'credenza', x: 230, y: 62, r: 0, w: 1.8, d: 0.42 },
      { t: 'boardChair', x: 200, y: 210, r: 180 }, { t: 'boardChair', x: 260, y: 210, r: 180 },
      { t: 'office', box: [130, 338, 336, 584], desks: 2, wall: 'left' },
      { t: 'office', box: [130, 600, 336, 860], desks: 2, wall: 'left' },
      { t: 'confTable', x: 320, y: 965, r: 0, w: 2.6, d: 1.05, seats: 6, ends: 0, top: 'oak', fab: 'navy' },
      // boardroom and offices along the rear
      { t: 'confTable', x: 730, y: 925, r: 0, w: 4.0, d: 1.3, seats: 12, ends: 2 },
      { t: 'tv', x: 730, y: 1045, r: 180, w: 1.8, console: false },
      { t: 'office', box: [945, 790, 1136, 1060], desks: 3, wall: 'bottom' },
      { t: 'office', box: [1150, 790, 1358, 1060], desks: 4, layout: 'bench', axis: 'y' },
      // reception, copy room
      { t: 'reception', x: 457, y: 400, r: 180, R: 1.05, span: 1.7, deep: 0.55 },
      { t: 'lockers', x: 708, y: 252, r: 0, w: 3.2 }, { t: 'printer', x: 830, y: 255, r: 0 },
      // open workstations, lounge
      { t: 'desks', x: 640, y: 600, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 1070, y: 600, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'rug', x: 1580, y: 560, r: 0, w: 3.0, d: 2.4, color: 'Grey' },
      { t: 'sofa', x: 1580, y: 635, r: 180, seats: 3, w: 2.4, fab: 'charcoal' },
      { t: 'coffeeTable', x: 1580, y: 560, r: 0, w: 1.2, d: 0.6 },
      { t: 'armchair', x: 1520, y: 490, r: 340, fab: 'cognac' }, { t: 'armchair', x: 1640, y: 490, r: 20, fab: 'cognac' },
      { t: 'highTable', x: 1580, y: 870, r: 0, w: 2.0, d: 0.85, stools: 3 },
      // pantry
      { t: 'kitchen', x: 1631, y: 74, r: 0, w: 4.7, d: 0.6, sink: -0.68, fridge: 'left' },
      { t: 'cafeTable', x: 1590, y: 230, r: 0.42, chairs: 4 }, { t: 'cafeTable', x: 1730, y: 230, r: 0.42, chairs: 4 },
      // core
      { t: 'elevator', x: 457, y: 228, r: 0, w: 1.15 }, { t: 'elevator', x: 640, y: 228, r: 0, w: 0.9 }, { t: 'elevator', x: 801, y: 228, r: 0, w: 0.9 },
      { t: 'stair', x: 980, y: 132, r: 90, w: 2.7, d: 3.6, flights: 2 },
      { t: 'plant', x: 380, y: 300, size: 'small' }, { t: 'plant', x: 1770, y: 400, size: 'tall' }, { t: 'plant', x: 1450, y: 1010, size: 'bush' },
    ],
  },

  // ------------------------------------------------------------------ 120 E 56th St
  // Floors 3–12 (suite layouts, composites with the 5th-floor plan and the
  // test fits) are built in js/data/layouts-120-e-56th.js. Floors 13–15: one
  // plate under the crown with terraces on three sides and no suite evidence —
  // a single tenant floor, sparsely furnished (≈12 desks on ≈5,400 SF).
  ...layouts120e56,

  [F('120-e-56th', 'typical-floors-13-15-1960s')]: {
    grid: [1506, 2000],
    base: 'oak',
    rooms: [
      ['concrete', 0, 0, 1506, 188], ['terrace', 54, 188, 1416, 298], ['terrace', 54, 1470, 445, 1698], ['terrace', 1022, 1470, 1416, 1698],
      ['stone', 330, 868, 1150, 1005], ['stone', 605, 1005, 903, 1140],
      ['tile', 100, 1005, 338, 1162], ['tile', 1130, 1005, 1362, 1162],
      ['shaft', 627, 723, 730, 858], ['shaft', 755, 723, 858, 858],
      ['stair', 75, 753, 262, 1000], ['stair', 1203, 753, 1390, 1000],
    ],
    erase: [
      [40, 25, 1440, 175], [660, 924, 800, 947], [160, 1105, 250, 1130], [1182, 1110, 1305, 1135], [1055, 242, 1365, 270], [105, 1565, 415, 1590], [1050, 1570, 1360, 1595],
      [629, 725, 728, 856], [757, 725, 856, 856], [78, 755, 260, 998], [1205, 755, 1388, 998],
      [112, 1018, 155, 1052], [112, 1098, 155, 1134], [300, 1056, 333, 1145], [1312, 1024, 1355, 1060], [1312, 1100, 1355, 1137], [1137, 1060, 1176, 1150],
    ],
    items: [
      // terraces: planters and café tables
      { t: 'planter', x: 420, y: 235, r: 0, w: 4.0, d: 0.45 }, { t: 'planter', x: 1060, y: 235, r: 0, w: 4.0, d: 0.45 },
      { t: 'cafeTable', x: 740, y: 255, r: 0.35, chairs: 2, a0: 0, top: 'white' },
      { t: 'cafeTable', x: 255, y: 1580, r: 0.4, chairs: 4, top: 'white' }, { t: 'planter', x: 255, y: 1655, r: 0, w: 4.5, d: 0.4 },
      { t: 'cafeTable', x: 1210, y: 1580, r: 0.4, chairs: 4, top: 'white' }, { t: 'planter', x: 1210, y: 1655, r: 0, w: 4.5, d: 0.4 },
      // north: one bench of six, a private office desk, a meeting table
      { t: 'desks', x: 330, y: 450, r: 0, n: 3, w: 1.4, d: 0.7, double: true },
      { t: 'desk', x: 1130, y: 375, r: 180, w: 1.6, d: 0.75 }, { t: 'credenza', x: 1320, y: 520, r: 90, w: 1.6, d: 0.45 },
      { t: 'confTable', x: 712, y: 450, r: 0, w: 2.4, d: 1.0, seats: 6, ends: 0, top: 'oak', fab: 'navy' },
      { t: 'plant', x: 712, y: 330, size: 'tall' }, { t: 'plant', x: 100, y: 330, size: 'small' }, { t: 'plant', x: 1385, y: 330, size: 'small' },
      // core
      { t: 'elevator', x: 678, y: 869, r: 0, w: 1.0 }, { t: 'elevator', x: 806, y: 869, r: 0, w: 1.0 },
      { t: 'stair', x: 168, y: 876, r: 0, w: 2.8, d: 3.9, flights: 2 },
      { t: 'stair', x: 1296, y: 876, r: 0, w: 2.8, d: 3.9, flights: 2 },
      { t: 'toilet', x: 134, y: 1034, r: 270 }, { t: 'toilet', x: 134, y: 1115, r: 270 }, { t: 'vanity', x: 316, y: 1100, r: 90, w: 1.1, sinks: 2 },
      { t: 'toilet', x: 1333, y: 1041, r: 90 }, { t: 'toilet', x: 1333, y: 1119, r: 90 }, { t: 'vanity', x: 1154, y: 1106, r: 270, w: 1.1, sinks: 2 },
      // south: reception, benches, lounge in the bay window
      { t: 'reception', x: 754, y: 1190, r: 0, R: 1.15, span: 1.7, deep: 0.55 },
      { t: 'desks', x: 300, y: 1330, r: 0, n: 2, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 1190, y: 1330, r: 0, n: 1, w: 1.4, d: 0.7, double: true },
      { t: 'sofa', x: 733, y: 1640, r: 180, seats: 3, w: 2.4, fab: 'sand', pillow: 'navy' },
      { t: 'coffeeTable', x: 733, y: 1560, r: 0, round: true, w: 1.0, d: 0.6 },
      { t: 'armchair', x: 625, y: 1505, r: 300, fab: 'cognac' }, { t: 'armchair', x: 841, y: 1505, r: 60, fab: 'cognac' },
      { t: 'plant', x: 500, y: 1660, size: 'tall' }, { t: 'plant', x: 965, y: 1660, size: 'tall' },
    ],
  },
  // ------------------------------------------------------------------ 8 W 36th St, ground floor (YOON)
  // YOON Haeundae Galbi, Korean barbecue. Illustrative layout (see
  // floorplans.js) furnished from the restaurant's gallery photos: grey stone
  // floor with white-marble chevron runners, reclaimed-wood bar on dark marble,
  // stair behind a seigaiha-tiled pier, butcher-block grill tables between
  // leather banquettes on walnut panelling with stacked-stone strips, private
  // rooms in mauve felt with linen pendants. Generated by a script (grid = px).
  [F('8-w-36th', 'floor-01-yoon')]: {
    wallH: 1.6,
    base: 'slate',
    grid: [968, 2440],
    rooms: [
      ['slateLight', 104.0, 1256.0, 628.0, 2004.0],
      ['slateLight', 104.0, 2004.0, 444.0, 2240.0],
      ['tile', 104.0, 2048.0, 440.0, 2240.0],
      ['tile', 153.6, 656.0, 276.0, 1232.0],
      ['tile', 692.0, 656.0, 814.4, 1232.0],
      ['stone', 640.0, 1576.0, 864.0, 2240.0],
      ['stair', 528.0, 1496.0, 628.0, 2024.0],
      ['stair', 640.0, 1256.0, 724.0, 1564.0],
      ['shaft', 736.0, 1416.0, 864.0, 1564.0],
      ['concrete', 736.0, 1256.0, 864.0, 1404.0],
      ['tile', 104.0, 376.0, 280.0, 632.0],
      ['terrace', 104.0, 104.0, 864.0, 364.0],
      ['terrace', 292.0, 376.0, 368.0, 632.0],
    ],
    erase: [
      [256.5, 2085.5, 319.5, 2106.0],
      [314.5, 1661.5, 357.5, 1682.0],
      [565.1, 1507.0, 590.6, 1524.5],
      [669.1, 1267.0, 694.6, 1284.5],
      [720.5, 1885.5, 783.5, 1906.0],
      [731.0, 1927.0, 773.0, 1944.5],
      [778.5, 1455.0, 821.5, 1472.5],
      [309.0, 949.5, 378.5, 970.0],
      [681.5, 534.0, 750.5, 553.0],
      [688.5, 562.0, 743.5, 581.0],
      [448.0, 535.0, 488.0, 552.5],
      [133.0, 471.0, 163.0, 488.5],
      [226.6, 471.0, 256.6, 488.5],
      [407.0, 325.5, 488.5, 346.0],
    ],
    items: [
      {t: 'hostStand', x: 284.0, y: 2156.0, r: 0},
      {t: 'bench', x: 360.0, y: 2214.4, r: 180, w: 1.5},
      {t: 'plant', x: 460.0, y: 2204.0, r: 0, size: 'tall'},
      {t: 'plant', x: 140.0, y: 2072.0, r: 0, size: 'bush'},
      {t: 'backBar', x: 128.0, y: 1632.0, r: 270, w: 7.2},
      {t: 'barCounter', x: 228.0, y: 1632.0, r: 270, w: 6.6, stools: 8},
      {t: 'grillTable', x: 460.0, y: 1848.0, r: 0, w: 0.75, d: 0.75, seats: {front: 1, back: 1, left: 0, right: 0}},
      {t: 'grillTable', x: 460.0, y: 1672.0, r: 0, w: 0.75, d: 0.75, seats: {front: 1, back: 1, left: 0, right: 0}},
      {t: 'grillTable', x: 460.0, y: 1496.0, r: 0, w: 0.75, d: 0.75, seats: {front: 1, back: 1, left: 0, right: 0}},
      {t: 'stair', x: 578.0, y: 1760.0, r: 0, w: 1.2, d: 6.6, steps: 24, top: 1.9},
      {t: 'stairGlass', x: 529.6, y: 1760.0, r: 270, w: 6.6, top: 1.9},
      {t: 'stair', x: 681.6, y: 1410.0, r: 0, w: 1.0, d: 3.85, steps: 13, top: 1.9},
      {t: 'lattice', x: 520.0, y: 1268.0, r: 0, w: 2.6},
      {t: 'elevator', x: 800.0, y: 1578.4, r: 0, w: 0.9, h: 1.55},
      {t: 'plant', x: 832.0, y: 2192.0, r: 0, size: 'tall'},
      {t: 'banquette', x: 839.2, y: 944.0, r: 90, w: 7.2},
      {t: 'grillTable', x: 777.6, y: 1160.0, r: 90, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'grillTable', x: 777.6, y: 1016.0, r: 90, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'grillTable', x: 777.6, y: 872.0, r: 90, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'grillTable', x: 777.6, y: 728.0, r: 90, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'banquette', x: 128.8, y: 944.0, r: 270, w: 7.2},
      {t: 'grillTable', x: 190.4, y: 1160.0, r: 270, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'grillTable', x: 190.4, y: 1016.0, r: 270, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'grillTable', x: 190.4, y: 872.0, r: 270, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'grillTable', x: 190.4, y: 728.0, r: 270, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'grillTable', x: 484.0, y: 1144.0, r: 0, w: 0.8, d: 1.25, seats: {front: 0, back: 0, left: 2, right: 2}},
      {t: 'grillTable', x: 484.0, y: 960.0, r: 0, w: 0.8, d: 1.25, seats: {front: 0, back: 0, left: 2, right: 2}},
      {t: 'grillTable', x: 484.0, y: 776.0, r: 0, w: 0.8, d: 1.25, seats: {front: 0, back: 0, left: 2, right: 2}},
      {t: 'toilet', x: 148.0, y: 408.0, r: 0},
      {t: 'toilet', x: 241.6, y: 408.0, r: 0},
      {t: 'vanity', x: 124.8, y: 588.0, r: 270, w: 0.9, sinks: 1},
      {t: 'banquette', x: 468.0, y: 400.8, r: 0, w: 2.1},
      {t: 'grillTable', x: 468.0, y: 460.0, r: 0, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'pendant', x: 468.0, y: 460.0, r: 0},
      {t: 'banquette', x: 716.0, y: 400.8, r: 0, w: 3.6},
      {t: 'grillTable', x: 644.0, y: 460.0, r: 0, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'pendant', x: 644.0, y: 460.0, r: 0},
      {t: 'grillTable', x: 788.0, y: 460.0, r: 0, w: 1.25, d: 0.8, seats: {front: 2, back: 0, left: 0, right: 0}},
      {t: 'pendant', x: 788.0, y: 460.0, r: 0},
      {t: 'cookLine', x: 632.0, y: 137.6, r: 0, w: 5.4},
      {t: 'prepTable', x: 560.0, y: 276.0, r: 0, w: 2.4, d: 0.75},
      {t: 'reachIn', x: 832.0, y: 300.0, r: 90, w: 1.4},
      {t: 'dishSink', x: 134.4, y: 232.0, r: 270, w: 2.4},
      {t: 'prepTable', x: 256.0, y: 136.0, r: 0, w: 1.6, d: 0.7},
      {t: 'wallPanel', x: 105.3, y: 2104.0, r: 270, w: 3.4, style: 'marble', h: 1.9},
      {t: 'wallPanel', x: 105.3, y: 1632.0, r: 270, w: 7.6, style: 'marble', h: 1.9},
      {t: 'wallPanel', x: 482.0, y: 2045.3, r: 0, w: 0.95, style: 'seigaiha'},
      {t: 'wallPanel', x: 442.7, y: 2024.0, r: 270, w: 0.5, style: 'seigaiha'},
      {t: 'wallPanel', x: 521.3, y: 2024.0, r: 90, w: 0.5, style: 'seigaiha'},
      {t: 'wallPanel', x: 626.7, y: 1696.0, r: 90, w: 6.2, style: 'walnut', strip: 0},
      {t: 'wallPanel', x: 626.7, y: 1336.0, r: 90, w: 1.95, style: 'walnut', strip: 0},
      {t: 'wallPanel', x: 862.7, y: 944.0, r: 90, w: 7.5, style: 'walnut', strip: 1.8, off: 0.15, h: 1.9},
      {t: 'wallPanel', x: 105.3, y: 944.0, r: 270, w: 7.5, style: 'walnut', strip: 1.8, off: 0.15, h: 1.9},
      {t: 'wallPanel', x: 746.0, y: 1242.7, r: 180, w: 2.95, style: 'stack'},
      {t: 'wallPanel', x: 132.0, y: 645.3, r: 0, w: 0.7, style: 'walnut', strip: 0},
      {t: 'wallPanel', x: 262.0, y: 645.3, r: 0, w: 0.75, style: 'walnut', strip: 0},
      {t: 'wallPanel', x: 388.0, y: 645.3, r: 0, w: 0.5, style: 'stack'},
      {t: 'wallPanel', x: 544.0, y: 645.3, r: 0, w: 1.6, style: 'walnut', strip: 0},
      {t: 'wallPanel', x: 788.0, y: 645.3, r: 0, w: 1.9, style: 'walnut', strip: 0},
      {t: 'wallPanel', x: 569.3, y: 504.0, r: 270, w: 3.2, style: 'mauve'},
      {t: 'wallPanel', x: 862.7, y: 504.0, r: 90, w: 3.2, style: 'mauve', h: 1.9},
      {t: 'wallPanel', x: 716.0, y: 377.3, r: 0, w: 3.7, style: 'strips'},
      {t: 'wallPanel', x: 788.0, y: 630.7, r: 180, w: 1.9, style: 'mauve'},
      {t: 'wallPanel', x: 588.0, y: 630.7, r: 180, w: 0.5, style: 'mauve'},
      {t: 'wallPanel', x: 381.3, y: 504.0, r: 270, w: 3.2, style: 'walnut', strip: 0.0, stripAt: [-1.3]},
      {t: 'wallPanel', x: 554.7, y: 504.0, r: 90, w: 3.2, style: 'mauve'},
      {t: 'wallPanel', x: 468.0, y: 377.3, r: 0, w: 2.2, style: 'chevron'},
    ],
  },
  // ------------------------------------------------------------------ 370 W 51st St, typical floor (2nd–6th)
  // Illustrative layout (see floorplans.js), drawn by a script on the model's
  // L-shaped footprint: public hall along the rear from the stair, five
  // apartments per floor (A–E; A = Ninth Ave corner). Furnished after the
  // tenants' photos: oak strip floors, white cast-iron radiators under the
  // windows, light grey sectional with yellow cushions on a rug, oval walnut
  // coffee table, white kitchens with stainless fridge and electric range,
  // small round walnut table with two chairs, tiled baths with tub, vanity and
  // WC; bed and nightstands in the bedrooms. Grid = image px.
  [W51]: {
    wallH: 1.35,
    base: 'oakDark',
    grid: [3280, 1040],
    rooms: [
      ['tile', 379, 280, 550, 440],
      ['tile', 663, 408, 805, 565],
      ['tile', 1715, 408, 1895, 570],
      ['tile', 1913, 408, 2095, 590],
      ['tile', 2380, 90, 2531, 250],
      ['tile', 1913, 604, 2195, 800],
      ['stone', 663, 280, 2350, 390],
      ['stair', 965, 390, 1235, 590],
    ],
    erase: [
      [226, 753, 304, 776.5],
      [424.5, 538, 525.5, 561.5],
      [117.5, 483, 232, 506.5],
      [433, 398, 497, 421.5],
      [574, 413, 636.5, 436.5],
      [703, 508, 767, 531.5],
      [1489.5, 478, 1590.5, 501.5],
      [1773, 508, 1837, 531.5],
      [1968, 508, 2032, 531.5],
      [2139, 463, 2201.5, 486.5],
      [2004.5, 758, 2105.5, 781.5],
      [2397.5, 758, 2512, 781.5],
      [2896, 758, 2974, 781.5],
      [2896, 113, 2974, 136.5],
      [2587.5, 108, 2702, 131.5],
      [2423, 168, 2487, 191.5],
      [2404.5, 398, 2505.5, 421.5],
      [1753, 323, 1896.5, 346.5],
      [1066, 548, 1133.5, 572],
      [2822.5, 546.5, 2987.5, 574],
      [2833.5, 381.5, 2997, 409],
      [1387.5, 753.5, 1602.5, 781],
      [813, 753.5, 1027.5, 781],
      [314, 591.5, 476, 619],
      [965, 390, 1235, 590],
    ],
    items: [
      { t: 'radiator', x: 275, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 570, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 770, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 1060, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 1300, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 1500, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 1770, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 2060, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 2340, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 2540, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 2820, y: 788, r: 180, w: 0.8 },
      { t: 'radiator', x: 3088, y: 730, r: 90, w: 0.75 },
      { t: 'radiator', x: 3088, y: 600, r: 90, w: 0.75 },
      { t: 'radiator', x: 3088, y: 445, r: 90, w: 0.75 },
      { t: 'radiator', x: 3088, y: 295, r: 90, w: 0.75 },
      { t: 'radiator', x: 3088, y: 170, r: 90, w: 0.75 },
      { t: 'radiator', x: 2990, y: 102, r: 0, w: 0.8 },
      { t: 'radiator', x: 2700, y: 102, r: 0, w: 0.8 },
      { t: 'radiator', x: 2210, y: 292, r: 0, w: 0.7 },
      { t: 'radiator', x: 1920, y: 292, r: 0, w: 0.7 },
      { t: 'radiator', x: 1630, y: 292, r: 0, w: 0.7 },
      { t: 'radiator', x: 1340, y: 292, r: 0, w: 0.7 },
      { t: 'radiator', x: 1050, y: 292, r: 0, w: 0.7 },
      { t: 'radiator', x: 760, y: 292, r: 0, w: 0.7 },
      { t: 'radiator', x: 180, y: 292, r: 0, w: 0.7 },
      { t: 'bed', x: 192, y: 405, r: 270, w: 1.4, l: 2, duvet: 'greyLight' },
      { t: 'nightstand', x: 115, y: 310, r: 270 },
      { t: 'nightstand', x: 115, y: 500, r: 270 },
      { t: 'tub', x: 465, y: 317, r: 0, w: 1.5 },
      { t: 'toilet', x: 465, y: 406, r: 180 },
      { t: 'vanity', x: 404, y: 405, r: 270, w: 0.55, cab: 'walnutDark' },
      { t: 'kitchen', x: 481, y: 487, r: 0, w: 2, fridge: 'left', sink: 0.305, range: 0.05, coffee: false },
      { t: 'sofaL', x: 138, y: 670, r: 270, w: 2.2, l: 1.55, side: -1, fab: 'greyLight', pillow: 'yellow' },
      { t: 'rug', x: 260, y: 670, r: 90, w: 2.2, d: 1.6, color: 'Grey' },
      { t: 'coffeeTable', x: 285, y: 670, r: 90, w: 0.95, d: 0.55, round: true },
      { t: 'cafeTable', x: 560, y: 670, r: 0.36, chairs: 2, a0: 0, top: 'walnut', fab: 'greyLight' },
      { t: 'plant', x: 610, y: 765, r: 0, size: 'small' },
      { t: 'tub', x: 735, y: 444, r: 0, w: 1.38 },
      { t: 'toilet', x: 697, y: 530, r: 270 },
      { t: 'vanity', x: 765, y: 540, r: 180, w: 0.5, cab: 'walnutDark' },
      { t: 'kitchen', x: 914, y: 540, r: 90, w: 1.35, fridge: 'right', sink: null, range: -0.375, coffee: false },
      { t: 'bed', x: 761, y: 687, r: 270, w: 1.35, l: 1.9, duvet: 'sand' },
      { t: 'sofa', x: 1060, y: 655, r: 0, seats: 2, w: 1.6, d: 0.85, fab: 'greyLight', pillow: 'yellow' },
      { t: 'coffeeTable', x: 1060, y: 730, r: 0, w: 0.8, d: 0.45, round: true },
      { t: 'kitchen', x: 1540, y: 441, r: 0, w: 2.6, fridge: 'left', sink: 0.375, range: -0.2, coffee: false },
      { t: 'tub', x: 1805, y: 445, r: 0, w: 1.6 },
      { t: 'toilet', x: 1860, y: 542, r: 180 },
      { t: 'vanity', x: 1770, y: 545, r: 180, w: 0.55, cab: 'walnutDark' },
      { t: 'bed', x: 1797, y: 692, r: 90, w: 1.35, l: 1.9, duvet: 'greyLight' },
      { t: 'nightstand', x: 1870, y: 605, r: 90 },
      { t: 'sofaL', x: 1405, y: 640, r: 0, w: 2.2, l: 1.5, side: -1, fab: 'greyLight', pillow: 'yellow' },
      { t: 'rug', x: 1405, y: 720, r: 0, w: 2.2, d: 1.4, color: 'Grey' },
      { t: 'coffeeTable', x: 1445, y: 725, r: 0, w: 0.95, d: 0.55, round: true },
      { t: 'tub', x: 1990, y: 445, r: 0, w: 1.5 },
      { t: 'toilet', x: 2060, y: 560, r: 180 },
      { t: 'vanity', x: 1950, y: 565, r: 180, w: 0.6, cab: 'walnutDark' },
      { t: 'kitchen', x: 1946, y: 702, r: 270, w: 1.95, fridge: 'left', sink: 0.285, range: 0.05, coffee: false },
      { t: 'cafeTable', x: 2080, y: 690, r: 0.36, chairs: 2, a0: 1.571, top: 'walnut', fab: 'greyLight' },
      { t: 'bed', x: 2309, y: 680, r: 270, w: 1.4, l: 1.95, duvet: 'sand' },
      { t: 'nightstand', x: 2231, y: 775, r: 270 },
      { t: 'sofaL', x: 2667, y: 665, r: 270, w: 2.2, l: 1.55, side: 1, fab: 'greyLight', pillow: 'yellow' },
      { t: 'rug', x: 2795, y: 665, r: 90, w: 2.2, d: 1.7, color: 'Grey' },
      { t: 'coffeeTable', x: 2790, y: 665, r: 90, w: 1, d: 0.55, round: true },
      { t: 'plant', x: 3055, y: 565, r: 0, size: 'tall' },
      { t: 'tub', x: 2455, y: 127, r: 0, w: 1.48 },
      { t: 'toilet', x: 2414, y: 215, r: 270 },
      { t: 'vanity', x: 2480, y: 225, r: 180, w: 0.55, cab: 'walnutDark' },
      { t: 'bed', x: 2643, y: 225, r: 270, w: 1.35, l: 1.9, duvet: 'greyLight' },
      { t: 'nightstand', x: 2570, y: 120, r: 270 },
      { t: 'kitchen', x: 2525, y: 481, r: 180, w: 2.6, fridge: 'right', sink: -0.225, range: 0.15, coffee: false },
      { t: 'sofaL', x: 2812, y: 245, r: 270, w: 2.2, l: 1.5, side: -1, fab: 'greyLight', pillow: 'yellow' },
      { t: 'rug', x: 2930, y: 245, r: 90, w: 2.1, d: 1.6, color: 'Grey' },
      { t: 'coffeeTable', x: 2925, y: 215, r: 90, w: 0.95, d: 0.55, round: true },
      { t: 'cafeTable', x: 2940, y: 450, r: 0.34, chairs: 2, a0: 0, top: 'walnut', fab: 'greyLight' },
      { t: 'stair', x: 1100, y: 490, r: 90, w: 1.9, d: 2.62, flights: 2 },
    ],
  },
  // ------------------------------------------------------------------ 7225 N Mona Lisa Rd, ground floor
  // Building-only crop of the brochure's site plan (floorplans.js). Three
  // BAYADA HealthCare suites (130 and 100 in the west wing, 125 in the main
  // block), Suite 101 (available, left as a vacant shell), and the diagonal
  // core: entry lobby from the parking notch, elevator, stair and restrooms.
  // The model's wing facade sits ~5.5 m in front of the drawn wing wall: that
  // band is the covered walkway (terrace finish), as is the stepped NE corner
  // the drawing leaves outside the building.
  [F('7225-n-mona-lisa', 'floor-01-building')]: {
    grid: [2200, 1750],
    base: 'stone',
    rooms: [
      // outside the drawn walls but inside the model: covered walkway, NE steps
      ['terrace', 60, 1428, 1393, 1680], ['terrace', 1645, 40, 2140, 148], ['terrace', 1905, 140, 2140, 322], ['terrace', 1240, 40, 1281, 400],
      { f: 'terrace', poly: [[1380, 1545], [1474, 1658], [1380, 1658]] },
      // suites (carpet tile), Suite 101 vacant (bare slab)
      ['carpet', 88, 596, 810, 1424],
      { f: 'carpet', poly: [[818, 596], [1132, 596], [1181, 728], [1402, 946], [1392, 1424], [818, 1424]] },
      { f: 'carpetBlue', poly: [[1672, 578], [2112, 578], [2112, 1652], [1470, 1652], [1395, 1560], [1395, 1110], [1473, 1018], [1681, 826], [1777, 726]] },
      { f: 'concrete', poly: [[1284, 88], [1642, 88], [1642, 150], [1902, 150], [1902, 325], [2090, 325], [2090, 574], [1672, 576], [1594, 515], [1517, 515], [1444, 549], [1284, 400]] },
      // restrooms and the janitor's chase in 130
      ['tile', 662, 852, 768, 1040], ['shaft', 768, 1068, 810, 1172],
      // reception / waiting in 130 (oak)
      ['oak', 96, 1232, 600, 1420, 'x'],
    ],
    erase: [
      // suite labels (redrawn small as tags)
      [436, 886, 524, 940], [234, 948, 736, 1000],
      [1050, 890, 1140, 940], [850, 950, 1335, 1000],
      [1710, 1070, 1800, 1120], [1510, 1135, 1995, 1185],
      [1508, 240, 1772, 478],
      // 130's drawn reception desk (the 3D one replaces it)
      [358, 1290, 487, 1396],
    ],
    tags: [
      ['130 · BAYADA', 450, 925, 0.55], ['100 · BAYADA', 1060, 925, 0.55], ['125 · BAYADA', 1760, 1160, 0.55],
      ['101 · AVAILABLE', 1590, 330, 0.6], ['LOBBY', 1290, 560, 0.4],
    ],
    items: [
      // --- 130: offices along the rear wall, two by the west windows, open work area
      { t: 'shelf', x: 270, y: 622, r: 0, w: 2.2, d: 0.4 },
      { t: 'office', box: [100, 706, 374, 846], desks: 2, wall: 'top' },
      { t: 'office', box: [388, 604, 596, 846], desks: 2, wall: 'top' },
      { t: 'office', box: [604, 604, 806, 846], desks: 2, wall: 'top' },
      { t: 'office', box: [96, 924, 240, 1064], desks: 1, wall: 'left' },
      { t: 'office', box: [96, 1078, 240, 1220], desks: 1, wall: 'left' },
      { t: 'desks', x: 440, y: 1110, r: 0, n: 4, w: 1.3, d: 0.7, double: true },
      { t: 'printer', x: 630, y: 1180, r: 270 },
      // reception facing the front door, waiting chairs by the west windows
      { t: 'reception', x: 422, y: 1300, r: 0, R: 1.2, span: 1.7, deep: 0.55 },
      { t: 'armchair', x: 128, y: 1300, r: 270, fab: 'navy' }, { t: 'armchair', x: 128, y: 1372, r: 270, fab: 'navy' },
      { t: 'sideTable', x: 124, y: 1336 },
      { t: 'plant', x: 560, y: 1395, size: 'tall' }, { t: 'plant', x: 116, y: 1250, size: 'small' },
      // restrooms
      { t: 'toilet', x: 738, y: 864, r: 90 }, { t: 'toilet', x: 738, y: 932, r: 90 },
      { t: 'vanity', x: 752, y: 994, r: 90, w: 0.55 },

      // --- 100: corner office, four offices on the front, bench in the middle
      { t: 'office', box: [886, 606, 1052, 760], desks: 2, wall: 'top' },
      { t: 'office', box: [824, 1060, 956, 1220], desks: 1, wall: 'left' },
      { t: 'office', box: [824, 1230, 956, 1414], desks: 2, wall: 'bottom' },
      { t: 'office', box: [974, 1272, 1190, 1414], desks: 2, wall: 'bottom' },
      { t: 'office', box: [1200, 1206, 1380, 1414], desks: 2, wall: 'bottom' },
      { t: 'desks', x: 1030, y: 1085, r: 0, n: 3, w: 1.3, d: 0.7, double: true },
      { t: 'credenza', x: 1250, y: 1180, r: 180, w: 1.8, d: 0.45 },
      { t: 'plant', x: 860, y: 880, size: 'tall' },

      // --- 125: offices, two cubicle benches, team area under 101
      { t: 'office', box: [1460, 1044, 1620, 1210], desks: 2, wall: 'top' },
      { t: 'office', box: [1892, 1222, 2084, 1462], desks: 2, wall: 'right' },
      { t: 'office', box: [1892, 1478, 2084, 1644], desks: 2, wall: 'right' },
      { t: 'desks', x: 1545, y: 1372, r: 90, n: 3, w: 1.3, d: 0.7, double: true },
      { t: 'desks', x: 1715, y: 1372, r: 90, n: 3, w: 1.3, d: 0.7, double: true },
      { t: 'desks', x: 1955, y: 740, r: 0, n: 3, w: 1.3, d: 0.7, double: true },
      { t: 'desks', x: 1955, y: 925, r: 0, n: 3, w: 1.3, d: 0.7, double: true },
      { t: 'confTable', x: 1790, y: 860, r: 90, w: 2.4, d: 1.05, seats: 6, ends: 0 },
      { t: 'shelf', x: 1603, y: 1630, r: 180, w: 1.6, d: 0.38 },
      { t: 'plant', x: 2080, y: 1040, size: 'tall' }, { t: 'plant', x: 1430, y: 1180, size: 'bush' },

      // --- core: elevator, stair, restrooms
      { t: 'elevator', x: 1344, y: 649, r: 135, w: 1.0 },
      { t: 'stair', x: 1320, y: 824, r: 135, w: 2.0, d: 3.3, flights: 2 },
      { t: 'plant', x: 1262, y: 470, size: 'tall' }, { t: 'plant', x: 1610, y: 735, size: 'small' },
      { t: 'vanity', x: 1616, y: 600, r: 45, w: 0.5 }, { t: 'vanity', x: 1647, y: 626, r: 45, w: 0.5 },
      { t: 'toilet', x: 1694, y: 684, r: 45 }, { t: 'toilet', x: 1740, y: 728, r: 45 },
      { t: 'vanity', x: 1542, y: 812, r: 135, w: 0.5 }, { t: 'vanity', x: 1518, y: 836, r: 135, w: 0.5 },
      { t: 'toilet', x: 1462, y: 890, r: 135 }, { t: 'toilet', x: 1438, y: 918, r: 135 },
    ],
  },

  // ------------------------------------------------------------------ 7225 N Mona Lisa Rd, 2nd floor
  // Building-only crop of the brochure's (schematic) 2nd-floor plate: suite
  // outlines only, so the fit-outs inside the suites are illustrative, after
  // each tenant's business. The drawn 202 front wall sits ~5 m behind the
  // model's wing facade and is painted out (202 runs to the windows); the
  // stair and elevator stand where the ground-floor core puts them.
  [F('7225-n-mona-lisa', 'floor-02-building')]: {
    grid: [2275, 1575],
    base: 'stone',
    rooms: [
      // outside the drawn suites: stepped NE corner, walkway along the east front
      ['terrace', 1675, -20, 2245, 176], ['terrace', 1925, 170, 2245, 320], ['terrace', 2107, 1055, 2245, 1540], ['terrace', 1825, 1417, 2112, 1540],
      ['carpetBlue', 60, 515, 372, 837],
      ['carpet', 445, 515, 629, 886], ['carpet', 632, 515, 799, 886],
      { f: 'carpet', poly: [[802, 515], [1120, 512], [1212, 600], [1162, 662], [1250, 725], [1250, 886], [802, 886]] },
      // 202 (with the finger corridor beside 204)
      { f: 'carpet', poly: [[57, 840], [372, 840], [372, 932], [1520, 932], [1537, 955], [1537, 1530], [57, 1530]] },
      ['oak', 375, 512, 443, 934],
      // 203 Gentle Dental: vinyl-look tile in the clinic, oak in reception
      { f: 'tile', poly: [[1295, -20], [1675, -20], [1675, 175], [1925, 175], [1925, 320], [2225, 320], [2225, 875], [2045, 875], [2045, 782], [1775, 782], [1295, 362]] },
      ['oak', 1298, -20, 1520, 340, 'x'],
      { f: 'carpetBlue', poly: [[1775, 782], [2045, 782], [2045, 875], [2225, 875], [2225, 1055], [1775, 1055]] },
      { f: 'carpet', poly: [[1537, 932], [1650, 825], [1775, 825], [1775, 1055], [2107, 1055], [2107, 1417], [1825, 1417], [1825, 1530], [1537, 1530]] },
      // elevator shaft
      { f: 'shaft', poly: [[1438, 509], [1500, 565], [1438, 621], [1376, 565]] },
    ],
    erase: [
      // the drawn 202 front wall and the stub of the main block's front behind it
      [50, 1302, 1300, 1334], [1282, 1305, 1309, 1530],
      // labels (redrawn small as tags)
      [108, 556, 330, 752], [452, 618, 802, 730], [812, 593, 1158, 818], [1158, 738, 1202, 818],
      [458, 990, 1134, 1160], [1608, 340, 2044, 496], [1846, 816, 2164, 990], [1566, 1070, 2074, 1314],
    ],
    tags: [
      ['204 · FROST', 130, 812, 0.34], ['206', 536, 620, 0.42], ['208', 715, 620, 0.42], ['210 · SPENCER', 960, 560, 0.42],
      ['202 · SPENCER CONSTRUCTION', 560, 965, 0.5], ['203 · GENTLE DENTAL', 1560, 120, 0.46],
      ['220 · TETRA TECH', 1990, 1020, 0.38], ['200 · MORGAN, COHEN & BACH', 1700, 1475, 0.4],
    ],
    items: [
      // --- core: elevator in its shaft, stair up from the ground-floor lobby
      { t: 'elevator', x: 1405, y: 538, r: 135, w: 1.0 },
      { t: 'partition', x: 1469, y: 537, r: 45, w: 2.2 }, { t: 'partition', x: 1407, y: 593, r: 45, w: 2.2 }, { t: 'partition', x: 1469, y: 593, r: 135, w: 2.2 },
      { t: 'stair', x: 1375, y: 706, r: 135, w: 2.0, d: 3.3, flights: 2 },
      { t: 'plant', x: 1300, y: 420, size: 'tall' }, { t: 'bench', x: 1520, y: 800, r: 135, w: 1.6 },

      // --- 204 Frost Insurance: three agents' desks, a small meeting table
      { t: 'office', box: [70, 525, 364, 690], desks: 3, wall: 'top' },
      { t: 'confTable', x: 262, y: 740, r: 0, w: 1.6, d: 0.9, seats: 4, ends: 0 },
      { t: 'plant', x: 345, y: 815, size: 'small' },
      // --- 206 / 208 Spencer offices
      { t: 'office', box: [452, 522, 624, 880], desks: 2, wall: 'top' },
      { t: 'credenza', x: 538, y: 860, r: 180, w: 1.4, d: 0.42 },
      { t: 'office', box: [638, 522, 794, 880], desks: 2, wall: 'top' },
      { t: 'shelf', x: 716, y: 862, r: 180, w: 1.4, d: 0.36 },
      // --- 210 Spencer Construction: boardroom and two offices
      { t: 'confTable', x: 935, y: 690, r: 0, w: 3.4, d: 1.2, seats: 10, ends: 2 },
      { t: 'tv', x: 935, y: 528, r: 0, w: 1.6 },
      { t: 'office', box: [1050, 770, 1244, 880], desks: 2, wall: 'bottom' },
      { t: 'plant', x: 820, y: 860, size: 'tall' },

      // --- 202 Spencer Construction: open office, plan table, kitchen, meeting room
      { t: 'desks', x: 225, y: 1100, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 540, y: 1100, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 855, y: 1100, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 225, y: 1330, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'desks', x: 540, y: 1330, r: 0, n: 4, w: 1.4, d: 0.7, double: true },
      { t: 'highTable', x: 865, y: 1330, r: 0, w: 2.4, d: 1.2, stools: 3 },
      { t: 'shelf', x: 865, y: 1462, r: 180, w: 2.6, d: 0.4 },
      { t: 'kitchen', x: 1075, y: 955, r: 0, w: 3.0, d: 0.62, sink: -0.4, fridge: 'right' },
      { t: 'cafeTable', x: 1070, y: 1060, r: 0.4, chairs: 4 },
      { t: 'printer', x: 120, y: 1222, r: 90 },
      { t: 'glassWall', x: 1180, y: 1230, r: 90, w: 7.6 },
      { t: 'confTable', x: 1360, y: 1220, r: 90, w: 3.2, d: 1.2, seats: 10, ends: 2 },
      { t: 'tv', x: 1360, y: 958, r: 0, w: 1.5 },
      { t: 'plant', x: 1205, y: 1460, size: 'tall' }, { t: 'plant', x: 80, y: 1460, size: 'bush' }, { t: 'plant', x: 1110, y: 1460, size: 'small' },

      // --- 203 Gentle Dental: reception & waiting off the lobby, seven operatories
      // on the outside walls, sterilization centre, doctor's office
      { t: 'reception', x: 1600, y: 470, r: 45, R: 1.2, span: 1.7, deep: 0.55, fab: 'sage' },
      { t: 'armchair', x: 1330, y: 120, r: 270, fab: 'sage' }, { t: 'armchair', x: 1330, y: 190, r: 270, fab: 'sage' }, { t: 'armchair', x: 1330, y: 260, r: 270, fab: 'sage' },
      { t: 'armchair', x: 1400, y: 30, r: 0, fab: 'sage' }, { t: 'armchair', x: 1465, y: 30, r: 0, fab: 'sage' },
      { t: 'coffeeTable', x: 1420, y: 170, r: 90, w: 1.0, d: 0.55 },
      { t: 'plant', x: 1325, y: 30, size: 'tall' }, { t: 'plant', x: 1500, y: 300, size: 'small' },
      // operatories on the east wall
      { t: 'dentalChair', x: 2168, y: 384, r: 270 }, { t: 'dentalChair', x: 2168, y: 492, r: 270 }, { t: 'dentalChair', x: 2168, y: 600, r: 270 },
      { t: 'dentalChair', x: 2168, y: 708, r: 270 }, { t: 'dentalChair', x: 2168, y: 816, r: 270 },
      { t: 'partition', x: 2152, y: 438, r: 0, w: 3.8 }, { t: 'partition', x: 2152, y: 546, r: 0, w: 3.8 },
      { t: 'partition', x: 2152, y: 654, r: 0, w: 3.8 }, { t: 'partition', x: 2152, y: 762, r: 0, w: 3.8 },
      { t: 'partition', x: 2152, y: 326, r: 0, w: 3.8, h: 0.9 },
      // operatories on the north step
      { t: 'dentalChair', x: 1740, y: 228, r: 180 }, { t: 'dentalChair', x: 1862, y: 228, r: 180 },
      { t: 'partition', x: 1801, y: 252, r: 90, w: 4.2 },
      // sterilization / lab counter on the north wall, centre island
      { t: 'kitchen', x: 1590, y: 26, r: 0, w: 4.0, d: 0.62, sink: 0.6, fridge: null, coffee: false },
      { t: 'island', x: 1890, y: 440, r: 0, w: 2.6, d: 0.9, stools: 0, cab: 'white' },
      // doctor's office
      { t: 'partition', x: 1895, y: 602, r: 0, w: 5.0 }, { t: 'partition', x: 1992, y: 692, r: 90, w: 5.0 },
      { t: 'office', box: [1812, 612, 1984, 776], desks: 1, wall: 'right' },
      { t: 'shelf', x: 1830, y: 700, r: 90, w: 1.6, d: 0.36 },

      // --- 220 Tetra Tech: bench of desks and a small meeting table
      { t: 'office', box: [1786, 884, 2214, 1050], desks: 6, layout: 'bench' },
      { t: 'confTable', x: 1905, y: 830, r: 0, w: 1.8, d: 0.9, seats: 4, ends: 0 },

      // --- 200 Morgan, Cohen & Bach: reception at the lobby door, partners'
      // offices on the east side, paralegals, conference room and library
      { t: 'reception', x: 1690, y: 1000, r: 135, R: 1.2, span: 1.6, deep: 0.55 },
      { t: 'armchair', x: 1575, y: 1060, r: 270, fab: 'cognac' }, { t: 'armchair', x: 1575, y: 1125, r: 270, fab: 'cognac' },
      { t: 'partition', x: 1962, y: 1237, r: 90, w: 10.2 },
      { t: 'partition', x: 2034, y: 1180, r: 0, w: 3.7 }, { t: 'partition', x: 2034, y: 1300, r: 0, w: 3.7 },
      { t: 'office', box: [1970, 1062, 2100, 1176], desks: 1, wall: 'right', w: 1.6 },
      { t: 'office', box: [1970, 1186, 2100, 1296], desks: 1, wall: 'right', w: 1.6 },
      { t: 'office', box: [1970, 1306, 2100, 1412], desks: 1, wall: 'right', w: 1.6 },
      { t: 'office', box: [1700, 1150, 1940, 1290], desks: 4, layout: 'bench' },
      { t: 'confTable', x: 1690, y: 1420, r: 0, w: 3.0, d: 1.15, seats: 8, ends: 2, top: 'walnut' },
      { t: 'shelf', x: 1556, y: 1400, r: 270, w: 2.6, d: 0.38, top: 'walnut' },
      { t: 'shelf', x: 1556, y: 1250, r: 270, w: 2.6, d: 0.38, top: 'walnut' },
      { t: 'plant', x: 1800, y: 1500, size: 'tall' },
    ],
  },
};

// 370 W 51st St: each residential storey (2–6) is the typical layout tagged
// with its own apartment numbers. City records (HPD complaints and
// violations) put apartments 1A–1E on the 2nd storey, so storey n holds
// (n − 1)A … (n − 1)E.
const W51_TAGS = { A: [2230, 500], B: [2655, 405], C: [1375, 530], D: [850, 443], E: [605, 370] };
for (let n = 2; n <= 6; n++) {
  furnishings[`370-w-51st/floor-${n}`] = merge(furnishings[W51], {
    tags: Object.entries(W51_TAGS).map(([u, [x, y]]) => [`${n - 1}${u}`, x, y, 0.34]),
  });
}

export const furnishingFor = (src) => furnishings[src] ?? null;
