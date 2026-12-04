// Kit Réveillon 2027: retrospectiva, metas, brincadeiras e fotos da virada.
import { rodape, LOGO_SVG } from '../../lib/render.mjs';
import { icone, CREDITOS } from '../../lib/icones.mjs';

export const info = {
  id: 'kit-reveillon-2027',
  arquivo: 'kit-reveillon-2027-loja-do-kiwi',
  ordem: 14,
  nome: 'Kit Réveillon 2027',
  subtitulo: 'Retrospectiva, Metas e Brincadeiras da Virada',
  categoria: 'festas',
  categoriaNome: 'Festas e Eventos',
  preco: 9.90,
  imagemAlt: 'Páginas do Kit Réveillon 2027: retrospectiva de 2026, metas de 2027, bingo da virada e plaquinhas para fotos',
  descricao: 'Kit para a virada de ano com a família e os amigos: retrospectiva de 2026, metas de 2027, carta para abrir no fim do ano, 12 cartões de desejos, bingo da virada, jogo de previsões, tags de lembrancinha e plaquinhas para fotos.',
  descricaoDetalhada: 'Faça da virada um momento de olhar para trás com carinho e para frente com vontade. Cada pessoa preenche a retrospectiva de 2026 e as metas de 2027, escreve uma carta para abrir só no próximo Réveillon e guarda 12 desejos para o ano novo. Para animar a espera da meia-noite, tem o bingo da virada e o jogo de previsões da família. E as plaquinhas garantem as fotos mais divertidas da festa.',
  itens: [
    'Retrospectiva 2026: o ano em 12 perguntas',
    'Metas 2027 por área da vida',
    'Carta para o eu do futuro e envelope para montar',
    '12 cartões de desejos para o ano novo',
    'Bingo da Virada: 6 cartelas e fichas de sorteio',
    'Previsões para 2027: jogo da família',
    '12 tags de lembrancinha "Feliz 2027"',
    'Contagem regressiva para pendurar',
    '4 plaquinhas divertidas para fotos',
  ],
  idealPara: [
    'Virada de ano em família ou com amigos',
    'Festas de Réveillon com crianças e adultos',
    'Quem gosta de começar o ano com metas no papel',
    'Professores e grupos na volta às aulas',
  ],
  observacoes: [
    'Para as plaquinhas e tags, prefira papel 180 g.',
  ],
  capa: {
    cor: '#23305e', corClara: '#5c6fb8',
    topo: 'PDF PARA IMPRIMIR',
    titulo: 'Kit Réveillon<br><em>2027</em>',
    sub: 'Metas, brincadeiras e fotos da virada',
    folhas: [3, 7, 13],
  },
  galeria: [3, 4, 7, 9, 13],
};

const AZUL = '#23305e', OURO = '#d4a12a', ROSA = '#d9487a', CREME = '#fbf8f1', BORDA = '#e7dfcc';

