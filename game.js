/* ===== MAPA-MÚNDI: contornos reais (lon/lat) → projeção Equal Earth → territórios gerados ===== */
const CONT = { na: "América do Norte", sa: "América do Sul", eu: "Europa", af: "África", as: "Ásia", oc: "Oceania" };
const CONTINENTS = Object.fromEntries(Object.entries(CONT).map(([k, v]) => [k, { nome: v }])); // compatibilidade

// Contornos simplificados, em "lon,lat". O tamanho na tela é proporcional à área real (Equal Earth preserva áreas).
const OUTLINES = {
  na: ["-168,65.5 -165,68.5 -156,71.3 -141,69.7 -128,70.2 -115,68.3 -108,68 -95,69 -94.5,62 -92,57 -86,55.5 -82,53 -79.5,51.5 -79,55 -78,60 -74,62.3 -70,61 -65,60 -62,57 -56,53 -59,48.5 -64,49 -66,45 -70,43 -70,41.5 -74,40.5 -76,37 -76,35 -80,32 -81,30 -80,26 -80.2,25.2 -82,26.5 -84,30 -89,30 -94,29.5 -97,27.5 -97.5,22 -96,19 -94,18.2 -91,19 -90.5,21 -87,21.5 -87.5,18 -88.5,16 -84,15.8 -83.3,12 -83.5,10.5 -81.5,8.8 -79.5,9.5 -77.8,8.2 -80,7.3 -83,8.2 -86,10 -88,13.2 -92,14.5 -96,15.7 -101,17.3 -105.5,20 -105.5,23 -108,25.5 -112.5,29.5 -114.7,31.7 -117,32.5 -120.5,34.5 -122.5,37.5 -124.3,40.4 -124,46 -124.7,48.4 -127,50.5 -130,54.5 -134,58 -139,59.8 -144,60 -148,60.2 -152,59.3 -156,57 -162,55 -165,54.5 -160,58.5 -162,60 -165,62.5 -161,64.5",
    "-73,78.5 -60,82 -30,83.5 -18,81.5 -20,75 -22,70 -32,68 -42,60 -48,61 -52,65 -55,69 -58,75.5 -68,76.5",
    "-90,72.5 -80,73.5 -72,71.5 -62,67 -65,63 -72,63.5 -78,65 -88,70", "-118,73 -105,73 -102,69.5 -112,69 -118,71", "-90,76.5 -75,79 -62,82 -75,83 -90,81 -95,78",
    "-84.9,21.9 -82,23.1 -79,22.5 -74.2,20.2 -77.7,19.9 -80.5,21.7", "-74.4,18.4 -72,19.9 -68.4,18.7 -70,18 -72.5,18"],
  sa: ["-77.4,8.5 -75,11 -72,12 -71.5,10.8 -67,10.7 -62,10.7 -60,8.5 -57,6 -52,5 -50,1.5 -50,0 -48,-1 -44,-2.5 -40,-3 -35,-5.2 -34.8,-8 -37,-12 -39,-17 -41,-22 -44,-23 -48,-26 -48.5,-28 -51,-31 -53.5,-34 -57,-34.9 -58.5,-38.3 -62,-39 -62.5,-41 -65,-41 -65,-45 -67.5,-46.5 -66,-48 -69,-51 -68.5,-52.5 -65.5,-55 -68,-55.2 -72,-53 -75,-50 -74,-46 -73.5,-40 -71.5,-33 -71.5,-28 -70.3,-18.4 -76,-14 -79,-8 -81.2,-6 -80,-3 -81,-1 -80,1 -78,2.5 -77.4,4 -77.8,7"],
  eu: ["-9.3,43 -8,43.7 -2,43.5 -1.3,46 -4.5,48.5 -1.5,49.7 1.5,50.9 4,51.8 7,53.5 8.6,54.9 8.2,57 10.5,57.8 10.5,56 9.8,54.8 12,54.2 14.5,54 18,54.8 20,54.5 21,56 21,57.5 24,57.2 24,59.4 28,59.9 30.2,60 33,66.5 40,67 44,68 56,68.5 60,69 60,56 60,51 55,50.5 52,48 49,46.5 47.5,43.5 44,42 40,43.7 37.5,45 35.5,45.2 33.5,44.5 32,46.5 30.5,46.4 29.8,45.2 28.8,44 28,42 26.5,41.2 25.5,40.8 23.5,40.2 24,38 22.8,36.5 21.5,37 20.5,38.5 19.5,40.5 19,42 17,43 15.5,44.5 13.7,45.5 12.3,45.3 12.5,44 14,42.5 16,41.3 18.5,40.2 16.5,39 15.7,38 15.9,40 14,40.8 12,41.8 10.3,43.5 8.8,44.3 7,43.7 4.5,43.4 3,42.4 0.5,40 -0.3,38.5 -2,36.8 -5.3,36 -6.5,37 -8.9,37 -9.5,38.7 -9,40 -8.7,42",
    "5,58.5 5,62 9,63.8 13,66 16,68.8 21,70 26,71 31,70.3 31,69.5 29,66 30,62.5 27,60.3 23,60 21.5,61.3 21,63.5 24.8,65.3 22,65.8 18,63 17.3,60.8 18.7,59.5 16,56.5 14,55.5 12.7,56 11.8,58 10.5,59.5 8,58.1",
    "-5.5,50 1.5,51 1.7,52.8 -0.5,54.5 -2,57.5 -3.5,58.6 -5.5,58.5 -6,56 -3,54.8 -3,53.3 -4.5,52", "-10,51.7 -6,52 -6,55 -8.5,55 -10,53.5", "-24,65.5 -22,66.4 -14.5,66.3 -13.5,64.5 -18,63.4 -22.5,63.8"],
  af: ["-5.8,35.8 -2,35.2 3,36.8 10,37.2 11,35 10.2,33.5 11.5,33 15.5,32.3 20,31 23,32.6 28,31.2 32.3,31.2 32.5,29.9 33,28 35,24 37.2,21 39,16 41,14.5 43.2,12.4 44.5,10.5 51.2,11.8 51,10.4 48.5,6 46,2 41.5,-1.5 40,-4 39,-8 40.5,-11 40.5,-15 37,-18 35,-20 35.5,-24 32.8,-26 32.5,-28.8 30,-31.5 27.5,-33.5 24,-34.2 20,-34.8 18.4,-34 17.8,-31 15.2,-27 14.3,-22.8 11.8,-17.5 13.5,-12 12.5,-7 9.3,-1 9,1 9.5,4 6,4.3 3,6.4 -1.5,5.1 -4,5.2 -7.5,4.4 -11,6.8 -13.3,9 -15.5,11.5 -17.5,14.7 -16.5,19 -16,21.5 -14.5,26 -11,28.7 -9.8,31 -9.3,32.5 -6.8,34",
    "49.3,-12 50.5,-15.5 49.5,-18 47.5,-24.5 44.3,-25 43.3,-22 44.5,-17 47.5,-14.5"],
  as: ["60,69 69,73 80,73 87,75 100,77.5 113,74 128,72.5 140,72.5 150,71 160,69.5 170,70 180,68.5 180,65 174,61.5 166,60 163,58 162,56 156.5,51 155.5,56 158,58.5 155,59.5 150,59.3 143,59.3 137,54 141,52.5 140,48 135,43.5 131,42.5 129.5,41 128,39 129.5,36 126.5,34.5 126.5,37.5 125,39.5 121.5,39 122,40.5 118,39 119,37 122.5,37 120,35 121.5,32 122,30 120.5,26.5 117,23.5 113,22 110.5,21 108,21.5 106,19.5 109,15 109,11.5 106.5,9.5 104.8,10.2 103,10.5 100.5,13.5 99.5,10 100,8 101,6.5 103,4 104,1.5 101,2.8 98.5,8 98,14 97.5,16.5 94.5,16 94,19 92,21.5 91,22.5 88.5,22 86.5,20 84,18 80.2,15 80,10 77.5,8.2 76,10 74,15 72.7,20 70,21 68.5,23.5 66.5,25.3 61.5,25.2 57,25.7 56.2,27 52,27.7 50,30 48.5,29.8 48,28.5 50.2,26.5 51.5,24.5 54.5,24.2 56.4,26 56.6,24.5 59.8,22.5 58.5,20.5 55.5,17.5 52,16 49,14 45,12.8 43.3,12.8 42.8,16 40,20.5 38,24 35,28.2 34.8,29.5 34,31.2 34.9,32 35.8,34.5 36,36.3 33,36.2 30.5,36.5 27.5,36.8 26.4,38.5 26.8,40 29,41 31,41.2 35.5,42 38,41 41.5,41.3 44,42 47.5,43.5 49,46.5 52,48 55,50.5 60,51",
    "130.5,31.2 132,33.8 135,34 136.5,34.5 140,35 141,38 141.5,41 140,40 139.8,38 137,37 135.5,35.7 132.5,35.5 131,34.5", "140,42 141.5,45.4 145.4,43.3 143,42 141,41.7",
    "120,18.5 122.2,18.3 122,14.5 124.3,12.8 126.5,9.5 126,6.5 122.1,6.9 122.2,8.5 123.5,10 121,12.5 120,14.5", "79.8,9.5 81.8,7.5 81.2,6 80,6.2",
    "95.3,5.6 98.5,3.5 104,-1 106,-3 105.5,-5.8 102,-4 98.5,0 95.5,3", "105.2,-6.8 108.5,-6.5 111,-6.5 114.5,-7.8 114.3,-8.7 110,-8.2 106.2,-7.5",
    "109,1.5 111.5,2 113,3.5 115.8,5.1 117.5,7 119,5.2 118,1 116.5,-1.5 116,-4 114.5,-3.8 111,-3.2 110,-1.5"],
  oc: ["113.5,-22 114,-26 115,-34 118,-35 123,-34 126,-32.3 131.5,-31.5 134,-32.8 136,-35 138,-35.3 139.5,-36.2 140,-38 144,-38.5 147,-38 150,-37.5 151.2,-34 153,-31 153.6,-28 153,-25 150.5,-22.5 148.5,-20 146,-18.5 145.5,-15 143.5,-14 142.5,-10.8 141.5,-13 141.5,-16.5 139.5,-17.5 136.7,-15.8 135.5,-14.8 136.5,-12.2 132.5,-11.5 130,-12.3 129.5,-15 125,-14.2 122.5,-17.2 121,-19.5 117,-20.8",
    "144.7,-40.7 148.3,-40.9 147.9,-43 146.5,-43.6 145.3,-42.5", "172.8,-34.5 175.5,-36.5 178.5,-37.7 177,-39.2 175,-41.5 174.6,-39.5 173.8,-36.9", "172.7,-40.5 174,-41.5 173,-43.5 171,-45 169,-46.6 166.5,-46 168.5,-44 171,-42.5",
    "131,-1 134,-0.8 138,-1.8 141,-2.7 145,-4.5 147.5,-6 150.5,-10.5 147,-10 144,-7.8 141,-9 138,-8.2 137.5,-5.2 134,-3.3 132.5,-2.8"]
};

