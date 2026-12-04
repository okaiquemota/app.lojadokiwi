// Kit Ceia de Natal: mesa posta, jogos e lembranças para a noite de Natal.
import { rodape, LOGO_SVG } from '../../lib/render.mjs';
import { icone, CREDITOS } from '../../lib/icones.mjs';

export const info = {
  id: 'kit-ceia-de-natal',
  arquivo: 'kit-ceia-de-natal-loja-do-kiwi',
  ordem: 12,
  nome: 'Kit Ceia de Natal',
  subtitulo: 'Mesa Posta, Jogos e Lembranças',
  categoria: 'festas',
  categoriaNome: 'Festas e Eventos',
  preco: 12.90,
  imagemAlt: 'Páginas do Kit Ceia de Natal: cardápio, marcadores de lugar, cartas de conversa e bingo da ceia',
  descricao: 'Kit para deixar a ceia de Natal mais bonita e animada: cardápio para preencher, marcadores de lugar, plaquinhas de comida, cartas de conversa, bingo da ceia, cartões de gratidão, tags de lembrancinha e checklist do anfitrião.',
  descricaoDetalhada: 'Transforme a ceia em um momento que a família vai lembrar. O kit tem tudo para a mesa posta (cardápio, marcadores de lugar e plaquinhas para identificar os pratos), brincadeiras que juntam avós, adultos e crianças (cartas de conversa e bingo da ceia), cartões de gratidão para ler antes do brinde e tags para as lembrancinhas. E o checklist do anfitrião ajuda a organizar as compras e o preparo, do dia 22 até a hora de servir.',
  itens: [
    'Cardápio da ceia para preencher (2 modelos)',
    '12 marcadores de lugar para dobrar',
    '12 plaquinhas para identificar os pratos',
    '36 cartas de conversa para a mesa',
    'Bingo da Ceia: 6 cartelas e fichas de sorteio',
    '8 cartões de gratidão para ler antes do brinde',
    '12 tags de lembrancinha "Feliz Natal"',
    'Checklist do anfitrião (compras e preparo)',
    '2 plaquinhas para fotos',
  ],
  idealPara: [
    'Quem vai receber a família na noite de Natal',
    'Ceias com crianças, avós e muita gente na mesa',
    'Confraternizações de igreja, escola e empresa',
    'Quem quer uma mesa bonita gastando pouco',
  ],
  observacoes: [
    'Para marcadores, plaquinhas e tags, prefira papel 180 g.',
  ],
  capa: {
    cor: '#9b1c2e', corClara: '#e0606f',
    topo: 'PDF PARA IMPRIMIR',
    titulo: 'Kit Ceia<br><em>de Natal</em>',
    sub: 'Mesa posta, jogos e lembranças',
    folhas: [4, 6, 8],
  },
  galeria: [3, 4, 6, 8, 12],
};

const VINHO = '#9b1c2e', VERDE = '#2f6b3a', OURO = '#c9971a', CREME = '#fffaf0', BORDA = '#ecdcc4';