export const css = `
  .pagina { background: ${CREME}; }
  .creditos { position: absolute; left: 15mm; right: 15mm; bottom: 13mm; font-size: 7pt; color: #aaa; }
  .titulo-pg { font-size: 26pt; color: ${AZUL}; display: flex; align-items: center; gap: 4mm; }
  .titulo-pg + .lead { font-size: 11.5pt; color: #555; margin: 2mm 0 6mm; line-height: 1.45; }
  .tesoura-topo { font: 600 8pt var(--texto); color: #9a8a7a; margin-bottom: 2mm; }
  .grade-corte { display: grid; }
  .peca { border: 1px dashed #c4b2a0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 4mm; background: #fff; }

  .capa-int { display: flex; flex-direction: column; align-items: center; text-align: center;
    background: radial-gradient(circle at 50% 0%, #dfe4f6 0%, ${CREME} 60%); }
  .capa-int .logo-loja { height: 11mm; width: auto; margin-top: 4mm; }
  .capa-int h1 { font-size: 56pt; color: ${AZUL}; margin-top: 18mm; line-height: .95; }
  .capa-int h1 span { display: block; color: ${OURO}; font-size: 90pt; }
  .capa-int .sub { font: 700 16pt var(--texto); color: #555; margin-top: 7mm; }
  .capa-int .icones { display: flex; gap: 6mm; margin-top: 14mm; }
  .capa-int .conteudo { margin-top: 14mm; display: grid; grid-template-columns: repeat(2, 1fr); gap: 3mm 12mm; text-align: left; font: 700 11.5pt var(--texto); color: #444; }
  .capa-int .conteudo li { list-style: none; display: flex; gap: 2.5mm; align-items: center; }
  .capa-int .conteudo li::before { content: '✓'; color: #fff; background: ${OURO}; width: 5.5mm; height: 5.5mm; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 8pt; flex: 0 0 auto; }

  .passos { display: grid; gap: 4mm; }
  .passo { display: flex; gap: 5mm; align-items: flex-start; background: #fff; border-radius: 5mm; padding: 5mm 6mm; border: 1.2px solid ${BORDA}; }
  .passo .n { flex: 0 0 12mm; height: 12mm; border-radius: 50%; background: ${AZUL}; color: #fff; font: 700 17pt/12mm var(--titulo); text-align: center; }
  .passo h3 { font-size: 14pt; color: #333; margin-bottom: 1mm; }
  .passo p { font-size: 10.5pt; line-height: 1.45; color: #555; }
  .dica-box { margin-top: 6mm; background: #fff1c9; border-radius: 5mm; padding: 5mm 6mm; font-size: 10.5pt; line-height: 1.5; }

  .perguntas { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm 6mm; }
  .perg { background: #fff; border-radius: 4mm; border: 1.2px solid ${BORDA}; padding: 3.5mm 4.5mm; }
  .perg b { display: flex; gap: 2mm; align-items: center; font: 600 11pt var(--titulo); color: ${AZUL}; }
  .perg i { display: block; border-bottom: 1.3px solid #d6cbb4; height: 7.5mm; }

  .metas { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm 6mm; }
  .meta { background: #fff; border-radius: 4mm; border: 1.2px solid ${BORDA}; padding: 4mm 5mm; }
  .meta h3 { font-size: 13pt; color: var(--c); display: flex; gap: 2mm; align-items: center; }
  .meta i { display: block; border-bottom: 1.3px solid #d6cbb4; height: 8mm; }
  .meta .ck { display: flex; gap: 1.5mm; align-items: center; margin-top: 2.5mm; font: 700 8.5pt var(--texto); color: #888; }
  .meta .ck span { width: 4mm; height: 4mm; border: 1.3px solid #c9b8a6; border-radius: 1mm; }

  .carta { background: #fff; border-radius: 6mm; border: 1.2px solid ${BORDA}; padding: 10mm 12mm; height: 175mm; position: relative; }
  .carta h2 { font-size: 24pt; color: ${AZUL}; }
  .carta .de { font: 700 11pt var(--texto); color: #888; margin: 2mm 0 4mm; }
  .carta i { display: block; border-bottom: 1.3px solid #ddd2bc; height: 9mm; }
  .carta .ic { position: absolute; top: 8mm; right: 10mm; }
  .envelope { margin-top: 6mm; height: 62mm; border: 1px dashed #c4b2a0; border-radius: 4mm; background: ${AZUL}; color: #fff; display: flex; align-items: center; justify-content: center; gap: 6mm; }
  .envelope p { font: 700 20pt/1.15 var(--titulo); }
  .envelope small { display: block; font: 700 10pt var(--texto); color: #ffe2a0; margin-top: 2mm; }

  .desejo { gap: 2mm; padding: 5mm; }
  .desejo .n { width: 12mm; height: 12mm; border-radius: 50%; background: var(--c); color: #fff; font: 700 16pt/12mm var(--titulo); }
  .desejo small { font: 800 7pt var(--texto); letter-spacing: .14em; text-transform: uppercase; color: #888; }
  .desejo i { width: 85%; border-bottom: 1.3px solid #ccc; height: 7mm; }

  .bingo { background: #fff; border-radius: 5mm; border: 1.2px solid ${BORDA}; padding: 4mm; }
  .bingo h3 { background: var(--c); color: #fff; border-radius: 3mm; text-align: center; font-size: 13pt; letter-spacing: .3em; padding: 2mm 0; }
  .bingo .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2mm; margin-top: 3mm; }
  .bingo .g div { aspect-ratio: 1; border-radius: 2.5mm; background: #f5f3ee; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .5mm; }
  .bingo .g span { font: 700 6.5pt var(--texto); color: #777; }

  table.prev { width: 100%; border-collapse: separate; border-spacing: 0; background: #fff; border-radius: 4mm; overflow: hidden; font-size: 10.5pt; }
  table.prev th { background: ${AZUL}; color: #fff; font: 600 11pt var(--titulo); padding: 3mm; text-align: left; }
  table.prev td { border-bottom: 1px solid #eee6d6; height: 13mm; padding: 0 3mm; color: #444; font-weight: 700; }
  table.prev td.ck { width: 22mm; text-align: center; }
  table.prev td.ck::after { content: ''; display: inline-block; width: 4.5mm; height: 4.5mm; border: 1.4px solid #c9b8a6; border-radius: 1mm; }
  table.prev tr:nth-child(even) td { background: #fbf8f1; }

  .tag { position: relative; gap: 1.5mm; }
  .tag .furo { position: absolute; top: 4mm; width: 5mm; height: 5mm; border-radius: 50%; border: 1.3px solid #bbb; background: ${CREME}; }
  .tag b { font: 600 17pt var(--titulo); color: ${AZUL}; }
  .tag .linha { width: 80%; display: flex; gap: 2mm; align-items: flex-end; font: 700 9.5pt var(--texto); color: #555; }
  .tag .linha i { flex: 1; border-bottom: 1.3px solid #bbb; height: 6mm; }

  .contagem { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0; height: 252mm; }
  .bandeira { border: 1px dashed #c4b2a0; display: flex; flex-direction: column; align-items: center; justify-content: center; clip-path: polygon(0 0, 100% 0, 100% 82%, 50% 100%, 0 82%); color: #fff; }
  .bandeira b { font: 700 46pt var(--titulo); line-height: 1; }

  .placas { display: grid; grid-template-rows: 1fr 1fr; gap: 8mm; height: 252mm; }
  .placa { border-radius: 10mm; display: flex; align-items: center; justify-content: center; text-align: center; padding: 10mm; position: relative; }
  .placa p { font: 700 36pt/1.08 var(--titulo); color: #fff; text-shadow: 0 1mm 0 rgba(0,0,0,.12); }
  .placa .ic { position: absolute; }
`;