// Nomes dos territórios: cada território recebe o nome do ponto de referência mais próximo (nome,lon,lat;…)
const ANCHORS = {
  na: "Alasca,-152,64;Yukon,-135,63;Territórios do Noroeste,-115,64;Nunavut,-90,66;Colúmbia Britânica,-125,54;Alberta,-114,54;Saskatchewan,-106,54;Manitoba,-98,54;Ontário,-85,50;Quebec,-72,52;Canadá Atlântico,-63,46;Groenlândia,-42,72;Ilha de Baffin,-75,68;Noroeste dos EUA,-120,45;Califórnia,-120,37;Montanhas Rochosas,-110,42;Grandes Planícies,-98,42;Texas,-99,31;Meio-Oeste,-88,42;Nordeste dos EUA,-75,42;Sudeste dos EUA,-84,33;Flórida,-81.5,28;México Norte,-105,28;México Central,-101,21;México Sul,-93,17;Iucatã,-89,20;Guatemala,-90.5,15;Honduras,-86.5,14.5;Nicarágua,-85,12.8;Costa Rica,-84,10;Panamá,-80,8.5;Cuba,-79.5,21.8;Hispaniola,-71,19",
  sa: "Colômbia,-73,4;Venezuela,-66,7;Guianas,-57,5;Equador,-78,-1.5;Peru,-74,-9;Brasil Norte,-62,-4;Brasil Nordeste,-42,-8;Brasil Centro-Oeste,-55,-14;Brasil Sudeste,-46,-20;Brasil Sul,-51,-27;Bolívia,-64,-17;Paraguai,-58,-23;Uruguai,-56,-33;Chile Norte,-70,-24;Chile Central,-71,-35;Argentina Norte,-65,-27;Pampas,-63,-35;Patagônia,-69,-45;Terra do Fogo,-68,-54",
  eu: "Portugal,-8,39.5;Espanha,-3.5,40;França,2.5,46.5;Reino Unido,-2,53;Irlanda,-8,53;Islândia,-19,64.8;Alemanha,10.5,51;Itália,12.5,42.5;Polônia,19.5,52;Suécia,15,62;Noruega,9,62;Finlândia,26,63.5;Ucrânia,31,49;Balcãs,20,44;Grécia,22,39;Bielorrússia,28,53.5;Rússia Europeia,42,57;Rússia do Norte,48,65;Países Bálticos,24,57;Romênia,25,45.5;Cáucaso do Norte,45,44",
  af: "Marrocos,-6,32;Argélia,3,28;Tunísia,9.5,34;Líbia,17,27;Egito,30,26.5;Mauritânia,-10,20;Mali,-3,17;Níger,9,17;Chade,18,15;Sudão,30,15;Etiópia,40,9;Somália,46,5;Senegal,-14.5,14;Costa do Marfim,-5.5,7.5;Nigéria,8,9;Camarões,12.5,5;Congo,23,-2;Quênia,37.5,0;Tanzânia,34.5,-6;Angola,17.5,-12;Zâmbia,27,-14;Moçambique,35,-17;Namíbia,17,-22;Botsuana,24,-22;África do Sul,25,-30;Madagascar,46.5,-19.5",
  as: "Turquia,33,39;Arábia Saudita,44,24;Iraque,43.5,33;Irã,54,32;Cáucaso,44.5,41;Cazaquistão,67,48;Uzbequistão,62,41;Afeganistão,66,34;Paquistão,69,29;Índia Norte,78,27;Índia Sul,78,15;Bengala,88,24;Sri Lanka,80.8,7.5;Tibete,88,32;China Oeste,85,41;China Norte,112,38;China Sul,110,27;Manchúria,125,45;Mongólia,103,46.5;Sibéria Ocidental,75,62;Sibéria Central,98,63;Taimir,100,73;Iacútia,128,64;Sibéria Oriental,150,62;Kamchatka,160,56;Extremo Oriente Russo,135,50;Coreia,127.5,37;Japão,138,36.5;Hokkaido,142.5,43.3;Mianmar,96,21;Tailândia,101,15;Vietnã,106,16;Malásia,102,4;Sumatra,101,-0.5;Java,110,-7.3;Bornéu,114,0.5;Filipinas,122.5,12",
  oc: "Austrália Ocidental,122,-26;Austrália Central,133,-25;Austrália do Norte,133,-15;Queensland,144,-22;Nova Gales do Sul,147,-32;Victoria,144,-37;Tasmânia,146.5,-42;Austrália Meridional,135,-32;Nova Guiné,142,-5;Nova Zelândia Norte,175.5,-38.5;Nova Zelândia Sul,170.5,-44"
};

// Projeção Equal Earth (Šavrič et al., 2018): preserva áreas, então países grandes parecem grandes
const EE = [1.340264, -0.081106, 0.000893, 0.003796], RAD = Math.PI / 180, SCALE = 200; // mapa-múndi com ~1083 unidades de largura
function project(lon, lat) {
  const th = Math.asin(Math.sqrt(3) / 2 * Math.sin(lat * RAD)), t2 = th * th, t6 = t2 * t2 * t2;
  const x = 2 * Math.sqrt(3) * lon * RAD * Math.cos(th) / (3 * (EE[0] + 3 * EE[1] * t2 + t6 * (7 * EE[2] + 9 * EE[3] * t2)));
  const y = th * (EE[0] + EE[1] * t2 + t6 * (EE[2] + EE[3] * t2));
  return [x * SCALE, -y * SCALE];
}
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* Gera o mapa do jogo: amostra o território em grade, divide cada massa de terra em regiões do mesmo tamanho
   (k-means; mais área real = mais territórios), liga regiões vizinhas e cria rotas marítimas para ilhas. */