export const css = `
  .pagina { background: ${CREME}; }
  .em-linha { vertical-align: -0.2em; }
  .creditos { position: absolute; left: 15mm; right: 15mm; bottom: 13mm; font-size: 7pt; color: #aaa; }
  .titulo-pg { font-size: 26pt; color: ${VINHO}; display: flex; align-items: center; gap: 4mm; }
  .titulo-pg + .lead { font-size: 11.5pt; color: #555; margin: 2mm 0 6mm; line-height: 1.45; }
  .tesoura-topo { font: 600 8pt var(--texto); color: #9a8a7a; margin-bottom: 2mm; }
  .grade-corte { display: grid; }
  .peca { border: 1px dashed #c4b2a0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 4mm; background: #fff; }

  .capa-int { display: flex; flex-direction: column; align-items: center; text-align: center;
    background: radial-gradient(circle at 50% 0%, #f9dde0 0%, ${CREME} 60%); }
  .capa-int .logo-loja { height: 11mm; width: auto; margin-top: 4mm; }
  .capa-int h1 { font-size: 60pt; color: ${VINHO}; margin-top: 18mm; line-height: .95; }
  .capa-int h1 span { display: block; color: ${VERDE}; font-size: 70pt; }
  .capa-int .sub { font: 700 16pt var(--texto); color: #555; margin-top: 7mm; }
  .capa-int .icones { display: flex; gap: 6mm; margin-top: 16mm; }
  .capa-int .conteudo { margin-top: 16mm; display: grid; grid-template-columns: repeat(2, 1fr); gap: 3mm 12mm; text-align: left; font: 700 11.5pt var(--texto); color: #444; }
  .capa-int .conteudo li { list-style: none; display: flex; gap: 2.5mm; align-items: center; }
  .capa-int .conteudo li::before { content: '✓'; color: #fff; background: ${VERDE}; width: 5.5mm; height: 5.5mm; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 8pt; flex: 0 0 auto; }

  .passos { display: grid; gap: 4mm; }
  .passo { display: flex; gap: 5mm; align-items: flex-start; background: #fff; border-radius: 5mm; padding: 5mm 6mm; border: 1.2px solid ${BORDA}; }
  .passo .n { flex: 0 0 12mm; height: 12mm; border-radius: 50%; background: ${VINHO}; color: #fff; font: 700 17pt/12mm var(--titulo); text-align: center; }
  .passo h3 { font-size: 14pt; color: #333; margin-bottom: 1mm; }
  .passo p { font-size: 10.5pt; line-height: 1.45; color: #555; }
  .dica-box { margin-top: 6mm; background: #fff1c9; border-radius: 5mm; padding: 5mm 6mm; font-size: 10.5pt; line-height: 1.5; }

  .cardapio { height: 100%; background: #fff; border-radius: 6mm; border: 1.5mm solid var(--c); outline: 0.6mm solid var(--c); outline-offset: -4.5mm;
    padding: 18mm 20mm; display: flex; flex-direction: column; align-items: center; text-align: center; position: relative; }
  .cardapio .ic { position: absolute; }
  .cardapio h2 { font-size: 44pt; color: var(--c); margin-top: 4mm; }
  .cardapio .data { font: 700 13pt var(--texto); color: #777; letter-spacing: .2em; text-transform: uppercase; margin-top: 3mm; }
  .cardapio .sec { width: 100%; margin-top: 9mm; }
  .cardapio .sec b { display: block; font: 600 17pt var(--titulo); color: ${OURO}; margin-bottom: 2mm; }
  .cardapio .sec i { display: block; border-bottom: 1.3px dotted #b9a68c; height: 10mm; margin: 0 8mm; }
  .cardapio .orn { color: ${OURO}; font-size: 14pt; letter-spacing: .6em; margin-top: 8mm; }

  .marcador { padding: 0; justify-content: stretch; }
  .marcador .meia { flex: 1; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2mm; }
  .marcador .meia.topo { transform: rotate(180deg); border-bottom: 1px dashed #d8c7b0; }
  .marcador .nm { width: 75%; border-bottom: 1.4px solid #bbb; height: 9mm; }
  .marcador small { font: 800 7.5pt var(--texto); letter-spacing: .14em; text-transform: uppercase; color: ${VERDE}; }

  .prato { gap: 2mm; position: relative; }
  .prato .nm { width: 80%; border-bottom: 1.4px solid #bbb; height: 9mm; }
  .prato small { font: 800 7.5pt var(--texto); letter-spacing: .14em; text-transform: uppercase; color: ${VINHO}; }
  .prato .tags { display: flex; gap: 1.5mm; margin-top: 1.5mm; }
  .prato .tags span { font: 700 6.8pt var(--texto); color: #777; border: 1px solid #ddd; border-radius: 99px; padding: .6mm 2mm; }

  .carta { gap: 3mm; padding: 6mm; }
  .carta p { font: 700 12pt/1.3 var(--texto); color: #333; }
  .carta small { font: 800 7pt var(--texto); letter-spacing: .14em; text-transform: uppercase; }

  .bingo { background: #fff; border-radius: 5mm; border: 1.2px solid ${BORDA}; padding: 4mm; }
  .bingo h3 { background: var(--c); color: #fff; border-radius: 3mm; text-align: center; font-size: 13pt; letter-spacing: .3em; padding: 2mm 0; }
  .bingo .g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2mm; margin-top: 3mm; }
  .bingo .g div { aspect-ratio: 1; border-radius: 2.5mm; background: #fbf6ec; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .5mm; }
  .bingo .g span { font: 700 6.5pt var(--texto); color: #777; }

  .gratidao { gap: 3mm; padding: 8mm 9mm; align-items: stretch; text-align: left; }
  .gratidao h3 { font-size: 17pt; color: ${VERDE}; display: flex; gap: 2mm; align-items: center; }
  .gratidao .p { font: 700 10pt var(--texto); color: #555; }
  .gratidao .p i { display: block; border-bottom: 1.3px solid #c9b8a6; height: 7mm; }

  .tag { position: relative; gap: 1.5mm; }
  .tag .furo { position: absolute; top: 4mm; width: 5mm; height: 5mm; border-radius: 50%; border: 1.3px solid #bbb; background: ${CREME}; }
  .tag b { font: 600 17pt var(--titulo); color: ${VINHO}; }
  .tag .linha { width: 80%; display: flex; gap: 2mm; align-items: flex-end; font: 700 9.5pt var(--texto); color: #555; }
  .tag .linha i { flex: 1; border-bottom: 1.3px solid #bbb; height: 6mm; }

  .check { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
  .bloco { background: #fff; border-radius: 5mm; padding: 5mm 6mm; border: 1.2px solid ${BORDA}; }
  .bloco h3 { font-size: 14pt; color: ${VINHO}; display: flex; gap: 2mm; align-items: center; margin-bottom: 2mm; }
  .bloco li { list-style: none; font-size: 10pt; color: #444; display: flex; gap: 2mm; align-items: flex-start; padding: 1.2mm 0; border-bottom: 1px solid #f3eadb; line-height: 1.35; }
  .bloco li::before { content: ''; flex: 0 0 4mm; height: 4mm; border: 1.3px solid #c9b8a6; border-radius: 1mm; margin-top: .4mm; }
  .bloco li.vazio { height: 7.2mm; }

  .placas { display: grid; grid-template-rows: 1fr 1fr; gap: 8mm; height: 252mm; }
  .placa { border-radius: 10mm; display: flex; align-items: center; justify-content: center; text-align: center; padding: 10mm; position: relative; }
  .placa p { font: 700 36pt/1.08 var(--titulo); color: #fff; text-shadow: 0 1mm 0 rgba(0,0,0,.12); }
  .placa .ic { position: absolute; }
`;

