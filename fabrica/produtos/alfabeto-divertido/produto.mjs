// Alfabeto Divertido: traçar, colorir e ler de A a Z (educação infantil, 4 a 6 anos).
// Modelo das páginas da linha de educação infantil: letra grande, traçado pontilhado,
// desenho para colorir, letra para circular e palavra para escrever.
import { rodape, LOGO_SVG } from '../../lib/render.mjs';
import { icone, CREDITOS } from '../../lib/icones.mjs';

export const info = {
  id: 'alfabeto-divertido',
  arquivo: 'alfabeto-divertido-loja-do-kiwi',
  ordem: 20,
  nome: 'Alfabeto Divertido',
  subtitulo: 'Traçar, Colorir e Ler de A a Z',
  categoria: 'educacao',
  categoriaNome: 'Educação',
  preco: 12.90,
  imagemAlt: 'Páginas do Alfabeto Divertido: letra A com abacaxi para colorir, traçado pontilhado e palavra para escrever',
  descricao: '30 páginas de alfabetização para crianças de 4 a 6 anos: uma página para cada letra de A a Z, com traçado pontilhado da letra maiúscula e minúscula, desenho para colorir, letra para encontrar e palavra para escrever. Com cartaz do alfabeto e certificado.',
  descricaoDetalhada: 'Cada letra ganha uma página completa e no mesmo formato, para a criança criar rotina e ganhar autonomia: ela conhece a letra com uma palavra e um desenho, treina o traçado da maiúscula e da minúscula seguindo as setas, pinta o desenho, procura a letra no meio das outras e escreve a palavra. Letras grandes, pontilhado fácil de seguir e desenhos simples para colorir. Ótimo para a pré-escola, para o reforço em casa e para as férias.',
  itens: [
    '26 páginas, uma para cada letra de A a Z',
    'Letras para cobrir, maiúscula e minúscula',
    'Desenho para colorir em cada letra',
    'Atividade "encontre a letra" em cada página',
    'Palavra pontilhada para escrever',
    'Cartaz do alfabeto para colorir e pendurar',
    'Certificado "Eu conheço o alfabeto"',
    'Página com dicas para pais e professores',
  ],
  idealPara: [
    'Crianças de 4 a 6 anos na pré-escola',
    'Professores de educação infantil (alinhado à BNCC)',
    'Reforço da alfabetização em casa',
    'Férias e momentos sem tela',
  ],
  observacoes: [
    'Imprima só as letras que for trabalhar na semana.',
    'Dica: plastifique a página e use caneta de quadro branco para treinar várias vezes.',
  ],
  capa: {
    cor: '#e8762c', corClara: '#ffb36b',
    topo: 'PDF PARA IMPRIMIR',
    titulo: 'Alfabeto<br><em>Divertido</em>',
    sub: 'Traçar, colorir e ler de A a Z',
    folhas: [3, 4, 29],
  },
  galeria: [3, 4, 14, 29, 30],
};

const LARANJA = '#e8762c';

// Letra, palavra, ícone (Fluent Emoji) — palavras do dia a dia da criança.
const LETRAS = [
  ['A', 'Abacaxi', 'pineapple'], ['B', 'Bola', 'soccer-ball'], ['C', 'Casa', 'house'], ['D', 'Dado', 'game-die'],
  ['E', 'Elefante', 'elephant'], ['F', 'Foca', 'seal'], ['G', 'Gato', 'cat'], ['H', 'Hipopótamo', 'hippopotamus'],
  ['I', 'Ilha', 'desert-island'], ['J', 'Jacaré', 'crocodile'], ['K', 'Kiwi', 'kiwi-fruit'], ['L', 'Leão', 'lion'],
  ['M', 'Maçã', 'red-apple'], ['N', 'Navio', 'ship'], ['O', 'Ovo', 'egg'], ['P', 'Pato', 'duck'],
  ['Q', 'Queijo', 'cheese-wedge'], ['R', 'Rato', 'mouse'], ['S', 'Sapo', 'frog'], ['T', 'Tartaruga', 'turtle'],
  ['U', 'Uva', 'grapes'], ['V', 'Vaca', 'cow-face'], ['W', 'Waffle', 'waffle'], ['X', 'Xícara', 'hot-beverage'],
  ['Y', 'Yoyô', 'yo-yo'], ['Z', 'Zebra', 'zebra'],
];