function generateMap({ continents, n, seed }) {
  const rnd = mulberry(seed), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const polys = [];
  continents.forEach(c => OUTLINES[c].forEach(s => {
    const p = s.trim().split(/\s+/).map(q => project(...q.split(",").map(Number)));
    polys.push({ c, p, x0: Math.min(...p.map(a => a[0])), x1: Math.max(...p.map(a => a[0])), y0: Math.min(...p.map(a => a[1])), y1: Math.max(...p.map(a => a[1])) });
  }));
  const area = p => Math.abs(p.reduce((a, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return a + x * v - u * y; }, 0)) / 2;
  const inside = (pt, q) => {
    if (pt[0] < q.x0 || pt[0] > q.x1 || pt[1] < q.y0 || pt[1] > q.y1) return false;
    let r = false, p = q.p;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++)
      if ((p[i][1] > pt[1]) !== (p[j][1] > pt[1]) && pt[0] < (p[j][0] - p[i][0]) * (pt[1] - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r;
    return r;
  };
  const minx = Math.min(...polys.map(q => q.x0)), maxx = Math.max(...polys.map(q => q.x1)), miny = Math.min(...polys.map(q => q.y0)), maxy = Math.max(...polys.map(q => q.y1));
  const g = Math.max(2.5, Math.sqrt(polys.reduce((a, q) => a + area(q.p), 0) / (n * 28)));
  const cell = new Map();
  for (let j = 0, H = Math.ceil((maxy - miny) / g) + 1; j < H; j++) for (let i = 0, W = Math.ceil((maxx - minx) / g) + 1; i < W; i++) {
    const pt = [minx + i * g, miny + j * g], q = polys.find(q => inside(pt, q));
    if (q) cell.set(i + "," + j, { x: pt[0], y: pt[1], i, j, c: q.c, comp: -1, k: 0, t: -1 });
  }
  // massas de terra conectadas (ilhas viram componentes próprios)
  const comps = [];
  for (const c0 of cell.values()) if (c0.comp < 0) {
    const stack = [c0], list = []; c0.comp = comps.length;
    while (stack.length) {
      const u = stack.pop(); list.push(u);
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const v = cell.get((u.i + di) + "," + (u.j + dj)); if (v && v.comp < 0 && v.c === u.c) { v.comp = comps.length; stack.push(v); } }
    }
    comps.push(list);
  }
  const tot = {}; comps.forEach(l => { tot[l[0].c] = (tot[l[0].c] || 0) + l.length; });
  const keep = comps.filter(l => l.length >= Math.max(4, .02 * tot[l[0].c])).sort((a, b) => b.length - a.length).slice(0, n); // ilhotas minúsculas só enfeitam
  const S = keep.reduce((a, l) => a + l.length, 0), quota = keep.map(l => n * l.length / S), k = quota.map(q => Math.max(1, Math.floor(q)));
  let sum = k.reduce((a, b) => a + b, 0);
  while (sum < n) { let b = 0; quota.forEach((q, i) => { if (q - k[i] > quota[b] - k[b]) b = i; }); k[b]++; sum++; }
  while (sum > n) { let b = -1; k.forEach((v, i) => { if (v > 1 && (b < 0 || quota[i] - v < quota[b] - k[b])) b = i; }); if (b < 0) break; k[b]--; sum--; }
  const terr = [];
  keep.forEach((list, ci) => {
    const kk = Math.min(k[ci], list.length), seeds = [list[Math.floor(rnd() * list.length)]];
    while (seeds.length < kk) { // sementes bem espalhadas
      let best = list[0], bd = -1;
      for (let s = 0; s < 40; s++) { const p = list[Math.floor(rnd() * list.length)], d = Math.min(...seeds.map(q => dist([p.x, p.y], [q.x, q.y]))); if (d > bd) { bd = d; best = p; } }
      seeds.push(best);
    }
    let cent = seeds.map(s => [s.x, s.y]);
    for (let it = 0; it < 8; it++) {
      const acc = cent.map(() => [0, 0, 0]);
      list.forEach(p => { let b = 0, bd = 1e18; cent.forEach((c, i) => { const d = (p.x - c[0]) ** 2 + (p.y - c[1]) ** 2; if (d < bd) { bd = d; b = i; } }); p.k = b; acc[b][0] += p.x; acc[b][1] += p.y; acc[b][2]++; });
      cent = cent.map((c, i) => acc[i][2] ? [acc[i][0] / acc[i][2], acc[i][1] / acc[i][2]] : c);
    }
    cent.forEach((c, i) => {
      const cells = list.filter(p => p.k === i); if (!cells.length) return;
      const m = cells.reduce((a, p) => dist([p.x, p.y], c) < dist([a.x, a.y], c) ? p : a); // centro "preso" à terra
      terr.push({ x: m.x, y: m.y, c: list[0].c }); cells.forEach(p => { p.t = terr.length - 1; });
    });
  });
  // fronteiras terrestres (células vizinhas de territórios diferentes) e rotas marítimas
  const key = (a, b) => a < b ? a + "-" + b : b + "-" + a, edges = new Map(), T = terr.length, par = [...Array(T).keys()];
  const find = a => par[a] === a ? a : (par[a] = find(par[a]));
  for (const p of cell.values()) if (p.t >= 0) for (const [di, dj] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
    const q = cell.get((p.i + di) + "," + (p.j + dj));
    if (q && q.t >= 0 && q.t !== p.t) { edges.set(key(p.t, q.t), 0); par[find(p.t)] = find(q.t); }
  }
  const link = (a, b) => { if (!edges.has(key(a, b))) edges.set(key(a, b), 1); par[find(a)] = find(b); };
  for (;;) { // liga ilhas e continentes separados pelo caminho mais curto até tudo ficar conectado
    let best = null, bd = 1e18;
    for (let a = 0; a < T; a++) for (let b = a + 1; b < T; b++) if (find(a) !== find(b)) { const d = dist([terr[a].x, terr[a].y], [terr[b].x, terr[b].y]); if (d < bd) { bd = d; best = [a, b]; } }
    if (!best) break; link(...best);
  }
  const cs = [...new Set(terr.map(t => t.c))];
  cs.forEach((ca, x) => cs.slice(x + 1).forEach(cb => { // rotas extras entre continentes próximos (ex.: Europa–África)
    let best = null, bd = 1e18;
    terr.forEach((u, a) => terr.forEach((v, b) => { if (u.c === ca && v.c === cb) { const d = dist([u.x, u.y], [v.x, v.y]); if (d < bd) { bd = d; best = [a, b]; } } }));
    if (best && bd < 170) link(...best);
  }));
  // nomes
  const anchors = {}; continents.forEach(c => { anchors[c] = ANCHORS[c].split(";").map(s => { const [nm, lo, la] = s.split(","); return { nm, p: project(+lo, +la) }; }); });
  const pairs = []; terr.forEach((t, i) => anchors[t.c].forEach((a, j) => pairs.push([dist([t.x, t.y], a.p), i, j])));
  pairs.sort((a, b) => a[0] - b[0]);
  const name = [], used = new Set();
  pairs.forEach(([, i, j]) => { const u = terr[i].c + j; if (name[i] === undefined && !used.has(u)) { name[i] = anchors[terr[i].c][j].nm; used.add(u); } });
  terr.forEach((t, i) => {
    if (name[i] !== undefined) return;
    const a = anchors[t.c].reduce((b, q) => dist([t.x, t.y], q.p) < dist([t.x, t.y], b.p) ? q : b), dx = t.x - a.p[0], dy = t.y - a.p[1];
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "Leste" : "Oeste") : (dy > 0 ? "Sul" : "Norte");
    let nm = a.nm + " " + dir, z = 2; while (name.includes(nm)) nm = a.nm + " " + dir + " " + z++;
    name[i] = nm;
  });
  const nn = terr.map((u, i) => Math.min(...terr.filter((_, j) => j !== i).map(v => dist([u.x, u.y], [v.x, v.y]))));
  const r = T > 1 ? Math.min(24, Math.max(8, nn.reduce((a, b) => a + b, 0) / T * .34)) : 20;
  const pad = 25, t = {};
  terr.forEach((u, i) => { t["t" + i] = [name[i], u.c, +u.x.toFixed(1), +u.y.toFixed(1)]; });
  return {
    t, r: +r.toFixed(1),
    e: [...edges].map(([k, sea]) => { const [a, b] = k.split("-"); return ["t" + a, "t" + b, sea]; }),
    land: polys.map(q => "M" + q.p.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") + "Z").join(""),
    vb: [minx - pad, miny - pad, maxx - minx + 2 * pad, maxy - miny + 2 * pad].map(v => +v.toFixed(1))
  };
}

// o mapa em uso (gerado no início da partida; vai junto no salvamento e para os alunos)
let MAP = null, TERRITORIES = {}, NEIGHBORS = {}, EDGES = [], IDS = [];
function setMap(m) {
  MAP = m; TERRITORIES = m.t; IDS = Object.keys(m.t); EDGES = m.e; NEIGHBORS = {};
  IDS.forEach(id => { NEIGHBORS[id] = new Set(); });
  EDGES.forEach(([a, b]) => { NEIGHBORS[a].add(b); NEIGHBORS[b].add(a); });
  buildMap();
}

/* ===== CONFIGURAÇÃO ===== */
const MAX_PLAYERS = 8, MAX_NAME = 10;
const COLOR_NAMES = ["Coral", "Céu", "Menta", "Mel", "Lilás", "Pêssego", "Turquesa", "Areia"]; // cores em style.css (--p0..--p7)
const KEY_AUTO = "war-americas:auto:v1", KEY_SLOT = "war-americas:slot:v1";
const PHASES = ["distribute", "attack", "redistribute"];
const RESOURCES = [["Ouro", "🪙"], ["Petróleo", "🛢️"], ["Água", "💧"], ["Café", "☕"], ["Madeira", "🌲"], ["Lítio", "🔋"], ["Cobre", "🔶"], ["Soja", "🌱"]];
const SPY_CHANCE = 0.2, DEFAULT_LIMIT = 15, LIMITS = [10, 15, 20, 30, 0]; // 0 = sem limite de rodadas
// net.role: "local" (um aparelho), "host" (professor, não joga) ou "client" (aluno)
const DEFAULT_CFG = { continents: Object.keys(CONT), n: 42 };
const net = { role: "local", peer: null, clients: [], started: false, code: "", conn: null, got: false };
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ===== ESTADO ===== */
/* state = { players:[{name,color}], owner, armies, selected,
             turn, round, phase, pool, placed, inbound, winner, log } */
let state = null;
let showMission = false; // missão visível? (oculta por padrão a cada turno no modo local)
let playing = false, lastCfg = { continents: Object.keys(CONT), n: 42 };
let busy = false, prevArmies = {}; // busy: bloqueia cliques enquanto os dados rolam
const colorOf = p => state.players[p].color;
const count = p => IDS.filter(id => state.owner[id] === p).length;
const alive = p => count(p) > 0;
const poolFor = p => Math.max(1, Math.floor(count(p) / 2)); // metade dos territórios, arredondada para baixo (mínimo 1)
const movable = id => state.armies[id] - 1 - (state.inbound[id] || 0); // exército que acabou de chegar não se move de novo
const roll = () => 1 + Math.floor(Math.random() * 6);

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function startTurn(turn, round) {
  showMission = false;
  Object.assign(state, { turn, round, phase: "distribute", pool: poolFor(turn), placed: {}, inbound: {}, selected: null });
}

function assignResources() {
  const res = {};
  shuffle([...IDS]).forEach((id, i) => { res[id] = i % RESOURCES.length; });
  return res;
}

