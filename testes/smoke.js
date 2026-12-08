/* Smoke dos cinco módulos no Chromium, por file://.
   É o único teste que exercita o que só existe no navegador: o campo de
   digitação (foco e cursor), os onclick do HTML, o fundo decorativo fora do
   #app e, sobretudo, ERRO DE JS — foi assim que se descobriu que uma rodada
   nova do módulo da conversa havia perdido o getConvPracticeForCategory().

   O erro de certificado do Google Fonts é do proxy do ambiente e é ignorado. */
const { chromium } = require("/opt/node22/lib/node_modules/playwright");
const { carregar, criarPlacar, RAIZ } = require("./comum.js");
const A = carregar();
const p = criarPlacar("SMOKE DOS CINCO MÓDULOS");

(async () => {
  const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const errosJs = [];
  page.on("pageerror", e => errosJs.push(String(e)));
  page.on("console", m => {
    if (m.type() === "error" && !/net::ERR|certificate|fonts\.googleapis|favicon/i.test(m.text())) errosJs.push(m.text());
  });
  await page.goto("file://" + RAIZ + "/index.html");

  /* Na última questão o botão deixa de ser "Next" e passa a ser "See results" —
     um laço que só procura "Next" para na penúltima tela e nunca chega ao
     resultado (e aí o "%" do progresso ainda casa, o que esconde a falha). */
  /* O typo precisa ser um que o corretor realmente dê como "quase": dobrar a
     primeira letra às vezes cai num cartão curto e o veredito muda, e aí o
     teste falhava por causa do próprio teste. Então a mexida é escolhida
     consultando o corretor, que é a mesma função que a tela usa. */
  function typoQuase(card) {
    const letras = card.en.split("");
    for (let i = 0; i < letras.length; i++) {
      if (!/[a-z]/i.test(letras[i])) continue;
      const cand = card.en.slice(0, i) + letras[i] + card.en.slice(i);
      if (A.gradeTransAnswer(card, cand).level === "quase") return cand;
    }
    return null;
  }

  async function avancar() {
    for (const rotulo of ["Next", "See results", "See the results", "Finish"]) {
      const b = page.locator(`button:has-text('${rotulo}')`);
      if (await b.count()) { await b.first().click(); await page.waitForTimeout(40); return true; }
    }
    return false;
  }

  /* ---- a tela inicial tem os três cards e o fundo decorativo ---- */
  p.ok((await page.locator(".module-card").count()) === 5, "a tela inicial mostra os cinco módulos");
  p.ok((await page.locator(".backdrop").count()) === 1, "o fundo decorativo está no ar");
  p.ok((await page.locator("#bg-stars > div").count()) > 0, "initBackdrop() preencheu as estrelas");

  /* ================= Módulo 01: teste A1-A2 ================= */
  await page.click("button:has-text('Take the test')");
  await page.waitForSelector(".q-prompt");
  let n = 0;
  for (;;) {
    if (!(await page.evaluate(() => state.view === "test"))) break;
    const opcoes = page.locator(".option");
    if (!(await opcoes.count())) break;
    await opcoes.first().click();
    n++;
    if (!(await avancar())) break;
  }
  p.ok(n === A.TEST_QUESTIONS.length, `o teste respondeu as ${A.TEST_QUESTIONS.length} questões (respondeu ${n})`);
  await page.waitForTimeout(200);
  p.ok(await page.evaluate(() => state.view === "results"), "o teste chegou na tela de resultado");
  /* prática dirigida do módulo 01 */
  const atalho = page.locator("button:has-text('Practise')");
  if (await atalho.count()) {
    await atalho.first().click();
    await page.waitForTimeout(150);
    p.ok((await page.locator(".option").count()) > 0, "a prática dirigida do teste abriu com exercício");
  }

  /* ================= Módulo 02: erros da conversa ================= */
  await page.goto("file://" + RAIZ + "/index.html");
  await page.click(".module-card:nth-of-type(2) .module-link");
  await page.waitForSelector(".q-prompt");
  let respondidas = 0;
  for (;;) {
    /* a questão corrente sai do próprio state: responder por posição caía em
       questão aleatória, porque startConvTest() embaralha o banco */
    const q = await page.evaluate(() => {
      if (state.view !== "convTest") return null;     // já saiu para o resultado
      const atual = state.convTestQuestions[state.convTestIndex];
      return atual ? { id: atual.id, kind: atual.kind, answer: atual.answer, correct: atual.correct } : null;
    });
    if (!q) break;
    /* a PRIMEIRA sai errada de propósito: com 100% a tela de resultado não
       oferece a prática dirigida, e é justamente ela que já quebrou */
    const errarEssa = respondidas === 0;
    if (q.kind === "write") {
      await page.fill("#conv-input", errarEssa ? "something else entirely" : q.answer);
      await page.click("button:has-text('Check')");
    } else {
      const i = errarEssa ? (q.correct + 1) % 4 : q.correct;
      await page.locator(".option").nth(i).click();
    }
    respondidas++;
    await page.waitForTimeout(30);
    if (!(await avancar())) break;
  }
  p.ok(respondidas === A.CONV_TEST_QUESTIONS.length,
       `a revisão da conversa respondeu as ${A.CONV_TEST_QUESTIONS.length} questões (respondeu ${respondidas})`);
  await page.waitForTimeout(200);
  const resConv = await page.locator("#app").innerText();
  p.ok(await page.evaluate(() => state.view === "convResults"), "a conversa chegou na tela de resultado");
  p.nota("conversa: " + (resConv.match(/(\d+)%/) || [])[1] + "% na tela de resultado");
  /* prática dirigida: é a tela que já quebrou por falta do helper */
  const botaoPratica = page.locator("button:has-text('Practise patterns')");
  p.ok((await botaoPratica.count()) > 0, "a tela de resultado oferece a prática dirigida");
  if (await botaoPratica.count()) {
    await botaoPratica.first().click();
    await page.waitForTimeout(200);
    const tela = await page.locator("#app").innerText();
    p.ok(/Exercise|exercise|\d+ of \d+/.test(tela) || (await page.locator("#conv-input").count()) > 0,
         "a prática dirigida da conversa abriu (getConvPracticeForCategory existe)");
  }

  /* ================= Módulo 03: do português para o inglês ================= */
  await page.goto("file://" + RAIZ + "/index.html");
  await page.click("button:has-text('Translate sentences')");
  await page.waitForSelector(".unit-grid");
  const cards = await page.locator(".unit-grid .module-card").count();
  p.ok(cards === 15, `a grade mostra as 15 unidades (achei ${cards})`);
  const comLink = await page.locator(".unit-grid .module-card .module-link").count();
  const carregadas = Object.keys(A.TRANS_UNITS).filter(u => A.getTransDecksForUnit(u).length).length;
  p.ok(comLink === carregadas, `só as ${carregadas} unidades carregadas têm link (achei ${comLink})`);
  p.ok((await page.locator(".unit-grid .module-card.empty").count()) === 15 - carregadas,
       `as outras ${15 - carregadas} aparecem como "No decks yet"`);

  /* a unidade abre na tela de escolha de decks; o deck é escolhido pelo
     rótulo, e o alvo precisa de ao menos 5 cartões para caber acerto, typo,
     autoavaliação e "não lembro" na mesma rodada */
  const todas = Object.keys(A.TRANS_UNITS).filter(u => A.getTransDecksForUnit(u).length);
  const unidadeAlvo = todas[0];
  await page.click(`.unit-grid .module-card:not(.empty):nth-of-type(1) .module-link`);
  await page.waitForSelector(".trans-deck-list");
  const nomes = await page.locator(".trans-deck-name").allTextContents();
  p.ok(nomes.length > 0, "a tela de decks lista os decks da unidade");
  /* o deck precisa de pelo menos 5 cartões para caber acerto, typo,
     autoavaliação e "não lembro" na mesma rodada */
  const deckAlvo = Object.keys(A.TRANS_DECKS)
    .filter(k => A.TRANS_DECKS[k].unit === unidadeAlvo && A.getTransCardsForDeck(k).length >= 5)[0];
  const rotuloAlvo = A.TRANS_DECKS[deckAlvo].label;
  const iAlvo = nomes.findIndex(x => x.indexOf(rotuloAlvo) !== -1);
  p.ok(iAlvo >= 0, `o deck ${rotuloAlvo} está na lista da ${unidadeAlvo}`);
  await page.locator(".trans-deck-option").nth(iAlvo).click();
  /* O seletor precisa da classe: ":has-text" casa por SUBSTRING, e um rótulo
     de deck pode conter a palavra ("Stop and start, and what to show", na
     Unit 4). Sem a classe, o clique caía no deck em vez do botão, e o teste
     falhava com timeout no campo de digitação — por culpa do teste. */
  await page.click("button.btn.block:has-text('Start')");
  await page.waitForSelector("#trans-input");
  const quantos = await page.evaluate(() => state.transCards.length);

  /* um acerto, um typo, uma resposta diferente (com autoavaliação) e um "não lembro" */
  const porPt = {};
  A.TRANS_CARDS.forEach(c => porPt[c.pt.trim()] = c);
  /* Os quatro vereditos por POSIÇÃO, não por bandeira: a tela de "So close"
     também oferece o "My answer is also correct", então decidir pelo que está
     escrito fazia um passo comer o outro e o "não lembro" nunca rodava. */
  for (let i = 0; i < quantos; i++) {
    if (!(await page.evaluate(() => state.view === "transRound"))) break;
    await page.waitForSelector("#trans-input");
    const pt = (await page.locator(".q-prompt").first().innerText()).trim();
    const card = porPt[pt];
    if (!card) { p.ok(false, `o enunciado da tela não casa com nenhum cartão: "${pt}"`); break; }
    if (i === 0) {                       // typo de uma letra: tem de virar "quase"
      const comTypo = typoQuase(card);
      p.ok(!!comTypo, `${card.id}: não achei uma mexida de uma letra que dê "quase"`);
      await page.fill("#trans-input", comTypo || card.en);
      await page.click("button:has-text('Check')");
      await page.waitForTimeout(80);
    } else if (i === 1) {                // resposta diferente + autoavaliação
      await page.fill("#trans-input", "Something completely different here.");
      await page.click("button:has-text('Check')");
      await page.waitForTimeout(80);
      const auto = page.locator("button:has-text('My answer is also correct')");
      p.ok((await auto.count()) > 0, "a resposta diferente oferece a autoavaliação");
      if (await auto.count()) { await auto.first().click(); await page.waitForTimeout(60); }
    } else if (i === 2) {                // não lembro
      await page.click("button:has-text(\"I don’t remember\")");
      await page.waitForTimeout(80);
    } else {                             // resposta exata
      await page.fill("#trans-input", card.en);
      await page.click("button:has-text('Check')");
      await page.waitForTimeout(80);
    }
    if (!(await avancar())) break;
  }
  await page.waitForTimeout(250);
  p.ok(await page.evaluate(() => state.view === "transResults"), "a rodada de tradução chegou na tela de resultado");

  /* os vereditos saem do state, não do texto da tela */
  const notas = await page.evaluate(() => Object.keys(state.transGrades).map(k => state.transGrades[k]));
  const conta = n => notas.filter(x => x === n).length;
  p.ok(conta("quase") === 1, `o typo virou "quase" (notas: ${notas.join(", ")})`);
  p.ok(conta("aceitoManual") === 1, `a autoavaliação virou "aceitoManual" (notas: ${notas.join(", ")})`);
  p.ok(conta("naoLembro") === 1, `o "I don’t remember" virou "naoLembro" (notas: ${notas.join(", ")})`);
  p.ok(conta("certo") === quantos - 3, `os outros ${quantos - 3} cartões saíram "certo" (notas: ${notas.join(", ")})`);
  p.nota(`rodada de ${quantos} cartões: ${notas.join(", ")}`);
  const resTrans = await page.locator("#app").innerText();
  const mostrado = (resTrans.match(/(\d+)%/) || [])[1];
  const esperado = String(Math.round(((quantos - 1) / quantos) * 100));
  p.ok(mostrado === esperado,
       `resultado ${esperado}% — ${quantos - 1} de ${quantos} (typo e autoavaliação contam, "não lembro" não) — achei ${mostrado}%`);
  /* o histórico por deck foi gravado */
  const gravado = await page.evaluate(() => localStorage.getItem(TRANS_STORAGE_KEY));
  p.ok(!!gravado && /decks/.test(gravado), "o histórico por deck foi gravado no localStorage");
  /* e a tela de decks mostra a porcentagem */
  await page.click("button:has-text('Back')");
  await page.waitForTimeout(150);
  const telaDecks = await page.locator("#app").innerText();
  p.ok(/%/.test(telaDecks) || (await page.locator(".trans-deck-score").count()) > 0,
       "a tela de decks mostra a porcentagem por deck");


  /* ================= Módulo 04: entrevista ================= */
  /* Cada pergunta é uma unidade e cada bloco dela é praticado como um deck:
     escolhe a pergunta, escolhe o bloco, pratica, vê a nota, escolhe o próximo.
     O que só quebra no navegador: as duas telas de escolha responderem ao
     clique, o <textarea> sobreviver a um render() (o modal de saída reescreve
     o #app) e o diff aparecer. */
  await page.goto("file://" + RAIZ + "/index.html");
  await page.click("button:has-text('Practice your answer')");
  await page.waitForSelector(".unit-grid");
  const perguntasApp = A.getInterviewRound();
  p.ok((await page.locator(".unit-grid .module-card").count()) === A.INTERVIEW_QUESTIONS.length,
       `a grade mostra as ${A.INTERVIEW_QUESTIONS.length} perguntas`);
  p.ok((await page.locator("button.module-link:has-text('Open question')").count()) === perguntasApp.length,
       `só as ${perguntasApp.length} perguntas com resposta padrão abrem`);
  await page.locator("button.module-link:has-text('Open question')").first().click();
  await page.waitForSelector(".trans-deck-list");
  /* os blocos da PRIMEIRA resposta — a escolha é de uma pergunta só */
  const blocosApp = A.getInterviewBlocks(perguntasApp[0].id);
  p.ok((await page.locator(".trans-deck-option").count()) === blocosApp.length,
       `a escolha lista os ${blocosApp.length} blocos`);
  p.ok((await page.locator("button.btn.block[disabled]").count()) > 0,
       "sem bloco marcado, o botão de começar fica travado");

  /* pratica o primeiro bloco, errando uma palavra */
  const b1 = blocosApp[0];
  await page.locator(".trans-deck-option").first().click();
  await page.waitForTimeout(60);
  await page.click("button.btn.block:has-text('Start')");
  await page.waitForSelector("#interview-input");
  p.ok((await page.locator("#app").innerText()).indexOf(b1.parte.topic) !== -1,
       "a tela do bloco mostra o tópico dele");

  /* o rascunho não pode ir embora quando o modal de saída reescreve o #app */
  const rascunho = "I have been working with data for six years.";
  await page.fill("#interview-input", rascunho);
  await page.click(".exit-actions button:has-text('Back to start')");
  await page.waitForSelector(".modal-box");
  await page.click("button:has-text('Keep going')");
  await page.waitForSelector("#interview-input");
  p.ok((await page.inputValue("#interview-input")) === rascunho,
       "o texto digitado sobreviveu ao modal de saída (render() não pode levar o campo embora)");

  await page.fill("#interview-input", "   ");
  await page.click("button:has-text('Check')");
  await page.waitForTimeout(80);
  p.ok((await page.locator(".trans-warn").count()) > 0,
       "bloco vazio avisa em vez de revelar a resposta padrão");

  /* troca UMA palavra por outra que não existe na resposta — a mexida nasce do
     próprio bloco, para o teste não depender de uma palavra do conteúdo */
  const comUmErro = b1.parte.en.split(/\s+/).map((w, i) => (i === 2 ? "zzz" : w)).join(" ");
  await page.fill("#interview-input", comUmErro);
  await page.click("button:has-text('Check')");
  await page.waitForTimeout(120);
  p.ok((await page.locator(".diff-miss").count()) > 0, "a tela marca a palavra que não saiu");
  p.ok((await page.locator(".diff-extra").count()) > 0, "a tela risca a palavra que não é da resposta");
  const esperadoBloco = Math.min(99, Math.round(((b1.total - 1) / b1.total) * 100));
  p.ok((await page.locator("#app").innerText()).indexOf(`${b1.total - 1} of ${b1.total} words came out`) !== -1,
       `a tela devia mostrar "${b1.total - 1} of ${b1.total} words came out"`);

  await page.click("button:has-text('See results')");
  await page.waitForTimeout(200);
  p.ok(await page.evaluate(() => state.view === "interviewResults"), "a rodada chegou na tela de resultado");
  const telaEntrevista = await page.locator("#app").innerText();
  p.ok(telaEntrevista.indexOf(esperadoBloco + "%") !== -1,
       `o resultado devia mostrar ${esperadoBloco}%`);
  p.ok(telaEntrevista.indexOf("Next block") !== -1, "o resultado oferece o próximo bloco");
  /* a chave sai da própria página: ela sobe a cada troca de banco (_r3 -> _r4),
     e teste que a repete por escrito falha por estar velho, não por bug */
  const gravadoEntrevista = await page.evaluate(() => localStorage.getItem(INTERVIEW_STORAGE_KEY));
  p.ok(!!gravadoEntrevista && JSON.parse(gravadoEntrevista).blocos[b1.key].pct === esperadoBloco,
       "o histórico gravou a nota do bloco praticado");

  /* o próximo bloco começa direto, e a escolha passa a mostrar a nota do primeiro */
  await page.click("button:has-text('Next block')");
  await page.waitForSelector("#interview-input");
  p.ok(await page.evaluate(() => state.interviewRound.length === 1),
       "o botão do próximo bloco abre uma rodada só com ele");
  await page.click(".exit-actions button:has-text('Choose other blocks')");
  await page.waitForSelector(".trans-deck-list");
  p.ok((await page.locator(".trans-deck-option").count()) === blocosApp.length,
       "a escolha continua sendo só dos blocos desta resposta");
  p.ok((await page.locator("#app").innerText()).indexOf(esperadoBloco + "%") !== -1,
       "a tela de escolha mostra a nota do bloco já praticado");

  /* e dá para trocar de resposta: a grade das perguntas volta pelo rodapé */
  if (perguntasApp[1]) {
    await page.click(".exit-actions button:has-text('Choose another question')");
    await page.waitForSelector(".unit-grid");
    await page.locator("button.module-link:has-text('Open question')").nth(1).click();
    await page.waitForSelector(".trans-deck-list");
    const blocos2 = A.getInterviewBlocks(perguntasApp[1].id);
    p.ok((await page.locator(".trans-deck-option").count()) === blocos2.length,
         `a segunda resposta tem os seus ${blocos2.length} blocos`);
    const telaBlocos2 = await page.locator("#app").innerText();
    p.ok(telaBlocos2.indexOf(blocos2[0].parte.topic) !== -1 &&
         telaBlocos2.indexOf(b1.parte.topic) === -1,
         "a escolha de uma resposta não mostra bloco da outra");
  }
  p.nota(`entrevista: bloco 1 com ${b1.total - 1} de ${b1.total} palavras = ${esperadoBloco}%`);

  /* ================= Módulo 05: o pitch do projeto ================= */
  /* Mesmo motor do 04 com outro banco: o que o navegador precisa provar é que
     a tela de escolha do IDIOMA abre, que a rodada do pitch anda e que a nota
     dela vai para a chave do 05, não para a do 04. */
  await page.goto("file://" + RAIZ + "/index.html");
  /* o histórico da entrevista já existe aqui (a seção acima praticou um
     bloco): o que o pitch não pode fazer é ENCOSTAR nele */
  const entrevistaAntes = await page.evaluate(() => localStorage.getItem(INTERVIEW_STORAGE_KEY));
  await page.click("button:has-text('Practise the pitch')");
  await page.waitForSelector(".unit-grid");
  const idiomasApp = A.getInterviewRound(A.PROJECT_UNITS);
  p.ok((await page.locator("button.module-link:has-text('Open question')").count()) === idiomasApp.length,
       `a grade do pitch abre os ${idiomasApp.length} idiomas`);
  await page.locator("button.module-link:has-text('Open question')").first().click();
  await page.waitForSelector(".trans-deck-list");
  const blocosPitch = A.getInterviewBlocks(idiomasApp[0].id, A.PROJECT_UNITS);
  p.ok((await page.locator(".trans-deck-option").count()) === blocosPitch.length,
       `o idioma tem os seus ${blocosPitch.length} blocos`);
  await page.locator(".trans-deck-option").first().click();
  await page.waitForTimeout(60);
  await page.click("button.btn.block:has-text('Start')");
  await page.waitForSelector("#interview-input");
  await page.fill("#interview-input", blocosPitch[0].parte.en);
  await page.click("button:has-text('Check')");
  await page.waitForTimeout(120);
  await page.click("button:has-text('See results')");
  await page.waitForTimeout(200);
  p.ok((await page.locator("#app").innerText()).indexOf("100%") !== -1,
       "escrevendo o bloco inteiro, o pitch dá 100%");
  const gravadoPitch = await page.evaluate(() => localStorage.getItem(PROJECT_STORAGE_KEY));
  p.ok(!!gravadoPitch && JSON.parse(gravadoPitch).blocos[blocosPitch[0].key].pct === 100,
       "a nota do pitch foi para a chave do módulo 05");
  p.ok((await page.evaluate(() => localStorage.getItem(INTERVIEW_STORAGE_KEY))) === entrevistaAntes,
       "praticar o pitch não encostou no histórico da entrevista");
  p.nota(`pitch: ${idiomasApp.map(u => u.tag).join(" e ")}, ${blocosPitch.length} blocos cada`);

  p.ok(errosJs.length === 0, `erros de JS: ${errosJs.join(" | ")}`);
  if (!errosJs.length) p.nota("nenhum erro de JS nos cinco módulos");
  await browser.close();
  p.fim();
})();