// Visual de folha de atividade de professora: preto e branco (economiza tinta),
// enunciados em caixa alta com letra de mão, pauta de caderno de 4 linhas e
// uma única cor de destaque (laranja) só nos detalhes.
const TINTA = '#222', LINHA = '#bdb3a4';

export const css = `
  .pagina { background: #fff; padding: 13mm 14mm 16mm; }
  .creditos { position: absolute; left: 15mm; right: 15mm; bottom: 13mm; font-size: 7pt; color: #aaa; }
  .mao { font-family: var(--texto), var(--texto); letter-spacing: .02em; }

  /* Cabeçalho de folha de escola */
  .cab { display: flex; gap: 4mm; align-items: flex-end; border: 1.4px solid ${TINTA}; border-radius: 2.5mm; padding: 2.5mm 4mm 3mm; font: 800 10.5pt var(--texto); color: ${TINTA}; letter-spacing: .04em; }
  .cab i { flex: 1; border-bottom: 1.2px solid #999; height: 6mm; }
  .aba { position: absolute; top: 0; right: 24mm; width: 20mm; height: 13mm; background: ${LARANJA}; border-radius: 0 0 3mm 3mm; color: #fff; font: 700 17pt/14mm var(--titulo); text-align: center; }

  .enunciado { font: 800 11.5pt/1.25 var(--texto); letter-spacing: .03em; color: ${TINTA}; text-transform: uppercase; display: flex; gap: 2.5mm; align-items: baseline; }
  .enunciado b { font: 700 13pt var(--titulo); color: ${LARANJA}; }

  .topo { display: grid; grid-template-columns: 96mm 1fr; gap: 6mm; margin-top: 5mm; height: 104mm; }
  .letra-oca { position: relative; border: 1.4px dashed ${LINHA}; border-radius: 4mm; padding: 3mm 4mm; }
  .letra-oca svg { position: absolute; left: 0; right: 0; bottom: 4mm; margin: auto; }
  .desenho { border: 1.4px dashed ${LINHA}; border-radius: 4mm; padding: 3mm 4mm; display: flex; flex-direction: column; }
  .desenho .fig { flex: 1; display: flex; align-items: center; justify-content: center; }
  .desenho .pal { text-align: center; font: 700 28pt 'Andika'; color: ${TINTA}; letter-spacing: .04em; }
  .desenho .pal span { color: ${LARANJA}; }

  .treino { margin-top: 5mm; }
  .treino svg { display: block; margin-top: 1.5mm; }

  .baixo { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; margin-top: 5mm; }
  .nuvem { position: relative; height: 62mm; border: 1.4px dashed ${LINHA}; border-radius: 4mm; margin-top: 2mm; }
  .nuvem b { position: absolute; font: 700 19pt 'Andika'; color: ${TINTA}; }

  /* Capa interna e páginas de texto */
  .capa-int { display: flex; flex-direction: column; align-items: center; text-align: center; }
  .capa-int .logo-loja { height: 11mm; width: auto; margin-top: 3mm; }
  .capa-int h1 { font-size: 58pt; color: ${TINTA}; margin-top: 10mm; line-height: .95; }
  .capa-int h1 span { color: ${LARANJA}; }
  .capa-int .sub { font: 400 18pt var(--texto); color: #555; margin-top: 5mm; text-transform: uppercase; }
  .capa-int .conteudo { margin-top: 10mm; display: grid; grid-template-columns: repeat(2, 1fr); gap: 3mm 12mm; text-align: left; font: 700 11.5pt var(--texto); color: #444; }
  .capa-int .conteudo li { list-style: none; display: flex; gap: 2.5mm; align-items: center; }
  .capa-int .conteudo li::before { content: ''; flex: 0 0 4.5mm; height: 4.5mm; border: 1.5px solid ${LARANJA}; border-radius: 1mm; }

  .titulo-pg { font-size: 26pt; color: ${TINTA}; }
  .titulo-pg span { color: ${LARANJA}; }
  .lead { font-size: 11.5pt; color: #555; margin: 3mm 0 7mm; line-height: 1.5; }
  .passo { display: grid; grid-template-columns: 14mm 1fr; gap: 3mm; padding: 4.5mm 0; border-bottom: 1px solid #eee; }
  .passo .n { font: 700 26pt/1 var(--titulo); color: ${LARANJA}; }
  .passo h3 { font-size: 14pt; color: ${TINTA}; margin-bottom: 1mm; }
  .passo p { font-size: 10.5pt; line-height: 1.5; color: #555; }
  .nota { margin-top: 8mm; border-left: 2mm solid ${LARANJA}; padding: 1mm 0 1mm 5mm; font-size: 10.5pt; line-height: 1.55; color: #444; }

  .cartaz { display: grid; grid-template-columns: repeat(5, 1fr); border-top: 1.2px solid ${TINTA}; border-left: 1.2px solid ${TINTA}; margin-top: 5mm; }
  .cartaz div { border-right: 1.2px solid ${TINTA}; border-bottom: 1.2px solid ${TINTA}; height: 41mm; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1mm; }
  .cartaz b { font: 700 19pt 'Andika'; color: ${TINTA}; }
  .cartaz span { font: 400 10pt var(--texto); color: #666; text-transform: uppercase; }

  .certificado { height: 260mm; border: 1.6mm solid ${TINTA}; outline: .5mm solid ${TINTA}; outline-offset: -4mm; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 18mm; }
  .certificado h2 { font-size: 44pt; color: ${TINTA}; margin-top: 4mm; }
  .certificado h2 span { color: ${LARANJA}; }
  .certificado p { font: 400 17pt/1.45 var(--texto); color: #444; margin-top: 6mm; text-transform: uppercase; }
  .certificado .nm { width: 140mm; border-bottom: 1.5px solid #777; height: 16mm; margin-top: 6mm; }
  .certificado .ass { display: flex; gap: 20mm; margin-top: 24mm; font: 400 12pt var(--texto); color: #777; text-transform: uppercase; }
  .certificado .ass div { width: 60mm; border-top: 1.3px solid #999; padding-top: 2mm; }
`;