// Cada jogador recebe 1 missão de DEFESA (manter um recurso que já controla) e 1 de ATAQUE (conquistar outro recurso)
function makeMission(p) {
  const cnt = r => IDS.filter(id => state.owner[id] === p && state.res[id] === r).length;
  const total = r => IDS.filter(id => state.res[id] === r).length;
  const types = RESOURCES.map((_, i) => i), best = Math.max(...types.map(cnt));
  const dr = shuffle(types.filter(r => cnt(r) === best))[0];
  const pool = types.filter(r => r !== dr && cnt(r) < Math.min(3, total(r)));
  const ar = shuffle(pool.length ? pool : types.filter(r => r !== dr))[0];
  return { atk: { res: ar, n: Math.min(3, total(ar)) }, def: { res: dr, n: Math.max(1, Math.min(2, best)) } };
}
const have = (p, r) => IDS.filter(id => state.owner[id] === p && state.res[id] === r).length;
function progress(p) {
  const m = state.missions[p], a = Math.min(1, have(p, m.atk.res) / m.atk.n), d = Math.min(1, have(p, m.def.res) / m.def.n);
  return { a, d, score: (a + d) / 2, done: a >= 1 && d >= 1 };
}

function newGame(players, limit = DEFAULT_LIMIT, cfg = DEFAULT_CFG, quiet = false) {
  const n = Math.min(60, Math.max(cfg.n, players.length * 3)); // ao menos 3 territórios por jogador
  setMap(generateMap({ continents: cfg.continents, n, seed: Math.floor(Math.random() * 2 ** 31) }));
  const owner = {}, armies = {};
  shuffle([...IDS]).forEach((id, i) => { owner[id] = i % players.length; armies[id] = 1 + Math.floor(Math.random() * 3); });
  state = { players, owner, armies, winner: null, reason: "", log: [], limit, spies: players.map(() => 0), hints: players.map(() => []), mapId: Math.random().toString(36).slice(2) };
  state.res = assignResources();
  state.missions = players.map((_, i) => makeMission(i));
  playing = !quiet;
  startTurn(0, 1);
  prevArmies = {}; render(); announceTurn();
}

function finishByLimit() {
  const rank = state.players.map((_, i) => i).filter(alive).sort((a, b) =>
    progress(b).score - progress(a).score || count(b) - count(a));
  state.winner = rank[0]; state.phase = "end"; state.selected = null;
  state.reason = `Fim das ${state.limit} rodadas: ficou mais perto de cumprir as missões`;
}

function useSpy(p) {
  if (!state.spies[p] || state.winner != null || busy) return;
  const m = state.missions[p], hs = state.hints[p];
  const cand = IDS.filter(id => state.res[id] === m.atk.res && state.owner[id] !== p);
  if (!cand.length) return;
  const h = hs.find(x => x.lvl === 1 && cand.includes(x.id)); // 1º uso: continente; 2º uso: o território exato
  if (h) h.lvl = 2; else hs.push({ id: cand.find(id => !hs.some(x => x.id === id)) || cand[0], lvl: 1 });
  state.spies[p]--; log(`${esc(state.players[p].name)} usou um espião`); render();
}

function skipTurn() { // professor: encerra a vez de quem travou
  if (state.winner != null || busy) return;
  state.phase = "redistribute"; nextPhase();
}

function log(msg) { state.log.push(msg); state.log = state.log.slice(-8); }

/* ===== MECÂNICA DE TURNO ===== */
function nextPhase() {
  if (state.winner != null || busy) return;
  if (state.phase === "distribute") {
    if (state.pool > 0) return;
    state.phase = state.round === 1 ? "redistribute" : "attack"; // 1ª rodada: sem disputa
    state.inbound = {};
  } else if (state.phase === "attack") {
    state.phase = "redistribute"; state.inbound = {};
  } else {
    const n = state.players.length;
    for (let i = 1; i <= n; i++) {
      const t = (state.turn + i) % n;
      if (!alive(t)) continue;
      const nr = t <= state.turn ? state.round + 1 : state.round;
      if (state.limit && nr > state.limit) { finishByLimit(); break; }
      startTurn(t, nr); announceTurn(); break;
    }
  }
  state.selected = null;
  render();
}

function undoPlacement() {
  if (busy) return;
  for (const id in state.placed) { state.armies[id] -= state.placed[id]; state.pool += state.placed[id]; }
  state.placed = {}; render();
}

/* ===== DADOS ANIMADOS ===== */
const PIPS = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
function dieEl(v, cls = "") {
  const d = document.createElement("div"); d.className = "die " + cls;
  for (let i = 0; i < 9; i++) { const p = document.createElement("span"); if (PIPS[v].includes(i)) p.className = "pip"; d.appendChild(p); }
  return d;
}
function fillDice(box, vals, cls = []) { box.innerHTML = ""; vals.forEach((v, i) => box.appendChild(dieEl(v, cls[i] || ""))); }

let diceTick = null, diceHide = null;
function showDice(me, foe, ra, rd, lossA, lossD) {
  const box = $("#dice"), A = $("#diceA"), D = $("#diceD"), R = $("#diceR");
  clearInterval(diceTick); clearTimeout(diceHide);
  $("#diceAN").textContent = me.name; $("#diceDN").textContent = foe.name;
  A.className = "row owner-" + me.color; D.className = "row owner-" + foe.color;
  box.hidden = false; box.classList.add("rolling"); R.innerHTML = "";
  const rnd = n => Array.from({ length: n }, roll);
  const spin = () => { fillDice(A, rnd(ra.length)); fillDice(D, rnd(rd.length)); };
  spin(); diceTick = setInterval(spin, 90);
  setTimeout(() => {
    clearInterval(diceTick); box.classList.remove("rolling");
    const ca = ra.map((v, i) => i < rd.length ? (v > rd[i] ? "win" : "lose") : "skip");
    const cd = rd.map((v, i) => i < ra.length ? (ra[i] > v ? "lose" : "win") : "skip");
    fillDice(A, ra, ca); fillDice(D, rd, cd);
    R.innerHTML = `<span class="loss">Ataque −${lossA}</span><span class="loss">Defesa −${lossD}</span>`;
  }, 900);
  diceHide = setTimeout(() => { box.hidden = true; }, 3400);
}

function doAttack(from, to) {
  const st = state, me = st.players[st.turn], foe = st.owner[to];
  const da = Math.min(3, st.armies[from] - 1), dd = Math.min(3, st.armies[to]);
  const ra = Array.from({ length: da }, roll).sort((a, b) => b - a);
  const rd = Array.from({ length: dd }, roll).sort((a, b) => b - a);
  let lossA = 0, lossD = 0;
  for (let i = 0; i < Math.min(da, dd); i++) ra[i] > rd[i] ? lossD++ : lossA++; // empate favorece a defesa
  busy = true;
  showDice(me, st.players[foe], ra, rd, lossA, lossD);
  netSend({ t: "dice", me: st.turn, foe, ra, rd, lossA, lossD });
  setTimeout(() => { // o resultado é aplicado quando os dados param
    busy = false;
    if (state !== st) return; // partida trocada durante a animação
    st.armies[from] -= lossA; st.armies[to] -= lossD;
    let msg = `${esc(me.name)} atacou ${TERRITORIES[to][0]} (−${lossA} / −${lossD})`;
    if (st.armies[to] === 0) {
      const mv = Math.max(1, da - lossA); // os atacantes sobreviventes ocupam o território
      st.owner[to] = st.turn; st.armies[from] -= mv; st.armies[to] = mv;
      msg = `${esc(me.name)} conquistou ${TERRITORIES[to][0]}!`;
      if (!alive(foe)) msg += ` ${esc(st.players[foe].name)} foi eliminado.`;
      $("#diceR").insertAdjacentHTML("beforeend", '<span class="conq">Conquistado!</span>');
      const vivos = st.players.map((_, i) => i).filter(alive);
      if (vivos.length === 1) { st.winner = vivos[0]; st.phase = "end"; }
      st.selected = to;
    }
    if (st.winner == null) {
      const ordem = [st.turn, ...st.players.map((_, i) => i).filter(i => i !== st.turn)];
      const w = ordem.find(i => alive(i) && progress(i).done);
      if (w != null) { st.winner = w; st.phase = "end"; st.reason = "Cumpriu as duas missões"; }
    } else if (!st.reason) st.reason = "Conquistou todas as Américas";
    if (Math.random() < SPY_CHANCE) { st.spies[st.turn]++; msg += " 🕵️ Ganhou um espião!"; }
    log(msg); render();
  }, 950);
}

function announceTurn() {
  const p = state.players[state.turn], b = $("#banner");
  b.innerHTML = `<span class="dot owner-${p.color}"></span>Vez de ${esc(p.name)} · Rodada ${state.round}`;
  b.classList.remove("show"); void b.offsetWidth; b.classList.add("show");
}

function targets(sel) {
  const t = new Set();
  if (sel == null || state.winner != null || state.owner[sel] !== state.turn) return t;
  for (const v of NEIGHBORS[sel]) {
    if (state.phase === "attack" && state.armies[sel] >= 2 && state.owner[v] !== state.turn) t.add(v);
    if (state.phase === "redistribute" && movable(sel) > 0 && state.owner[v] === state.turn) t.add(v);
  }
  return t;
}

