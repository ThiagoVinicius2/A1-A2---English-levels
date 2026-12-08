/* Módulo 05 — "Analytics Engineer prep": o pitch do projeto, em inglês e em
   português.

   O que este teste defende:
   1. O módulo usa o MESMO motor do 04 com OUTRO banco. Se alguém duplicar as
      telas por módulo, elas divergem na primeira correção — então o teste
      dirige o 05 pelas funções do motor, exatamente como o 04.
   2. Os dois módulos NÃO se misturam: cada um tem a sua chave de histórico, e
      praticar o pitch não pode mexer na nota das respostas de entrevista.
   3. Cada IDIOMA é uma unidade, com os seus blocos e a sua nota: inglês e
      português são o mesmo pitch, mas são duas produções diferentes. */
const { carregar, carregarApp, criarPlacar } = require("./comum.js");
const A = carregar();
const P = carregarApp();
const p = criarPlacar("MÓDULO DO PITCH");

const idiomas = A.getInterviewRound(A.PROJECT_UNITS);
p.ok(idiomas.length === 2, `o pitch tem os dois idiomas (tem ${idiomas.length})`);
const en = idiomas.filter(u => u.id === "p-en")[0];
const pt = idiomas.filter(u => u.id === "p-pt")[0];
p.ok(!!en && !!pt, "as unidades são p-en e p-pt");
p.ok(en.partes.length === pt.partes.length,
     "os dois idiomas têm o mesmo número de blocos — é o mesmo pitch");
en.partes.forEach((parte, i) => {
  p.ok(parte.topic === pt.partes[i].topic,
       `bloco ${i + 1}: o tópico é o mesmo nos dois idiomas ("${parte.topic}")`);
  p.ok(parte.funcao === pt.partes[i].funcao,
       `bloco ${i + 1}: a função é a mesma nos dois idiomas — o bloco faz o mesmo trabalho`);
  p.ok(parte.en !== pt.partes[i].en, `bloco ${i + 1}: o texto a escrever é diferente`);
});
/* o português é mesmo português, e o inglês mesmo inglês: um não pode valer
   pelo outro, senão o módulo inteiro perde o sentido */
en.partes.forEach((parte, i) => {
  const contra = A.interviewCheckText(parte.en, pt.partes[i].en);
  p.ok(contra.acertos < contra.total / 2,
       `bloco ${i + 1}: escrever o português não conta como o inglês`);
});

/* ---- 1. o módulo 05 abre no banco dele ---- */
P.openInterviewQuestions("project");
p.ok(P.state.view === "interviewQuestions", "o módulo 05 abre na escolha do idioma");
/* P e A são dois contextos de VM: comparar por identidade de array nunca
   daria igual. O que importa é QUAL banco está aberto, então compara id. */
const ids = banco => banco.map(u => u.id).join(",");
p.ok(ids(P.interviewBank()) === ids(A.PROJECT_UNITS), "o banco aberto é o do pitch, não o da entrevista");
const telaIdiomas = P.telaHtml();
p.ok(telaIdiomas.indexOf("Which language are you practising?") !== -1,
     "a tela do 05 pergunta o idioma, não a resposta");
p.ok(telaIdiomas.indexOf(en.tag) !== -1 && telaIdiomas.indexOf(pt.tag) !== -1,
     "a grade mostra os dois idiomas");

/* ---- 2. cada idioma é uma unidade fechada ---- */
const blocosEn = A.getInterviewBlocks("p-en", A.PROJECT_UNITS);
const blocosPt = A.getInterviewBlocks("p-pt", A.PROJECT_UNITS);
P.openInterviewBlocks("p-en");
const telaEn = P.telaHtml();
p.ok(blocosEn.every(b => b.key.indexOf("p-en-b") === 0), "a chave do bloco traz o idioma");
p.ok(telaEn.indexOf(blocosEn[0].parte.en.slice(0, 30)) === -1,
     "a escolha não entrega o texto do bloco");
p.ok((telaEn.match(/trans-deck-option/g) || []).length === blocosEn.length,
     `a escolha lista os ${blocosEn.length} blocos do inglês`);
P.startInterviewRound([blocosEn[0].key, blocosPt[0].key]);
p.ok(P.state.interviewRound.length === 1 && P.state.interviewRound[0].key === blocosEn[0].key,
     "uma rodada não mistura os dois idiomas");

/* ---- 3. a nota do pitch não encosta na nota da entrevista ---- */
P.campo("interview-input").value = blocosEn[0].parte.en;
P.submitInterviewBlock();
P.nextInterviewBlock();
p.ok(P.state.interviewResults.overallPct === 100, "o próprio texto do bloco conta 100%");
const doPitch = JSON.parse(P.localStorage.getItem(P.PROJECT_STORAGE_KEY) || "{}");
p.ok(doPitch.blocos && doPitch.blocos[blocosEn[0].key] && doPitch.blocos[blocosEn[0].key].pct === 100,
     "a nota do pitch foi para a chave do módulo 05");
p.ok(P.localStorage.getItem(P.INTERVIEW_STORAGE_KEY) === null,
     "praticar o pitch NÃO escreve no histórico da entrevista");

/* e o caminho de volta: o módulo 04 continua no banco dele */
P.openInterviewQuestions("interview");
p.ok(ids(P.interviewBank()) === ids(A.INTERVIEW_QUESTIONS), "voltar para o 04 traz o banco da entrevista");
p.ok(P.state.interviewQuestionId === null,
     "trocar de módulo esquece a unidade aberta — senão a pergunta de um apareceria no outro");
const blocoEntrevista = A.getInterviewBlocks(null, A.INTERVIEW_QUESTIONS)[0];
P.startInterviewRound([blocoEntrevista.key]);
P.campo("interview-input").value = blocoEntrevista.parte.en;
P.submitInterviewBlock();
P.nextInterviewBlock();
const daEntrevista = JSON.parse(P.localStorage.getItem(P.INTERVIEW_STORAGE_KEY) || "{}");
p.ok(daEntrevista.blocos && daEntrevista.blocos[blocoEntrevista.key],
     "a nota da entrevista foi para a chave do módulo 04");
p.ok(Object.keys(daEntrevista.blocos).length === 1 &&
     daEntrevista.blocos[blocosEn[0].key] === undefined,
     "o histórico da entrevista não recebeu nada do pitch");
p.ok(JSON.parse(P.localStorage.getItem(P.PROJECT_STORAGE_KEY)).blocos[blocosEn[0].key].pct === 100,
     "e a nota do pitch continua gravada depois de praticar a entrevista");

/* ---- 4. o card da tela inicial ---- */
const card = P.renderProjectLandingCard();
p.ok(card.indexOf("Analytics Engineer prep") !== -1, "o card do 05 diz para que serve o módulo");
p.ok(card.indexOf(`${blocosEn.length + blocosPt.length} blocks`) !== -1,
     "o card conta os blocos dos dois idiomas");

p.fim();