export function paginas() {
  const out = [];
  const total = 15;
  const pg = (classe, conteudo, comRodape = true) => {
    out.push(`<section class="pagina ${classe}">${conteudo}${comRodape ? rodape(`${out.length + 1}/${total}`) : ''}</section>`);
  };

  // 1 — Capa interna
  pg('capa-int', `
    ${LOGO_SVG}
    <h1>Kit Réveillon <span>2027</span></h1>
    <p class="sub">Olhar para trás com carinho, para frente com vontade</p>
    <div class="icones">${['fogos', 'clinking-glasses', 'grapes', 'brilho', 'festa'].map(n => icone(n, { tamanho: '24mm' })).join('')}</div>
    <ul class="conteudo">
      <li>Retrospectiva 2026</li><li>Metas 2027</li>
      <li>Carta para o futuro</li><li>12 cartões de desejos</li>
      <li>Bingo da Virada</li><li>Previsões para 2027</li>
      <li>Tags de lembrancinha</li><li>Contagem regressiva</li>
      <li>Plaquinhas para fotos</li><li>Um ano novo feliz</li>
    </ul>
  `, false);

  // 2 — Como usar
  pg('', `
    <h2 class="titulo-pg">Como usar o kit</h2>
    <p class="lead">Imprima uma retrospectiva, uma página de metas e uma carta para cada pessoa. O resto é para o grupo todo.</p>
    <div class="passos">
      ${[
        ['Antes da festa', 'Pendure a contagem regressiva, separe as plaquinhas e amarre as tags nas lembrancinhas.'],
        ['Enquanto espera a meia-noite', 'Jogue o Bingo da Virada e faça a rodada de previsões: cada um aposta no que vai acontecer em 2027.'],
        ['Hora de lembrar', 'Cada pessoa preenche a retrospectiva de 2026. Vale ler as respostas em voz alta.'],
        ['Hora de sonhar', 'Preencha as metas de 2027 e os 12 cartões de desejos. Tem quem guarde um desejo para cada mês.'],
        ['Carta para o futuro', 'Escreva a carta, monte o envelope e guarde. Só pode abrir no Réveillon de 2028!'],
      ].map(([t, p], i) => `<div class="passo"><div class="n">${i + 1}</div><div><h3>${t}</h3><p>${p}</p></div></div>`).join('')}
    </div>
    <div class="dica-box"><b>Dica:</b> guarde a folha de previsões junto com as cartas. No próximo Réveillon, confiram quem acertou mais!</div>
    <p class="creditos">${CREDITOS}</p>
  `);

  // 3 — Retrospectiva 2026
  const perguntas = [
    ['brilho', 'A melhor coisa que me aconteceu'], ['coracao', 'Uma pessoa que fez diferença'],
    ['world-map', 'Um lugar que eu conheci'], ['livros', 'Algo que eu aprendi'],
    ['flexed-biceps', 'Um desafio que eu venci'], ['musica', 'A música do meu ano'],
    ['camera', 'A foto que resume 2026'], ['bolo', 'A comida que mais comi'],
    ['risada', 'O momento mais engraçado'], ['folded-hands', 'Eu agradeço por'],
    ['broto', 'Eu mudei em'], ['estrela', 'Minha nota para 2026 (0 a 10)'],
  ];
  pg('', `
    <h2 class="titulo-pg">${icone('calendario', { tamanho: '12mm' })} Retrospectiva 2026</h2>
    <p class="lead">Meu nome: ____________________________ · O ano em 12 respostas.</p>
    <div class="perguntas">${perguntas.map(([ic, t]) => `<div class="perg"><b>${icone(ic === 'risada' ? 'grinning-squinting-face' : ic, { tamanho: '7mm' })} ${t}</b><i></i><i></i></div>`).join('')}</div>
  `);

  // 4 — Metas 2027
  const areas = [['coracao', 'Família e amigos', ROSA], ['dinheiro', 'Dinheiro', OURO], ['flexed-biceps', 'Saúde e corpo', '#2f8a46'], ['livros', 'Estudos e trabalho', AZUL],
    ['airplane', 'Viagens e passeios', '#2b7bc4'], ['house-with-garden', 'Casa', '#8a5a2b'], ['brilho', 'Só para mim', '#8a4fd8'], ['folded-hands', 'Fé e propósito', '#c8342b']];
  pg('', `
    <h2 class="titulo-pg">${icone('bullseye', { tamanho: '12mm' })} Metas 2027</h2>
    <p class="lead">Escreva uma meta por área. Marque o quadradinho quando conseguir!</p>
    <div class="metas">${areas.map(([ic, t, c]) => `<div class="meta" style="--c:${c}"><h3>${icone(ic, { tamanho: '8mm' })} ${t}</h3><i></i><i></i>
      <div class="ck"><span></span> Consegui! Em ____/____</div></div>`).join('')}</div>
  `);

  // 5 — Carta para o futuro + envelope
  pg('', `
    <div class="carta">
      <div class="ic">${icone('envelope', { tamanho: '16mm' })}</div>
      <h2>Querido eu de 2028,</h2>
      <p class="de">Escrevi esta carta em 31/12/2026. Só abra no próximo Réveillon!</p>
      ${'<i></i>'.repeat(15)}
    </div>
    <div class="tesoura-topo" style="margin-top:4mm">✂ Recorte a etiqueta, dobre a carta em três e cole a etiqueta para lacrar.</div>
    <div class="envelope">${icone('hourglass-done', { tamanho: '22mm' })}<div><p>Não abra antes de<br>31/12/2027!</p><small>Carta de: ______________________</small></div></div>
  `);

  // 6 — 12 cartões de desejos
  const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  pg('', `
    <div class="tesoura-topo">✂ Um desejo para cada mês de 2027. Recorte, preencha e guarde num potinho para ler a cada mês.</div>
    <div class="grade-corte" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);height:252mm">
      ${meses.map((m, i) => `<div class="peca desejo" style="--c:${[AZUL, OURO, ROSA][i % 3]}">
        <div class="n">${i + 1}</div><small>Meu desejo para ${m.toLowerCase()}</small><i></i><i></i>
      </div>`).join('')}
    </div>
  `);

  // 7 e 8 — Bingo da Virada
  const itens = [['fogos', 'Fogos'], ['clinking-glasses', 'Brinde'], ['grapes', 'Uvas'], ['relogio', 'Relógio'], ['festa', 'Festa'], ['confete', 'Confete'],
    ['balao', 'Balão'], ['brilho', 'Brilho'], ['estrela', 'Estrela'], ['crescent-moon', 'Lua'], ['sparkler', 'Estrelinha'], ['musica', 'Música'],
    ['four-leaf-clover', 'Sorte'], ['calendario', 'Calendário'], ['bolo', 'Bolo'], ['coracao', 'Amor']];
  const cartela = (n, cor) => {
    const sel = Array.from({ length: 9 }, (_, i) => itens[(n * 5 + i * 3) % itens.length]);
    return `<div class="bingo" style="--c:${cor}"><h3>BINGO</h3><div class="g">${sel.map(([ic, t]) => `<div>${icone(ic, { tamanho: '13mm' })}<span>${t}</span></div>`).join('')}</div></div>`;
  };
  pg('', `
    <h2 class="titulo-pg">${icone('game-die', { tamanho: '12mm' })} Bingo da Virada</h2>
    <p class="lead">Recorte as cartelas e as fichas da próxima página. Sorteie uma ficha por vez e marque com um grão de milho. Quem completar a cartela grita "Feliz 2027!".</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">${[0, 1, 2, 3].map(n => cartela(n, [AZUL, OURO, ROSA, AZUL][n])).join('')}</div>
  `);
  pg('', `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">${[4, 5].map(n => cartela(n, [OURO, ROSA][n - 4])).join('')}</div>
    <div class="tesoura-topo" style="margin-top:6mm">✂ Fichas de sorteio: recorte e coloque num saquinho.</div>
    <div class="grade-corte" style="grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);height:118mm">
      ${itens.map(([ic, t]) => `<div class="peca" style="gap:1mm">${icone(ic, { tamanho: '13mm' })}<span style="font:700 8pt var(--texto);color:#666">${t}</span></div>`).join('')}
    </div>
  `);

  // 9 — Previsões para 2027
  const prev = ['Alguém da família vai mudar de casa', 'Vai nascer um bebê na família', 'Alguém vai começar um curso novo', 'Vamos fazer uma viagem juntos',
    'Alguém vai aprender a cozinhar um prato novo', 'Alguém vai ganhar um bichinho de estimação', 'Alguém vai mudar o corte de cabelo', 'O time de alguém vai ser campeão',
    'Vamos fazer um churrasco surpresa', 'Alguém vai correr uma corrida de rua', 'Alguém vai cumprir TODAS as metas', 'Alguém vai chorar na ceia de 2027'];
  pg('', `
    <h2 class="titulo-pg">${icone('crystal-ball', { tamanho: '12mm' })} Previsões para 2027</h2>
    <p class="lead">Cada pessoa aposta em quem vai realizar cada previsão. No próximo Réveillon, confiram quem acertou!</p>
    <table class="prev">
      <tr><th>Previsão</th><th style="width:52mm">Quem vai ser?</th><th style="width:22mm;text-align:center">Aconteceu?</th></tr>
      ${prev.map(p => `<tr><td>${p}</td><td></td><td class="ck"></td></tr>`).join('')}
      ${'<tr><td></td><td></td><td class="ck"></td></tr>'.repeat(3)}
    </table>
  `);

  // 10 — Tags de lembrancinha
  pg('', `
    <div class="tesoura-topo">✂ Recorte, faça um furinho no círculo e amarre na lembrancinha com uma fita.</div>
    <div class="grade-corte" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);height:252mm">
      ${Array.from({ length: 12 }, (_, i) => `<div class="peca tag" style="border-top:3mm solid ${[AZUL, OURO, ROSA][i % 3]}">
        <span class="furo"></span>
        <div style="margin-top:6mm">${icone(['fogos', 'brilho', 'four-leaf-clover', 'clinking-glasses', 'estrela', 'confete'][i % 6], { tamanho: '14mm' })}</div>
        <b>Feliz 2027!</b>
        <div class="linha">Para:<i></i></div>
        <div class="linha">De:<i></i></div>
      </div>`).join('')}
    </div>
  `);

  // 11 e 12 — Contagem regressiva (10 a 1 + bandeira final)
  const cores = [AZUL, OURO, ROSA, '#2b7bc4', '#8a4fd8'];
  const bandeiras = (nums) => `
    <div class="tesoura-topo">✂ Recorte as bandeirinhas, fure os cantos de cima e passe um barbante. Pendure em ordem.</div>
    <div class="contagem" style="grid-template-rows:1fr 1fr">${nums.map((n, i) => `<div class="bandeira" style="background:${cores[i % 5]}">${typeof n === 'number' ? `<b>${n}</b>` : n}</div>`).join('')}</div>`;
  pg('', bandeiras([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]));
  pg('', bandeiras([
    `${icone('fogos', { tamanho: '18mm' })}`, '<b style="font-size:38pt">F</b>', '<b style="font-size:38pt">E</b>', '<b style="font-size:38pt">L</b>', '<b style="font-size:38pt">I</b>',
    '<b style="font-size:38pt">Z</b>', '<b style="font-size:30pt">20</b>', '<b style="font-size:30pt">27</b>', `${icone('clinking-glasses', { tamanho: '18mm' })}`, `${icone('brilho', { tamanho: '18mm' })}`,
  ]));

  // 13 e 14 — Plaquinhas para fotos
  const placa = (texto, fundo, a, b) => `<div class="placa" style="background:${fundo}">
      <div class="ic" style="top:6mm;left:8mm">${icone(a, { tamanho: '20mm' })}</div>
      <div class="ic" style="bottom:6mm;right:8mm">${icone(b, { tamanho: '20mm' })}</div>
      <p>${texto}</p>
    </div>`;
  pg('', `<div class="placas">
      ${placa('2027,<br>agora vai!', AZUL, 'fogos', 'brilho')}
      ${placa('Meta de 2027:<br>dormir mais!', ROSA, 'sleeping-face', 'estrela')}
    </div>`);
  pg('', `<div class="placas">
      ${placa('Comi as 12 uvas<br>e pulei 7 ondas!', OURO, 'grapes', 'festa')}
      ${placa('Feliz<br>Ano Novo!', '#2b7bc4', 'clinking-glasses', 'confete')}
    </div>`);

  // 15 — Mensagem final
  pg('', `
    <div style="height:252mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:${AZUL};border-radius:10mm;color:#fff;padding:20mm">
      ${icone('fogos', { tamanho: '40mm' })}
      <h2 style="font-size:46pt;margin-top:8mm">Feliz 2027!</h2>
      <p style="font:700 15pt/1.5 var(--texto);margin-top:6mm;opacity:.95">Que o ano novo venha cheio de saúde, conquistas<br>e muitos momentos com quem a gente ama.</p>
      <p style="font:700 11pt var(--texto);margin-top:12mm;color:#ffe2a0">Com carinho, Loja do Kiwi 💚</p>
    </div>
  `);

  return out;
}