function doAct(a, id) {
  if (a === "click") onTerritory(id);
  else if (a === "next") nextPhase();
  else if (a === "undo") undoPlacement();
  else if (a === "spy") useSpy(state.turn);
  else if (a === "skip") skipTurn();
}
function act(a, id) { if (net.role === "client") net.conn && net.conn.send({ t: "act", a, id }); else doAct(a, id); }
function clickTerritory(id) {
  if (net.role === "host") return; // o professor só acompanha
  if (net.role === "client" && state.turn !== state.me) { state.selected = state.selected === id ? null : id; return render(); } // só consulta
  act("click", id);
}

function onTerritory(id) {
  if (busy) return;
  const sel = state.selected;
  if (state.winner == null) {
    if (state.phase === "distribute" && state.owner[id] === state.turn && state.pool > 0) {
      state.armies[id]++; state.pool--; state.placed[id] = (state.placed[id] || 0) + 1; state.selected = id; return render();
    }
    if (sel != null && targets(sel).has(id)) {
      if (state.phase === "attack") return doAttack(sel, id);
      state.armies[sel]--; state.armies[id]++; state.inbound[id] = (state.inbound[id] || 0) + 1; return render();
    }
  }
  state.selected = sel === id ? null : id; render();
}

/* ===== SALVAR / CARREGAR ===== */
function serialize() {
  const { players, owner, armies, turn, round, phase, pool, placed, inbound, winner, log, res, missions, spies, hints, limit, reason, mapId } = state;
  return JSON.stringify({ version: 4, savedAt: Date.now(), map: MAP, mapId, players, owner, armies, turn, round, phase, pool, placed, inbound, winner, log, res, missions, spies, hints, limit, reason });
}

function validMap(m) { // arquivos importados passam por validação (nomes, números e caminho do desenho)
  try {
    const ids = Object.keys(m.t || {}), okName = /^[\p{L}\p{N} .'()-]{1,40}$/u;
    if (ids.length < 4 || ids.length > 60) return false;
    if (!ids.every(id => /^t\d{1,2}$/.test(id) && Array.isArray(m.t[id]) && okName.test(m.t[id][0]) && CONT[m.t[id][1]] && Number.isFinite(m.t[id][2]) && Number.isFinite(m.t[id][3]))) return false;
    if (!Array.isArray(m.e) || m.e.length > 400 || !m.e.every(e => m.t[e[0]] && m.t[e[1]])) return false;
    if (typeof m.land !== "string" || m.land.length > 200000 || !/^[0-9MLZ., -]+$/.test(m.land)) return false;
    return Array.isArray(m.vb) && m.vb.length === 4 && m.vb.every(Number.isFinite) && Number.isFinite(m.r) && m.r > 0;
  } catch { return false; }
}

function parseSave(text) {
  try {
    const d = JSON.parse(text);
    if (d.version !== 4 || !validMap(d.map) || !Array.isArray(d.players) || d.players.length < 2 || d.players.length > MAX_PLAYERS) return null;
    const n = d.players.length, ids = Object.keys(d.map.t), cores = new Set();
    for (const p of d.players) {
      if (typeof p.name !== "string" || !Number.isInteger(p.color) || p.color < 0 || p.color >= MAX_PLAYERS || cores.has(p.color)) return null;
      cores.add(p.color);
    }
    const okR = x => x && Number.isInteger(x.res) && x.res >= 0 && x.res < RESOURCES.length && Number.isInteger(x.n) && x.n >= 1 && x.n <= 10;
    for (const id of ids) {
      if (!Number.isInteger(d.owner?.[id]) || d.owner[id] < 0 || d.owner[id] >= n) return null;
      if (!Number.isInteger(d.armies?.[id]) || d.armies[id] < 1) return null;
      if (!Number.isInteger(d.res?.[id]) || d.res[id] < 0 || d.res[id] >= RESOURCES.length) return null;
    }
    if (!Array.isArray(d.missions) || d.missions.length !== n || !d.missions.every(m => m && okR(m.atk) && okR(m.def))) return null;
    if (!Array.isArray(d.spies) || d.spies.length !== n || !d.spies.every(x => Number.isInteger(x) && x >= 0)) return null;
    if (!Array.isArray(d.hints) || d.hints.length !== n || !d.hints.every(a => Array.isArray(a) && a.every(h => d.map.t[h.id] && [1, 2].includes(h.lvl)))) return null;
    if (!Number.isInteger(d.limit) || d.limit < 0 || d.limit > 99) return null;
    if (!Number.isInteger(d.turn) || d.turn < 0 || d.turn >= n || !Number.isInteger(d.round) || d.round < 1) return null;
    if (![...PHASES, "end"].includes(d.phase) || !Number.isInteger(d.pool) || d.pool < 0) return null;
    d.players = d.players.map(p => ({ name: p.name.slice(0, MAX_NAME), color: p.color }));
    d.placed = d.placed && typeof d.placed === "object" ? d.placed : {};
    d.inbound = d.inbound && typeof d.inbound === "object" ? d.inbound : {};
    d.log = Array.isArray(d.log) ? d.log.filter(x => typeof x === "string").slice(-8) : [];
    return d;
  } catch { return null; }
}

function restore(d) {
  setMap(d.map);
  state = { players: d.players, owner: d.owner, armies: d.armies, turn: d.turn, round: d.round, phase: d.phase, pool: d.pool,
    placed: d.placed, inbound: d.inbound, winner: d.winner ?? null, log: d.log, selected: null, res: d.res, missions: d.missions,
    spies: d.spies, hints: d.hints, limit: d.limit, reason: d.reason || "", mapId: d.mapId || Math.random().toString(36).slice(2) };
  showMission = false; playing = true; if (net.role === "host") net.started = true;
  prevArmies = {}; render();
}

function status(msg) {
  const s = $("#status"); s.textContent = msg;
  clearTimeout(status.t); status.t = setTimeout(() => s.textContent = "", 4000);
}
function readStore(key) { try { return localStorage.getItem(key); } catch { return null; } }
function writeStore(key, val) { try { localStorage.setItem(key, val); return true; } catch { return false; } }

function saveSlot() {
  status(writeStore(KEY_SLOT, serialize()) ? "Jogo salvo neste navegador." : "Não foi possível salvar (armazenamento bloqueado). Use Exportar.");
}
function loadSlot() {
  const d = parseSave(readStore(KEY_SLOT) || "");
  if (!d) return status("Nenhum jogo salvo encontrado neste navegador.");
  restore(d); status("Jogo carregado (salvo em " + new Date(d.savedAt).toLocaleString("pt-BR") + ").");
}
function exportFile() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([serialize()], { type: "application/json" }));
  a.download = "war-americas-" + new Date().toISOString().slice(0, 10) + ".json";
  a.click(); URL.revokeObjectURL(a.href);
}
function importFile(file) {
  if (!file) return;
  file.text().then(t => {
    const d = parseSave(t);
    if (!d) return status("Arquivo inválido.");
    restore(d); status("Jogo importado.");
  });
}

/* ===== TELA DE NOVO JOGO (continentes, territórios, nomes e cores) ===== */
function renderMapCfg(chips, sel, cfg) {
  chips.innerHTML = Object.entries(CONT).map(([k, v]) => `<label class="pick"><input type="checkbox" value="${k}" ${cfg.continents.includes(k) ? "checked" : ""}><span>${v}</span></label>`).join("");
  sel.innerHTML = ""; for (let n = 12; n <= 60; n += 6) sel.add(new Option(n + " territórios", n));
  sel.value = cfg.n;
}
const readCfg = (chips, sel) => ({ continents: [...chips.querySelectorAll("input:checked")].map(i => i.value), n: +sel.value || 36 });

let draft = [];
const freeColor = () => [...Array(MAX_PLAYERS).keys()].find(c => !draft.some(p => p.color === c));

function resizeDraft(n) {
  while (draft.length > n) draft.pop();
  while (draft.length < n) draft.push({ name: "Jogador " + (draft.length + 1), color: freeColor() });
}

function openSetup() {
  const n = state ? state.players.length : 4;
  draft = state ? state.players.map(p => ({ ...p })) : [];
  $("#numPlayers").value = n; $("#limit").value = state ? state.limit : DEFAULT_LIMIT;
  renderMapCfg($("#contChips"), $("#terrCount"), lastCfg); $("#startGame").disabled = false;
  resizeDraft(n); renderSetup(); $("#setup").showModal();
}

function renderSetup() {
  const box = $("#setupRows"); box.innerHTML = "";
  draft.forEach((p, i) => {
    const row = document.createElement("div"); row.className = "setup-row";
    const input = document.createElement("input");
    input.maxLength = MAX_NAME; input.value = p.name; input.placeholder = "Jogador " + (i + 1);
    input.setAttribute("aria-label", "Nome do jogador " + (i + 1));
    input.oninput = () => p.name = input.value;
    const sw = document.createElement("div"); sw.className = "swatches";
    for (let c = 0; c < MAX_PLAYERS; c++) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "swatch owner-" + c + (p.color === c ? " on" : "");
      b.title = COLOR_NAMES[c]; b.setAttribute("aria-label", COLOR_NAMES[c]); b.setAttribute("aria-pressed", p.color === c);
      b.onclick = () => {
        const other = draft.find(q => q !== p && q.color === c);
        if (other) other.color = p.color;
        p.color = c; renderSetup();
      };
      sw.appendChild(b);
    }
    row.append(input, sw); box.appendChild(row);
  });
}