// Largura aproximada de cada letra em Andika (em "em"), só para decidir quantas cópias cabem.
const LARGO = { M: .9, W: 1, m: .9, w: .8, i: .3, l: .3, j: .3, I: .4, J: .5, f: .4, t: .4, r: .45 };
const larg = (t) => [...t].reduce((s, c) => s + (LARGO[c] ?? (c === c.toUpperCase() ? .68 : .58)), 0);

// Pauta de caderno de 4 linhas. A 1ª letra/palavra é o exemplo em preto; as outras vêm
// em cinza clarinho para a criança cobrir (sem contorno pontilhado: nada se sobrepõe).
function pauta(texto, { tam = 20, largura = 182, exemplo = true, nada = false }) {
  const mm = tam * 0.3528;                       // pt -> mm
  const alt = mm * 1.55;
  const n = nada ? 0 : Math.max(1, Math.floor((largura - 4) / (larg(texto) * mm + mm * 0.9)));
  const linhas = `<svg viewBox="0 0 ${largura} ${alt}" width="${largura}mm" height="${alt}mm" style="position:absolute;left:0;top:0">
    <line x1="0" x2="${largura}" y1="${alt * .1}" y2="${alt * .1}" stroke="${LINHA}" stroke-width=".3"/>
    <line x1="0" x2="${largura}" y1="${alt * .38}" y2="${alt * .38}" stroke="#ddd5c8" stroke-width=".3" stroke-dasharray="1.5 1.2"/>
    <line x1="0" x2="${largura}" y1="${alt * .72}" y2="${alt * .72}" stroke="#8d8273" stroke-width=".45"/>
    <line x1="0" x2="${largura}" y1="${alt * .95}" y2="${alt * .95}" stroke="${LINHA}" stroke-width=".3"/>
    <line x1="1.2" x2="1.2" y1="0" y2="${alt}" stroke="${LARANJA}" stroke-width=".4"/></svg>`;
  const letras = Array.from({ length: n }, (_, k) =>
    `<span style="color:${k === 0 && exemplo ? TINTA : '#c8c8c8'}">${texto}</span>`).join('');
  return `<div style="position:relative;width:${largura}mm;height:${alt}mm;margin-top:1.5mm">${linhas}
    <div style="position:absolute;left:3mm;right:2mm;top:0;height:${alt * .72}mm;display:flex;justify-content:${n > 1 ? 'space-between' : 'flex-start'};align-items:flex-end;
      font:400 ${tam}pt/1 'Andika';">${letras}</div></div>`;
}