export function paginas() {
  const out = [];
  const total = 14;
  const pg = (classe, conteudo, comRodape = true) => {
    out.push(`<section class="pagina ${classe}">${conteudo}${comRodape ? rodape(`${out.length + 1}/${total}`) : ''}</section>`);
  };

  // 1 — Capa interna
  pg('capa-int', `
    ${LOGO_SVG}
    <h1>Kit Ceia <span>de Natal</span></h1>
    <p class="sub">Mesa bonita, conversa boa e a família reunida</p>
    <div class="icones">${['arvore', 'turkey', 'vela', 'presente', 'clinking-glasses'].map(n => icone(n, { tamanho: '24mm' })).join('')}</div>
    <ul class="conteudo">
      <li>Cardápio para preencher</li><li>Marcadores de lugar</li>
      <li>Plaquinhas dos pratos</li><li>36 cartas de conversa</li>
      <li>Bingo da Ceia</li><li>Cartões de gratidão</li>
      <li>Tags de lembrancinha</li><li>Checklist do anfitrião</li>
      <li>Plaquinhas para fotos</li><li>Uma noite inesquecível</li>
    </ul>
  `, false);

  // 2 — Como usar
  pg('', `
    <h2 class="titulo-pg">Como usar o kit</h2>
    <p class="lead">Imprima só o que for usar. Papel sulfite comum serve para tudo; para marcadores, plaquinhas e tags, um papel mais grosso (180 g) fica mais bonito e para em pé.</p>
    <div class="passos">
      ${[
        ['Organize com o checklist', 'Comece pela página 13: lista de compras e o que fazer do dia 22 até a hora de servir. Divida as tarefas com a família.'],
        ['Monte a mesa', 'Preencha o cardápio, escreva o nome de cada convidado nos marcadores e identifique os pratos com as plaquinhas (com aviso de "sem glúten", "sem lactose" ou "vegetariano").'],
        ['Anime a espera', 'Enquanto a comida não sai, distribua as cartas de conversa ou jogue o Bingo da Ceia com as crianças.'],
        ['Brinde com gratidão', 'Antes da meia-noite, cada pessoa lê o seu cartão de gratidão. É o momento mais bonito da noite.'],
        ['Registre e presenteie', 'Use as plaquinhas nas fotos e entregue as lembrancinhas com as tags na saída.'],
      ].map(([t, p], i) => `<div class="passo"><div class="n">${i + 1}</div><div><h3>${t}</h3><p>${p}</p></div></div>`).join('')}
    </div>
    <div class="dica-box"><b>Dica:</b> coloque o marcador de lugar das crianças ao lado dos avós. As cartas de conversa rendem histórias que ninguém tinha ouvido ainda.</div>
    <p class="creditos">${CREDITOS}</p>
  `);

  // 3 e 4 — Cardápios
  const cardapio = (cor, a, b) => `<div class="cardapio" style="--c:${cor}">
      <div class="ic" style="top:8mm;left:8mm">${icone(a, { tamanho: '20mm' })}</div>
      <div class="ic" style="top:8mm;right:8mm">${icone(b, { tamanho: '20mm' })}</div>
      <h2>Ceia de Natal</h2>
      <p class="data">Cardápio · 24 de dezembro</p>
      ${[['Entradas', 2], ['Pratos principais', 3], ['Acompanhamentos', 3], ['Sobremesas', 2], ['Bebidas', 1]]
        .map(([t, n]) => `<div class="sec"><b>${t}</b>${'<i></i>'.repeat(n)}</div>`).join('')}
      <p class="orn">✦ ✦ ✦</p>
    </div>`;
  pg('', cardapio(VINHO, 'arvore', 'vela'));
  pg('', cardapio(VERDE, 'sino', 'estrela'));

  // 5 — Marcadores de lugar (12, dobráveis)
  const ics = ['estrela', 'arvore', 'sino', 'presente', 'vela', 'floco'];
  pg('', `
    <div class="tesoura-topo">✂ Recorte nas linhas tracejadas e dobre ao meio na linha do centro. O nome fica dos dois lados.</div>
    <div class="grade-corte" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);height:252mm">
      ${Array.from({ length: 12 }, (_, i) => {
        const lado = `<div class="meia${'%'}">${icone(ics[i % ics.length], { tamanho: '11mm' })}<small>Seu lugar</small><div class="nm"></div></div>`;
        return `<div class="peca marcador">${lado.replace('%', ' topo')}${lado.replace('%', '')}</div>`;
      }).join('')}
    </div>
  `);

  // 6 — Plaquinhas dos pratos (12)
  const icsPrato = ['turkey', 'poultry-leg', 'green-salad', 'shallow-pan-of-food', 'bread', 'pie', 'shortcake', 'pot-of-food', 'wine-glass', 'grapes', 'cooking', 'chocolate'];
  pg('', `
    <div class="tesoura-topo">✂ Escreva o nome do prato e marque o que se aplica. Dobre a aba de trás para a plaquinha ficar em pé.</div>
    <div class="grade-corte" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);height:252mm">
      ${icsPrato.map((ic, i) => `<div class="peca prato" style="border-top:3mm solid ${[VINHO, VERDE, OURO][i % 3]}">
        ${icone(ic, { tamanho: '15mm' })}<small>No cardápio</small><div class="nm"></div>
        <div class="tags"><span>☐ sem glúten</span><span>☐ sem lactose</span><span>☐ veg</span></div>
      </div>`).join('')}
    </div>
  `);

  // 7 e 8 — Cartas de conversa (36)
  const perguntas = [
    'Qual foi o Natal mais engraçado da sua vida?', 'Que presente você nunca esqueceu?', 'Qual comida de Natal não pode faltar na mesa?',
    'O que você mais gostava no Natal quando era criança?', 'Se pudesse passar o Natal em qualquer lugar, onde seria?', 'Qual foi a melhor notícia do seu ano?',
    'Quem da família cozinha melhor? E qual é o prato?', 'Que música te lembra o Natal?', 'Qual tradição da família você quer manter para sempre?',
    'Conte uma coisa que você aprendeu este ano.', 'Que presente você daria para cada pessoa da mesa?', 'Qual foi o momento mais feliz do seu ano?',
    'Que história engraçada da família todo mundo conta?', 'O que você quer aprender no ano que vem?', 'Qual o filme de Natal favorito da casa?',
    'Se você fosse um enfeite de Natal, qual seria?', 'Quem foi a pessoa que mais te ajudou este ano?', 'Qual cheiro te lembra a casa da sua avó?',
    'Que lugar você visitou este ano e indicaria?', 'Qual foi a sua maior conquista do ano?', 'Que apelido você já teve na família?',
    'Se o Papai Noel te desse um superpoder, qual seria?', 'Qual sobremesa você comeria agora mesmo?', 'O que te faz sorrir sem motivo?',
    'Que conselho você daria para você mesmo no começo do ano?', 'Qual brincadeira de infância você ainda brincaria?', 'Quem aqui te conhece há mais tempo?',
    'Que gentileza alguém fez por você este ano?', 'Qual seria o nome da nossa família se fosse uma banda?', 'O que você agradece hoje?',
    'Qual foi o presente mais estranho que você já ganhou?', 'Que viagem você quer fazer em família?', 'Imite o jeito de alguém da mesa (com carinho!).',
    'Qual foi a sua comida favorita deste ano?', 'O que te deixa com espírito natalino?', 'Que desejo você tem para a nossa família?',
  ];
  for (let p = 0; p < 2; p++) {
    pg('', `
      <div class="tesoura-topo">✂ Recorte, embaralhe e deixe as cartas no centro da mesa. Cada pessoa tira uma e responde.</div>
      <div class="grade-corte" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(6,1fr);height:252mm">
        ${perguntas.slice(p * 18, p * 18 + 18).map((q, i) => {
          const cor = [VINHO, VERDE, OURO][(i + p) % 3];
          return `<div class="peca carta" style="border-left:3mm solid ${cor}"><small style="color:${cor}">Conversa de Natal</small><p>${q}</p></div>`;
        }).join('')}
      </div>
    `);
  }

  // 9 e 10 — Bingo da Ceia (6 cartelas) + fichas
  const itensBingo = [['arvore', 'Árvore'], ['presente', 'Presente'], ['vela', 'Vela'], ['sino', 'Sino'], ['estrela', 'Estrela'], ['turkey', 'Peru'],
    ['papai-noel', 'Noel'], ['rena', 'Rena'], ['biscoito', 'Biscoito'], ['floco', 'Floco'], ['meia', 'Meia'], ['anjo', 'Anjo'],
    ['clinking-glasses', 'Brinde'], ['boneco-neve', 'Boneco'], ['laco', 'Laço'], ['pie', 'Torta']];
  const cartela = (n, cor) => {
    const sel = Array.from({ length: 9 }, (_, i) => itensBingo[(n * 5 + i * 3) % itensBingo.length]);
    return `<div class="bingo" style="--c:${cor}"><h3>BINGO</h3><div class="g">${sel.map(([ic, t]) => `<div>${icone(ic, { tamanho: '13mm' })}<span>${t}</span></div>`).join('')}</div></div>`;
  };
  pg('', `
    <h2 class="titulo-pg">${icone('game-die', { tamanho: '12mm' })} Bingo da Ceia</h2>
    <p class="lead">Recorte as cartelas e as fichas da próxima página. Sorteie uma ficha por vez: quem tiver o desenho marca com um grão de milho ou feijão. Quem completar a cartela grita "Feliz Natal!".</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">
      ${[0, 1, 2, 3].map(n => cartela(n, [VINHO, VERDE, OURO, VINHO][n])).join('')}
    </div>
  `);
  pg('', `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6mm">${[4, 5].map(n => cartela(n, [VERDE, OURO][n - 4])).join('')}</div>
    <div class="tesoura-topo" style="margin-top:6mm">✂ Fichas de sorteio: recorte e coloque num saquinho.</div>
    <div class="grade-corte" style="grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);height:118mm">
      ${itensBingo.map(([ic, t]) => `<div class="peca" style="gap:1mm">${icone(ic, { tamanho: '13mm' })}<span style="font:700 8pt var(--texto);color:#666">${t}</span></div>`).join('')}
    </div>
  `);

  // 11 — Cartões de gratidão (8)
  pg('', `
    <div class="tesoura-topo">✂ Entregue um cartão para cada pessoa antes da ceia. Na hora do brinde, cada um lê o seu.</div>
    <div class="grade-corte" style="grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr);height:252mm">
      ${['estrela', 'coracao', 'vela', 'pomba', 'arvore', 'brilho', 'sino', 'folded-hands'].map(ic => `<div class="peca gratidao">
        <h3>${icone(ic, { tamanho: '10mm' })} Neste Natal, eu agradeço</h3>
        <div class="p">por...<i></i><i></i></div>
        <div class="p">e desejo para nós...<i></i></div>
      </div>`).join('')}
    </div>
  `);

  // 12 — Tags de lembrancinha (12)
  pg('', `
    <div class="tesoura-topo">✂ Recorte, faça um furinho no círculo e amarre na lembrancinha com uma fita.</div>
    <div class="grade-corte" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);height:252mm">
      ${Array.from({ length: 12 }, (_, i) => `<div class="peca tag" style="border-top:3mm solid ${[VINHO, VERDE, OURO][i % 3]}">
        <span class="furo"></span>
        <div style="margin-top:6mm">${icone(['biscoito', 'presente', 'arvore', 'estrela', 'chocolate-quente', 'laco'][i % 6], { tamanho: '14mm' })}</div>
        <b>Feliz Natal!</b>
        <div class="linha">Para:<i></i></div>
        <div class="linha">Com carinho,<i></i></div>
      </div>`).join('')}
    </div>
  `);

  // 13 — Checklist do anfitrião
  pg('', `
    <h2 class="titulo-pg">${icone('prancheta', { tamanho: '12mm' })} Checklist do anfitrião</h2>
    <p class="lead">Marque o que já foi feito e escreva quem ficou com cada tarefa.</p>
    <div class="check">
      <div class="bloco"><h3>${icone('sacolas', { tamanho: '8mm' })} Compras</h3><ul>
        ${['Carnes e prato principal', 'Arroz, farofa e acompanhamentos', 'Frutas e castanhas', 'Bebidas e gelo', 'Ingredientes da sobremesa', 'Guardanapos, velas e descartáveis'].map(t => `<li>${t}</li>`).join('')}
        <li class="vazio"></li><li class="vazio"></li></ul></div>
      <div class="bloco"><h3>${icone('calendario', { tamanho: '8mm' })} Dia 22 e 23</h3><ul>
        ${['Confirmar quantas pessoas vêm', 'Descongelar as carnes na geladeira', 'Fazer as sobremesas geladas', 'Imprimir e recortar o kit', 'Separar louças e travessas', 'Combinar quem leva o quê'].map(t => `<li>${t}</li>`).join('')}
        <li class="vazio"></li><li class="vazio"></li></ul></div>
      <div class="bloco"><h3>${icone('cooking', { tamanho: '8mm' })} Dia 24 de manhã</h3><ul>
        ${['Temperar e assar o prato principal', 'Preparar os acompanhamentos', 'Gelar as bebidas', 'Arrumar a mesa e os marcadores', 'Colocar as plaquinhas nos pratos'].map(t => `<li>${t}</li>`).join('')}
        <li class="vazio"></li><li class="vazio"></li></ul></div>
      <div class="bloco"><h3>${icone('vela', { tamanho: '8mm' })} Na hora da ceia</h3><ul>
        ${['Acender as velas', 'Distribuir os cartões de gratidão', 'Separar as cartas e o bingo', 'Deixar as lembrancinhas na saída', 'Tirar a foto da família!'].map(t => `<li>${t}</li>`).join('')}
        <li class="vazio"></li><li class="vazio"></li></ul></div>
    </div>
  `);

  // 14 — Plaquinhas para fotos
  const placa = (texto, fundo, a, b) => `<div class="placa" style="background:${fundo}">
      <div class="ic" style="top:6mm;left:8mm">${icone(a, { tamanho: '20mm' })}</div>
      <div class="ic" style="bottom:6mm;right:8mm">${icone(b, { tamanho: '20mm' })}</div>
      <p>${texto}</p>
    </div>`;
  pg('', `<div class="placas">
      ${placa('Família reunida,<br>coração feliz!', VINHO, 'arvore', 'coracao')}
      ${placa('Eu vim só<br>pela farofa!', VERDE, 'turkey', 'segredo')}
    </div>`);

  return out;
}