function startFromSetup() {
  const players = draft.map((p, i) => ({ name: p.name.trim().slice(0, MAX_NAME) || "Jogador " + (i + 1), color: p.color }));
  lastCfg = readCfg($("#contChips"), $("#terrCount"));
  $("#setup").close(); newGame(players, +$("#limit").value, lastCfg); status("Novo jogo iniciado: " + IDS.length + " territórios.");
}

/* ===== RENDERIZAÇÃO ===== */
const svg = $("#map"), NS = "http://www.w3.org/2000/svg";
const el = (name, attrs = {}) => {
  const n = document.createElementNS(NS, name);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  return n;
};

function buildMap() {
  svg.innerHTML = ""; svg.setAttribute("viewBox", MAP.vb.join(" "));
  const r = MAP.r; svg.style.setProperty("--k", r / 22);
  svg.appendChild(el("path", { class: "land", d: MAP.land }));
  const lines = el("g", { class: "edges" });
  EDGES.forEach(([a, b, sea]) => {
    const [, , x1, y1] = TERRITORIES[a], [, , x2, y2] = TERRITORIES[b];
    lines.appendChild(el("line", { x1, y1, x2, y2, "data-a": a, "data-b": b, class: sea ? "sea" : "" }));
  });
  svg.appendChild(lines);
  const layer = el("g", { class: "labels" }); // nomes numa camada acima de todos os pontos
  Object.entries(TERRITORIES).forEach(([id, [nome, , x, y]]) => {
    const g = el("g", { class: "terr", "data-id": id, tabindex: 0, role: "button", "aria-label": nome });
    g.appendChild(el("circle", { cx: x, cy: y, r }));
    const label = el("text", { x, y: y + r * 1.9, class: "label", "data-id": id, "font-size": r * .75 }); label.textContent = nome; layer.appendChild(label);
    g.append(el("text", { x, y: y + r * .35, class: "n", "font-size": r * 1.05 }), el("text", { x: x + r * .95, y: y - r * .7, class: "res", "font-size": r * .8 }));
    const hot = on => { label.classList.toggle("hot", on); if (on) layer.appendChild(label); }; // o nome sob o mouse fica por cima dos outros nomes
    g.addEventListener("mouseenter", () => hot(true)); g.addEventListener("mouseleave", () => hot(false));
    g.addEventListener("focus", () => hot(true)); g.addEventListener("blur", () => hot(false));
    g.addEventListener("click", () => clickTerritory(id));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); clickTerritory(id); } });
    svg.appendChild(g);
  });
  svg.appendChild(layer);
}

function canAct(id) {
  if (state.winner != null || state.owner[id] !== state.turn) return false;
  const nb = [...NEIGHBORS[id]];
  if (state.phase === "distribute") return state.pool > 0;
  if (state.phase === "attack") return state.armies[id] >= 2 && nb.some(v => state.owner[v] !== state.turn);
  if (state.phase === "redistribute") return movable(id) > 0 && nb.some(v => state.owner[v] === state.turn);
  return false;
}

function render() {
  const sel = state.selected, tg = targets(sel), vw = viewer(), spy = new Set();
  if (showMission && vw != null && state.winner == null) (state.hints[vw] || []).forEach(h => { if (h.lvl === 2 && state.owner[h.id] !== vw) spy.add(h.id); });
  document.querySelectorAll(".terr").forEach(g => {
    const id = g.dataset.id, n = g.querySelector(".n");
    g.setAttribute("class", "terr owner-" + colorOf(state.owner[id])
      + (id === sel ? " selected" : "")
      + (sel && NEIGHBORS[sel].has(id) ? " neighbor" : "")
      + (tg.has(id) ? " target" : "")
      + (spy.has(id) ? " spy" : "")
      + (!tg.size && id !== sel && canAct(id) ? " can" : "")
      + (sel && id !== sel && !NEIGHBORS[sel].has(id) ? " dim" : ""));
    n.textContent = state.armies[id];
    g.querySelector(".res").textContent = RESOURCES[state.res[id]][1];
    if (prevArmies[id] !== undefined && prevArmies[id] !== state.armies[id]) {
      n.classList.remove("pop"); void n.getBoundingClientRect(); n.classList.add("pop");
    }
  });
  prevArmies = { ...state.armies };
  document.querySelectorAll(".labels .label").forEach(l => l.classList.toggle("on", !!sel && (l.dataset.id === sel || NEIGHBORS[sel].has(l.dataset.id))));
  document.querySelectorAll(".edges line").forEach(l =>
    l.classList.toggle("active", !!sel && (l.dataset.a === sel || l.dataset.b === sel)));
  renderHud(); renderMission(); renderInfo(); renderPlayers(); renderLog();
  if (net.role !== "client") writeStore(KEY_AUTO, serialize()); // salvamento automático
  if (net.role === "host") broadcast();
}

const viewer = () => net.role === "client" ? state.me : net.role === "host" ? null : state.turn;

function renderHud() {
  const hud = $("#hud"), stage = $("#stage");
  if (state.winner != null) {
    const w = state.players[state.winner];
    stage.className = "stage owner-" + w.color;
    hud.innerHTML = `<div class="who"><span class="dot big"></span><div><small>Fim de jogo</small><strong>${esc(w.name)} venceu!</strong></div></div>
      <p class="goal">${state.reason || ""}. As missões foram reveladas.</p>`;
    return;
  }
  const p = state.players[state.turn], sel = state.selected, ph = state.phase;
  const mine = net.role === "local" || (net.role === "client" && state.turn === state.me);
  stage.className = "stage owner-" + p.color;
  const steps = [["distribute", "Distribuir"], ["attack", "Atacar"], ["redistribute", "Remanejar"]].map(([k, n], i) =>
    `<li class="${ph === k ? "on" : ""}${k === "attack" && state.round === 1 ? " locked" : ""}"><b>${i + 1}</b>${n}</li>`).join("");
  const cta = { distribute: state.round === 1 ? "Remanejar ▶" : "Atacar ▶", attack: "Remanejar ▶", redistribute: "Encerrar turno ✓" }[ph];
  let goal;
  if (!mine) goal = net.role === "host" ? `Acompanhando a vez de <b>${esc(p.name)}</b>` : `Aguarde a vez de <b>${esc(p.name)}</b>`;
  else if (ph === "distribute") goal = state.pool > 0 ? `Coloque <b>${state.pool}</b> exército${state.pool > 1 ? "s" : ""} nos seus territórios` : "Tudo distribuído — avance";
  else if (ph === "attack") goal = sel && state.owner[sel] === state.turn && state.armies[sel] >= 2 ? "Toque num inimigo em vermelho" : "Toque num território seu que esteja brilhando";
  else goal = sel && state.owner[sel] === state.turn && movable(sel) > 0 ? "Toque num vizinho seu para mover 1" : "Escolha um território seu para mover exércitos";
  const undo = mine && ph === "distribute" && Object.keys(state.placed).length ? '<button id="undo" class="ghost">Desfazer</button>' : "";
  const lim = state.limit ? ` de ${state.limit}` : "";
  hud.innerHTML = `<div class="who"><span class="dot big owner-${p.color}"></span><div><small>Rodada ${state.round}${lim}${state.round === 1 ? " · sem ataques" : ""}</small><strong>${esc(p.name)}</strong></div></div>
    <ol class="steps">${steps}</ol>
    <button id="nextPhase" class="cta" ${!mine || (ph === "distribute" && state.pool > 0) ? "disabled" : ""}>${cta}</button>
    <p class="goal">${goal}${undo}</p>`;
  $("#nextPhase").onclick = () => act("next");
  const u = $("#undo"); if (u) u.onclick = () => act("undo");
}

const rtxt = r => RESOURCES[r][1] + " " + RESOURCES[r][0];
function missionRow(i) {
  const m = state.missions[i], pr = progress(i), p = state.players[i];
  return `<li><span class="dot owner-${p.color}"></span><b>${esc(p.name)}</b>
    <span class="stats">⚔ ${rtxt(m.atk.res)} ${have(i, m.atk.res)}/${m.atk.n} · 🛡 ${rtxt(m.def.res)} ${have(i, m.def.res)}/${m.def.n} · 🕵️ ${state.spies[i]} · ${Math.round(pr.score * 100)}%</span></li>`;
}
const bar = v => `<div class="bar"><i style="width:${Math.round(v * 100)}%"></i></div>`;