// Letras espalhadas (posição e giro fixos por página) para a criança circular.
function nuvem(L, i) {
  const outras = LETRAS.map(l => l[0]).filter(x => x !== L);
  const pos = [[6, 8], [24, 24], [44, 6], [62, 30], [10, 40], [36, 42], [56, 8], [70, 46], [20, 4], [48, 24], [30, 14], [64, 16], [14, 26], [46, 46]];
  return pos.map(([x, y], k) => {
    const igual = k % 3 === 1;
    let c = igual ? L : outras[(i * 7 + k * 5) % outras.length];
    if (k % 2) c = c.toLowerCase();
    const giro = ((i * 13 + k * 37) % 21) - 10;
    return `<b style="left:${x}mm;top:${y}mm;transform:rotate(${giro}deg)">${c}</b>`;
  }).join('');
}

export function paginas() {
  const out = [];
  const total = 30;
  const pg = (classe, conteudo, comRodape = true) => {
    out.push(`<section class="pagina ${classe}">${conteudo}${comRodape ? rodape(`${out.length + 1}/${total}`) : ''}</section>`);
  };

  // 1 — Capa interna
  pg('capa-int', `
    ${LOGO_SVG}
    <h1>Alfabeto<br><span>Divertido</span></h1>
    <p class="sub">Traçar, colorir e ler de A a Z · 4 a 6 anos</p>
    <svg viewBox="0 0 180 70" width="180mm" height="70mm" style="margin-top:10mm">
      ${['A', 'B', 'C', 'D', 'E'].map((c, k) => `<text x="${8 + k * 34}" y="${52 + (k % 2) * 8}" transform="rotate(${[-8, 5, -3, 7, -6][k]} ${22 + k * 34} 40)" font-family="Fredoka" font-weight="700" font-size="52" fill="${k === 2 ? LARANJA : 'none'}" stroke="${TINTA}" stroke-width=".8">${c}</text>`).join('')}
    </svg>
    <div style="display:flex;gap:8mm;margin-top:6mm">${['pineapple', 'cat', 'elephant', 'duck'].map(n => icone(n, { tamanho: '24mm', estilo: 'contorno' })).join('')}</div>
    <ul class="conteudo">
      <li>Uma página para cada letra</li><li>Maiúscula e minúscula</li>
      <li>Pauta de caderno</li><li>Letra para preencher</li>
      <li>Desenho para colorir</li><li>Encontre a letra</li>
      <li>Cartaz do alfabeto</li><li>Certificado</li>
    </ul>
  `, false);

  // 2 — Como usar
  pg('', `
    <h2 class="titulo-pg">Como usar <span>com a criança</span></h2>
    <p class="lead">Uma letra por dia, de 15 a 20 minutos, rende mais do que muitas de uma vez. Todas as páginas seguem a mesma ordem, e a criança logo aprende a fazer sozinha. As folhas são em preto e branco: imprimem bem em qualquer impressora e gastam pouca tinta.</p>
    ${[
      ['Apresente a letra', 'Leia a palavra em voz alta, mostre o desenho e peça para a criança dizer outras palavras que começam com o mesmo som.'],
      ['Preencha a letra grande', 'Cole bolinhas de papel crepom, massinha, grãos de feijão ou pinte com giz de cera. Trabalha a coordenação motora fina.'],
      ['Cubra as letras cinza', 'Primeiro com o dedo, depois com o lápis, sempre de cima para baixo e da esquerda para a direita. A primeira letra de cada linha, em preto, é o exemplo.'],
      ['Encontre a letra', 'Circule todas as letras iguais à da página, maiúsculas e minúsculas. Algumas estão de cabeça para o lado!'],
      ['Escreva a palavra e pinte o desenho', 'Comemore cada página. No fim do alfabeto, entregue o certificado.'],
    ].map(([t, p], k) => `<div class="passo"><div class="n">${k + 1}</div><div><h3>${t}</h3><p>${p}</p></div></div>`).join('')}
    <div class="nota"><b>Para professores:</b> as atividades trabalham o campo de experiências "Escuta, fala, pensamento e imaginação" da BNCC (EI03EF01, EI03EF09). Plastifique as páginas e use caneta de quadro branco para reaproveitar com a turma toda.</div>
    <p class="creditos">${CREDITOS}</p>
  `);

  // 3 a 28 — Uma página por letra
  LETRAS.forEach(([L, palavra, ic], i) => {
    const P = palavra.toUpperCase();
    pg('', `
      <div class="aba">${L}${L.toLowerCase()}</div>
      <div class="cab">NOME:<i></i>DATA:<i style="flex:0 0 28mm"></i></div>
      <div class="topo">
        <div class="letra-oca">
          <div class="enunciado"><b>1</b> Preencha a letra ${L} com bolinhas de papel</div>
          <svg viewBox="0 0 90 82" width="88mm" height="80mm">
            ${[`stroke="${TINTA}" stroke-width="2.4" fill="${TINTA}"`, 'fill="#fff"'].map(est => `<text x="45" y="74" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${L === 'W' || L === 'M' ? 78 : 92}" stroke-linejoin="round" ${est}>${L}</text>`).join('')}
          </svg>
        </div>
        <div class="desenho">
          <div class="enunciado"><b>2</b> Pinte ${palavra.endsWith('a') || ['Maçã', 'Ilha', 'Uva', 'Casa', 'Bola', 'Foca', 'Vaca', 'Xícara', 'Zebra', 'Tartaruga'].includes(palavra) ? 'a' : 'o'} ${palavra.toLowerCase()}</div>
          <div class="fig">${icone(ic, { tamanho: '62mm', estilo: 'contorno' })}</div>
          <div class="pal"><span>${P[0]}</span>${P.slice(1)}</div>
        </div>
      </div>
      <div class="treino"><div class="enunciado"><b>3</b> Cubra as letras cinza</div>
        ${pauta(L, { tam: 50 })}${pauta(L.toLowerCase(), { tam: 50 })}</div>
      <div class="baixo">
        <div><div class="enunciado"><b>4</b> Circule as letras <span style="text-transform:none;font-family:Fredoka;font-weight:600">${L} e ${L.toLowerCase()}</span></div><div class="nuvem">${nuvem(L, i)}</div></div>
        <div><div class="enunciado"><b>5</b> Escreva a palavra</div>
          <div style="margin-top:2mm">${pauta(P, { tam: P.length > 7 ? 28 : 36, largura: 87, exemplo: false })}${pauta(P, { tam: P.length > 7 ? 28 : 36, largura: 87, nada: true })}${pauta(P, { tam: P.length > 7 ? 28 : 36, largura: 87, nada: true })}</div></div>
      </div>
    `);
  });

  // 29 — Cartaz do alfabeto
  pg('', `
    <h2 class="titulo-pg">Meu cartaz <span>do alfabeto</span></h2>
    <p class="lead" style="margin-bottom:0">Pinte os desenhos, recorte a borda e pendure perto da mesa de estudos.</p>
    <div class="cartaz">
      ${LETRAS.map(([L, palavra, ic]) => `<div>${icone(ic, { tamanho: '17mm', estilo: 'contorno' })}<b>${L}${L.toLowerCase()}</b><span>${palavra}</span></div>`).join('')}
      ${Array.from({ length: 4 }, () => '<div></div>').join('')}
    </div>
  `);

  // 30 — Certificado
  pg('', `
    <div class="certificado">
      ${icone('coroa', { tamanho: '32mm', estilo: 'contorno' })}
      <h2>Certificado <span>do ABC</span></h2>
      <p>Este certificado é entregue com muito orgulho a</p>
      <div class="nm"></div>
      <p>que traçou, pintou e aprendeu<br>todas as letras do alfabeto, de A a Z!</p>
      <div class="ass"><div>Professor(a) ou responsável</div><div>Data</div></div>
    </div>
  `);

  return out;
}