function renderMission() {
  const box = $("#mission"), v = viewer();
  let html = "";
  if (state.winner != null) {
    html = `<h3>Missões reveladas</h3><ul>${state.players.map((_, i) => missionRow(i)).join("")}</ul>`;
  } else if (net.role === "host") {
    html = `<h3>Painel do professor</h3><p>Sala <b class="code">${net.code}</b></p>
      <div class="actions left"><button id="toggleMission">${showMission ? "Ocultar missões" : "Ver missões"}</button><button id="skipTurn">Pular vez</button></div>
      ${showMission ? `<ul>${state.players.map((_, i) => missionRow(i)).join("")}</ul>` : ""}`;
  } else if (v != null && state.missions[v]) {
    const m = state.missions[v], pr = progress(v), me = state.players[v];
    const mine = net.role === "local" || state.turn === v;
    if (!showMission) {
      html = `<h3>Missão secreta</h3><p>Oculta${net.role === "local" ? ` — só <b>${esc(me.name)}</b> deve olhar` : ""}.</p><button id="toggleMission">Ver missão</button>`;
    } else {
      const hints = (state.hints[v] || []).filter(h => state.owner[h.id] !== v).map(h => {
        const [nome, cont] = TERRITORIES[h.id], r = RESOURCES[m.atk.res];
        return `<li>${r[1]} ${h.lvl === 1 ? `há ${r[0]} na ${CONTINENTS[cont].nome}` : `${r[0]} está em <b>${nome}</b>`}</li>`;
      }).join("");
      html = `<h3>Missão de ${esc(me.name)} <button id="toggleMission" class="ghost">Ocultar</button></h3>
        <p class="mis">⚔ <b>Ataque:</b> controle ${m.atk.n} territórios com ${rtxt(m.atk.res)} <b>(${have(v, m.atk.res)}/${m.atk.n})</b></p>${bar(pr.a)}
        <p class="mis">🛡 <b>Defesa:</b> mantenha ${m.def.n} território${m.def.n > 1 ? "s" : ""} com ${rtxt(m.def.res)} <b>(${have(v, m.def.res)}/${m.def.n})</b></p>${bar(pr.d)}
        <p class="mis">🕵️ Espiões: <b>${state.spies[v]}</b> <button id="useSpy" ${state.spies[v] && mine ? "" : "disabled"}>Usar espião</button></p>
        ${hints ? `<ul class="hints">${hints}</ul>` : ""}`;
    }
  }
  box.innerHTML = html;
  const t = $("#toggleMission"); if (t) t.onclick = () => { showMission = !showMission; render(); };
  const sp = $("#useSpy"); if (sp) sp.onclick = () => act("spy");
  const sk = $("#skipTurn"); if (sk) sk.onclick = () => doAct("skip");
}

function renderInfo() {
  const box = $("#info"), id = state.selected;
  if (!id) { box.innerHTML = ""; return; }
  const [nome, cont] = TERRITORIES[id], dono = state.players[state.owner[id]];
  const viz = [...NEIGHBORS[id]].map(v => {
    const o = state.players[state.owner[v]];
    return `<span class="chip"><span class="dot owner-${o.color}"></span>${TERRITORIES[v][0]} ${RESOURCES[state.res[v]][1]} <b>${state.armies[v]}</b></span>`;
  }).join("");
  box.innerHTML = `<h3>${nome} ${RESOURCES[state.res[id]][1]}</h3><p><span class="dot owner-${dono.color}"></span>${esc(dono.name)} · <b>${state.armies[id]}</b> exércitos · ${rtxt(state.res[id])} · ${CONTINENTS[cont].nome}</p><div class="chips">${viz}</div>`;
}

function renderPlayers() {
  const rows = state.players.map((p, i) => {
    const troops = IDS.reduce((s, id) => s + (state.owner[id] === i ? state.armies[id] : 0), 0);
    const conts = Object.keys(CONTINENTS).filter(c => IDS.some(id => TERRITORIES[id][1] === c) && IDS.every(id => TERRITORIES[id][1] !== c || state.owner[id] === i));
    return `<li class="${alive(i) ? "" : "out"}${i === state.turn && state.winner == null ? " now" : ""}"><span class="dot owner-${p.color}"></span><b>${esc(p.name)}</b>
      <span class="stats">${count(i)} terr. · ${troops} ex.${conts.length ? " · ★ " + conts.map(c => CONTINENTS[c].nome.replace("América ", "")).join(", ") : ""}</span></li>`;
  });
  $("#players").innerHTML = "<h3>Jogadores</h3><ul>" + rows.join("") + "</ul>";
}

function renderLog() {
  $("#log").innerHTML = state.log.length ? "<h3>Últimas ações</h3><ul class='log'>" + state.log.slice(-4).reverse().map(m => `<li>${m}</li>`).join("") + "</ul>" : "";
}

/* ===== MODO ONLINE (PeerJS): professor = servidor da partida, alunos = clientes ===== */
const PEER_PREFIX = "war-americas-";
const randCode = () => Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
const setRole = r => { net.role = r; document.body.dataset.role = r; };

function netSend(msg) { // host → todos os alunos conectados
  if (net.role === "host") net.clients.forEach(c => c.seat != null && c.conn.open && c.conn.send(msg));
}
function viewFor(p) { // cada aluno só recebe a própria missão (tudo é revelado no fim)
  const s = state, fin = s.winner != null, pick = a => a.map((x, i) => fin || i === p ? x : null);
  return { players: s.players, owner: s.owner, armies: s.armies, res: s.res, turn: s.turn, round: s.round, phase: s.phase, pool: s.pool,
    placed: s.placed, inbound: s.inbound, selected: s.selected, mapId: s.mapId, winner: s.winner, reason: s.reason, log: s.log, limit: s.limit,
    me: p, missions: pick(s.missions), spies: pick(s.spies), hints: pick(s.hints) };
}
function broadcast() {
  net.clients.forEach(c => {
    if (c.seat == null || !c.conn.open) return;
    const v = viewFor(c.seat);
    if (c.mv !== state.mapId) { v.map = MAP; c.mv = state.mapId; } // o desenho do mapa só é enviado uma vez
    c.conn.send({ t: "state", v });
  });
}
function sendLobby() {
  const names = net.clients.map(c => c.name);
  net.clients.forEach(c => c.conn.open && c.conn.send({ t: "lobby", names }));
}

/* --- professor --- */
function startHost(retry = 0) {
  if (!window.Peer) { showHome(); return status("A biblioteca online não carregou (sem internet?)."); }
  net.code = randCode(); net.clients = []; net.started = false;
  const peer = new Peer(PEER_PREFIX + net.code);
  net.peer = peer; setRole("host");
  peer.on("open", () => { renderMapCfg($("#lobbyChips"), $("#lobbyTerr"), lastCfg); renderLobby(); $("#lobby").showModal(); render(); });
  peer.on("connection", conn => {
    conn.on("data", d => onHostData(conn, d));
    conn.on("close", () => onHostClose(conn));
  });
  peer.on("error", e => {
    if (e.type === "unavailable-id" && retry < 3) { peer.destroy(); return startHost(retry + 1); }
    status("Erro de conexão: " + e.type);
  });
}
function stopHost() {
  if (net.peer) net.peer.destroy();
  net.peer = null; net.clients = []; net.started = false; setRole("local");
  if ($("#lobby").open) $("#lobby").close();
  render();
}
function renderLobby() {
  $("#lobbyCode").textContent = net.code;
  $("#lobbyList").innerHTML = net.clients.map(c => `<li><span class="dot owner-${net.clients.indexOf(c) % MAX_PLAYERS}"></span>${esc(c.name)}</li>`).join("") || "<li class='hint'>Aguardando alunos…</li>";
  $("#startOnline").disabled = net.clients.length < 2 || !readCfg($("#lobbyChips"), $("#lobbyTerr")).continents.length;
}
function startOnline() {
  if (net.clients.length < 2) return;
  net.clients.forEach((c, i) => { c.seat = i; });
  const players = net.clients.map((c, i) => ({ name: c.name, color: i }));
  net.started = true; $("#lobby").close();
  lastCfg = readCfg($("#lobbyChips"), $("#lobbyTerr"));
  newGame(players, +$("#lobbyLimit").value, lastCfg); // newGame já envia o estado a cada aluno
}
function onHostData(conn, d) {
  if (!d || typeof d !== "object") return;
  const c = net.clients.find(x => x.conn === conn);
  if (d.t === "join") {
    const name = String(d.name || "").trim().slice(0, MAX_NAME) || "Aluno", token = String(d.token || "").slice(0, 40);
    if (net.started) { // volta para a mesma cadeira (pelo token ou pelo nome)
      let seat = (net.clients.find(x => x.token === token && x.seat != null) || {}).seat;
      if (seat == null) seat = state.players.findIndex((p, i) => p.name.toLowerCase() === name.toLowerCase() && !net.clients.some(x => x.seat === i && x.conn.open));
      if (seat == null || seat < 0) return conn.send({ t: "reject", msg: "Partida já iniciada." });
      net.clients = net.clients.filter(x => x.seat !== seat);
      net.clients.push({ conn, name: state.players[seat].name, token, seat }); broadcast();
    } else {
      if (net.clients.length >= MAX_PLAYERS) return conn.send({ t: "reject", msg: "Sala cheia." });
      let nm = name, k = 2;
      while (net.clients.some(x => x.name.toLowerCase() === nm.toLowerCase())) nm = name.slice(0, MAX_NAME - 2) + " " + k++;
      net.clients.push({ conn, name: nm, token, seat: null }); renderLobby(); sendLobby();
    }
  } else if (d.t === "act" && c && c.seat != null && state.winner == null && !busy && c.seat === state.turn) {
    if (d.a === "click" && TERRITORIES[d.id]) doAct("click", d.id);
    else if (["next", "undo", "spy"].includes(d.a)) doAct(d.a);
  }
}
function onHostClose(conn) {
  if (net.started) return; // a cadeira fica guardada para o aluno voltar
  net.clients = net.clients.filter(x => x.conn !== conn); renderLobby(); sendLobby();
}

/* --- aluno --- */
function joinRoom(code, name) {
  if (!window.Peer) return $("#joinMsg").textContent = "A biblioteca online não carregou (sem internet?).";
  let token = readStore("war-americas:token");
  if (!token) { token = Math.random().toString(36).slice(2, 12); writeStore("war-americas:token", token); }
  const fail = msg => { $("#joinMsg").textContent = msg; if (net.peer) net.peer.destroy(); net.peer = null; setRole("local"); };
  $("#joinMsg").textContent = "Conectando…";
  const peer = new Peer(); net.peer = peer; net.got = false;
  peer.on("open", () => {
    const conn = peer.connect(PEER_PREFIX + code.trim().toUpperCase(), { serialization: "json", reliable: true });
    net.conn = conn; setRole("client");
    conn.on("open", () => conn.send({ t: "join", name, token }));
    conn.on("data", onClientData);
    conn.on("close", () => status("Conexão com o professor encerrada. Recarregue a página para voltar."));
    conn.on("error", () => fail("Falha na conexão."));
  });
  peer.on("error", e => fail(e.type === "peer-unavailable" ? "Sala não encontrada. Confira o código." : "Erro de conexão: " + e.type));
}
function onClientData(d) {
  if (!d || typeof d !== "object") return;
  if (d.t === "lobby") $("#joinMsg").textContent = "Na sala: " + d.names.join(", ") + ". Aguarde o professor iniciar…";
  else if (d.t === "reject") { $("#joinMsg").textContent = d.msg; setRole("local"); }
  else if (d.t === "state") applyView(d.v);
  else if (d.t === "dice" && state && state.players[d.me] && state.players[d.foe]) showDice(state.players[d.me], state.players[d.foe], d.ra, d.rd, d.lossA, d.lossD);
}
function applyView(v) {
  const prev = net.got ? state : null;
  if (v.map) { setMap(v.map); prevArmies = {}; }
  state = v; showMission = prev ? showMission : true; // no próprio aparelho a missão começa visível
  if (!prev) prevArmies = {};
  net.got = true; if ($("#join").open) $("#join").close();
  render();
  if (v.winner == null && (!prev || prev.turn !== v.turn || prev.round !== v.round)) announceTurn();
}

/* ===== MENU INICIAL E TUTORIAL ===== */
// Fundo do menu: o próprio mapa-múndi do jogo (contornos + grade + territórios de exemplo), desenhado em vetor
function buildHomeMap() {
  const svgH = $("#homeMap"), m = generateMap({ continents: Object.keys(CONT), n: 40, seed: 11 }), ink = pts => pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L");
  svgH.setAttribute("viewBox", m.vb.join(" ")); svgH.innerHTML = "";
  const g = el("g", { class: "drift" });
  let grat = "";
  for (let lon = -180; lon <= 180; lon += 30) grat += "M" + ink(Array.from({ length: 36 }, (_, i) => project(lon, -60 + i * 4)));
  for (let lat = -60; lat <= 80; lat += 20) grat += "M" + ink(Array.from({ length: 61 }, (_, i) => project(-180 + i * 6, lat)));
  g.appendChild(el("path", { class: "grat", d: grat }));
  g.appendChild(el("path", { class: "land", d: m.land }));
  m.e.forEach(([a, b, sea]) => g.appendChild(el("line", { class: "route" + (sea ? " sea" : ""), x1: m.t[a][2], y1: m.t[a][3], x2: m.t[b][2], y2: m.t[b][3] })));
  Object.keys(m.t).forEach((id, i) => g.appendChild(el("circle", { class: "owner-" + (i * 5 % 8), cx: m.t[id][2], cy: m.t[id][3], r: m.r * .45 })));
  svgH.appendChild(g);
}

const showHome = () => { $("#hResume").hidden = !playing; $("#home").hidden = false; };
const hideHome = () => { $("#home").hidden = true; };
const TUTORIAL = [
  ["🌍 O plano", "Você comanda exércitos num <b>mapa-múndi de verdade</b> (os continentes têm o tamanho certo). Cumpra suas <b>2 missões secretas</b> antes dos outros e ganhe. Nem precisa de calculadora."],
  ["⏱ Seu turno em 3 toques", "<b>1 · Distribuir</b> — toque nos seus territórios para colocar exércitos.<br><b>2 · Atacar</b> — toque no território que brilha, depois no inimigo.<br><b>3 · Remanejar</b> — mova exércitos entre vizinhos seus.<br><small>Na 1ª rodada ninguém ataca. Respira.</small>"],
  ["🎲 Os dados decidem", "Quem ataca joga até 3 dados; quem defende, até 2. Maior contra maior: quem perde, perde 1 exército. <b>Empate = a defesa vence.</b> Teste aqui:", true],
  ["💎 Recursos e missões", "Cada território tem um recurso (🪙 🛢️ 💧 ☕ …). Sua missão de <b>ataque</b> manda conquistar um recurso; a de <b>defesa</b>, manter outro. Só você vê a sua — e dá para ocultar."],
  ["🕵️ Espião", "Cada ataque tem <b>20%</b> de chance de render um espião. Ele revela onde está o recurso que você quer: primeiro o continente, depois o território exato."],
  ["🏁 Como se ganha", "Cumpriu as 2 missões? Vitória na hora. Se as rodadas acabarem, vence quem estiver mais perto. Agora é só tentar não perder para o colega do lado."]
];
let tutI = 0;
function renderTutorial() {
  const [t, b, demo] = TUTORIAL[tutI];
  $("#tutTitle").textContent = t; $("#tutBody").innerHTML = b;
  $("#tutDots").innerHTML = TUTORIAL.map((_, i) => `<i class="${i === tutI ? "on" : ""}"></i>`).join("");
  $("#tutPrev").disabled = tutI === 0;
  $("#tutNext").textContent = tutI === TUTORIAL.length - 1 ? "Bora jogar!" : "Próximo ▶";
  const box = $("#tutDemo"); box.hidden = !demo;
  if (demo) {
    box.innerHTML = '<div class="row owner-0"></div><span class="vs">×</span><div class="row owner-1"></div><button id="tutRoll" class="primary">Rolar!</button><p id="tutRes"></p>';
    $("#tutRoll").onclick = () => {
      const ra = Array.from({ length: 3 }, roll).sort((a, b) => b - a), rd = Array.from({ length: 2 }, roll).sort((a, b) => b - a);
      let la = 0, ld = 0; const ca = ["skip", "skip", "skip"], cd = [];
      for (let i = 0; i < 2; i++) { const w = ra[i] > rd[i]; w ? ld++ : la++; ca[i] = w ? "win" : "lose"; cd[i] = w ? "lose" : "win"; }
      fillDice(box.children[0], ra, ca); fillDice(box.children[2], rd, cd);
      $("#tutRes").textContent = `Ataque perde ${la}, defesa perde ${ld}.`;
    };
  }
}
function openTutorial() { tutI = 0; renderTutorial(); $("#tutorial").showModal(); }

/* ===== INICIALIZAÇÃO ===== */
[$("#limit"), $("#lobbyLimit")].forEach(sel => LIMITS.forEach(n => sel.add(new Option(n ? n + " rodadas" : "Sem limite", n))));
$("#lobbyLimit").value = DEFAULT_LIMIT;
$("#hostRoom").onclick = () => { hideHome(); startHost(); };
$("#hPlay").onclick = () => { hideHome(); openSetup(); };
$("#hResume").onclick = hideHome;
$("#hHost").onclick = () => { hideHome(); startHost(); };
$("#hJoin").onclick = () => { hideHome(); $("#joinMsg").textContent = ""; $("#join").showModal(); };
$("#hTut").onclick = openTutorial;
$("#homeBtn").onclick = showHome;
$("#tutBtn").onclick = openTutorial;
$("#tutSkip").onclick = () => $("#tutorial").close();
$("#tutPrev").onclick = () => { tutI = Math.max(0, tutI - 1); renderTutorial(); };
$("#tutNext").onclick = () => { if (tutI < TUTORIAL.length - 1) { tutI++; renderTutorial(); } else { $("#tutorial").close(); if (!$("#home").hidden) { hideHome(); openSetup(); } } };
$("#contChips").onchange = () => { $("#startGame").disabled = !readCfg($("#contChips"), $("#terrCount")).continents.length; };
$("#lobbyChips").onchange = renderLobby;
$("#cancelLobby").onclick = stopHost;
$("#startOnline").onclick = startOnline;
$("#joinRoom").onclick = () => { $("#joinMsg").textContent = ""; $("#join").showModal(); };
$("#doJoin").onclick = () => { const c = $("#joinCode").value.trim(), n = $("#joinName").value.trim(); if (c && n) joinRoom(c, n); else $("#joinMsg").textContent = "Informe o código e o seu nome."; };
$("#cancelJoin").onclick = () => { if (net.role === "client" && !net.got) { net.peer && net.peer.destroy(); setRole("local"); } $("#join").close(); if (net.role === "local") showHome(); };
const numSel = $("#numPlayers");
for (let n = 2; n <= MAX_PLAYERS; n++) numSel.add(new Option(n, n));
numSel.onchange = () => { resizeDraft(+numSel.value); renderSetup(); };
$("#newGame").onclick = openSetup;
$("#startGame").onclick = startFromSetup;
$("#cancelSetup").onclick = () => { $("#setup").close(); showHome(); };
$("#saveSlot").onclick = saveSlot;
$("#loadSlot").onclick = loadSlot;
$("#exportFile").onclick = exportFile;
$("#importFile").onchange = e => { importFile(e.target.files[0]); e.target.value = ""; $("#menu").open = false; };
$("#menu").addEventListener("click", e => { if (e.target.closest("button")) setTimeout(() => { $("#menu").open = false; }); });

setRole("local");
const auto = parseSave(readStore(KEY_AUTO) || "");
if (auto) restore(auto);
else { draft = []; resizeDraft(4); newGame(draft.map(p => ({ ...p })), DEFAULT_LIMIT, DEFAULT_CFG, true); }
buildHomeMap();
showHome();
