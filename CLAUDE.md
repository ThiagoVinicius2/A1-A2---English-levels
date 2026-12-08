# Fluent Data — inglês A1-A2 para quem trabalha com Dados

Site estático (HTML + CSS + JS puro, sem build e sem dependências) publicado
pelo GitHub Pages a partir da branch `main`. São cinco módulos:

- **Teste A1-A2** — `js/data.js` (`TEST_QUESTIONS`, `PRACTICE_QUESTIONS`, `CATEGORIES`)
- **Erros da Conversa Real** — `js/data-conversation.js`, um módulo refeito a cada
  rodada de feedback da aula de conversação, com os erros reais daquela conversa
- **Do Português para o Inglês** — `js/data-translate.js`: mostra a frase em
  português e a pessoa **digita** o equivalente em inglês
- **Job Interview** — `js/data-interview.js`, as respostas padrão do dono para
  as perguntas de entrevista, praticadas bloco a bloco até saírem de memória
- **Analytics Engineer prep** — `js/data-project.js`, o pitch do projeto dele
  (o pipeline de OEE) em **inglês e em português**. Usa o MESMO motor do módulo
  04, com outro banco

`js/app.js` tem todo o estado e a renderização dos cinco; `index.html` só carrega
os seis scripts na ordem data → data-conversation → data-translate →
data-interview → data-project → app.

## Fluxo de trabalho (padrão combinado — não precisa perguntar)

Para **toda** alteração, leve até o site estar no ar:

1. Branch a partir da `main` atualizada
2. Commit com a identidade do dono do repositório:
   `Thiago Vinicius dos Santos Alexandre <226152649+ThiagoVinicius2@users.noreply.github.com>`
3. Push, PR e **merge na `main`** — é o merge que publica no Pages (leva 1-2 min)
4. Confirmar que a `main` ficou com o conteúdo novo

Mensagens de commit, PR e **comentários de código em português**.

## Idioma: interface em inglês, conteúdo em português

Regra que vale em todo o site, e a linha é esta:

- **Interface em inglês** — botões, títulos, progresso, resultados, rótulos de
  categoria e de deck, avisos, modais. Tudo que é moldura.
- **Conteúdo pedagógico em português** — os enunciados, as opções e, sobretudo,
  as explicações dos exercícios (`Correto! …` / `Errado. …`). São para ensinar a
  regra na língua de quem estuda.
- No módulo de tradução, a frase em português **é o enunciado**: traduzi-la
  eliminaria o módulo. O campo `pt` nunca vira inglês.

Ao mudar qualquer arquivo em `css/` ou `js/`, suba o cache-busting dos quatro
scripts e do CSS em `index.html` (`?v=AAAAMMDD` + letra, ex.: `?v=20260916a`),
senão o navegador serve a versão antiga.

## Visual

O tema vem de um design feito no Claude Design ("Fluent Data"): fundo quase
preto `#0a0b0d`, destaque ciano `#4fd1e5` e roxo `#9b8cff`, texto `#e6eaee`,
Schibsted Grotesk no texto e IBM Plex Mono nas etiquetas. Os tokens estão no
`:root` de `css/style.css` — mexa neles, não em valores soltos.

- O **fundo decorativo** (estrelas, constelações, grade e os gráficos) é markup
  estático em `index.html`, dentro de `.backdrop`, animado só por CSS. Fica
  **fora de `#app`** de propósito: `render()` reescreve `#app` inteiro e apagaria
  o fundo a cada tela. As estrelas e o heatmap são preenchidos uma única vez por
  `initBackdrop()`, no boot.
- O palco do fundo tem 1920x1080 fixos e encolhe por `--bgs` em telas menores,
  senão os gráficos ficam cortados na borda.
- `.app` leva `overflow-x: clip` porque o brilho do hero (`.hero::before`) sangra
  22% para os lados e, sem isso, cria rolagem lateral em tela estreita. `clip`
  (e não `hidden`) evita virar contêiner de rolagem, e não corta o modal, que é
  `position: fixed`.
- A tela inicial usa `.app.app-landing` (mais larga, centralizada na altura); as
  telas de questão ficam nos 960px, que é a largura boa de leitura.
- `renderModuleCard()` monta os três cards da tela inicial no formato do design:
  número, etiqueta, título, uma linha de descrição e os links no rodapé do card.

## Regras do módulo "Erros da Conversa Real"

Cada nova rodada de feedback **substitui** o banco anterior — os padrões já
consolidados saem e ficam registrados no comentário do topo do arquivo.

- `CONV_CATEGORIES`: um padrão por erro real da conversa, com `label` (aparece na
  interface) e `tag` (`Pattern 1`, `Pattern 2`, …; a `tag` é interface, então em
  inglês). O padrão mais persistente abre o módulo e ganha mais questões.
- Toda categoria precisa existir nos **dois** bancos: `CONV_TEST_QUESTIONS` e
  `CONV_PRACTICE_QUESTIONS` (a prática dirigida filtra por categoria).
- **Toda questão declara o seu `kind`, e a forma segue a tarefa.** Não force um
  exercício a virar múltipla escolha só para caber num formato só.
  - `kind:"choice"` — 4 opções e 4 explicações alinhadas por índice. A
    explicação da resposta certa começa com `Correto!`; as demais com `Errado.`.
    Use quando a tarefa é mesmo **escolher** (qual palavra cabe aqui).
  - `kind:"write"` — resposta **digitada**, com `task` (a instrução, em
    português), `answer`, `accept` opcional, `explain` (a regra, mostrada tanto
    no acerto quanto no erro) e `placeholder` opcional. Use para reescrever,
    completar e traduzir.
- **Quem corrige o texto digitado é o `gradeTransAnswer()` do módulo de
  tradução**, chamado por `convGradeWritten()` em `js/app.js`. Reusar foi
  decisão deliberada: contração, sinônimo, grafia britânica, número por extenso
  e erro de digitação já estão resolvidos lá, e um segundo corretor duplicaria
  a parte mais delicada do site. Os scripts são carregados antes do `app.js`,
  então a chamada só acontece em tempo de execução, nunca na carga.
- **Resposta curta não aceita `quase`.** `convRespostaCurta()` trata resposta de
  até duas palavras como exata, porque a tolerância de digitação do corretor
  engoliria justamente o erro que a questão testa: `follow` por `follows` e
  `in` por `on` têm distância 1 e passariam como typo. Em frase inteira a
  tolerância continua valendo, que é onde ela serve.
- **Exercício de maiúscula NÃO pode ser `write`.** O corretor ignora caixa de
  propósito, então `Gym` passa como `gym` e o exercício morre. Item que gira só
  em maiúscula vira `choice`; item que muda letras (`worst` por `worse`,
  `singing` por `sing`, `one thing` por `onething`) fica digitado, onde a trava
  de resposta curta o corrige de forma exata. Foi isso que fez o Padrão 4 da
  9ª rodada misturar as duas formas dentro da mesma categoria.
- **Uma régua só, e ela vale nas DUAS telas.** `convIsRight(q, resposta, nota)`
  é quem decide acerto, e tanto o `finishConvTest()` quanto o
  `renderConvExerciseSummary()` precisam chamá-la. O resumo da prática ficou
  comparando `convExerciseAnswers[q.id] === q.correct`, que estava certo quando
  o módulo era só múltipla escolha: numa questão digitada a resposta guardada é
  o **texto** e `q.correct` não existe, então toda digitada contava como errada
  e a prática inteira certa mostrava 7%. Se mexer na régua, mexa no
  `convIsRight()` — nunca numa das duas telas.
- **O `getConvPracticeForCategory()` mora no fim de `js/data-conversation.js`**
  e é o que a prática dirigida chama. Uma rodada nova reescreve o arquivo
  inteiro, e já aconteceu de ele ficar para trás — o banco validava, o teste
  passava, e a prática quebrava no navegador. O `validar.js` agora confere que
  a função existe e que ela devolve a mesma contagem do banco.
- O validador confere, nas questões digitadas, que **a própria `answer` e cada
  string de `accept` são corrigidas como `certo`** — a mesma rede do módulo de
  tradução, para nenhuma questão nascer reprovando a própria resposta.
- **Ao mexer na ordem das opções, gire `options` e `explanations` juntas**, pelo
  mesmo deslocamento, e recalcule o `correct`. Girar só uma delas descola
  explicação de opção, e nenhum teste pega isso — as duas continuariam com o
  `Correto!`/`Errado.` no lugar certo.
- **Equilibre o índice da resposta certa** nas questões de escolher. Se a última
  posição quase nunca é a certa, dá para chutar por eliminação. O `validar.js`
  imprime a distribuição; mire em algo perto de um quarto para cada índice.
- As opções **não** são embaralhadas em tempo de execução — varie o índice de
  `correct` entre as questões.
- Quando o erro veio da conversa, diga isso na explicação ("Foi o seu erro...")
  e traga a frase original — é o que dá valor ao módulo.
- Ao trocar o banco, suba `CONV_STORAGE_KEY` em `js/app.js` (`_r3` → `_r4` → …)
  para o resultado da rodada anterior não se misturar, e atualize o texto do
  card em `renderConvLandingCard()` com o tema da nova rodada.

## Regras do módulo "Do Português para o Inglês"

Banco de cartões vindo do CSV do deck MemHack do curso (colunas
`id, deck, ingles, portugues`).

### Série de dados: a direção nova do módulo

As unidades estão sendo **refeitas uma a uma** com as mesmas estruturas do
curso, mas com frases do dia a dia de quem trabalha com dados (dashboard,
query, pipeline, stakeholder, KPI). As Units 1 a 6 já são essa série; as
outras ainda são o conteúdo genérico do curso e vão sendo trocadas conforme
chegar o CSV de cada uma. O CSV da série continua a numeração de uma unidade
para a outra (50 por unidade: a Unit 1 foi 1-50 e a Unit 5 foi 201-250),
então o id do cartão acompanha.

- **A unidade refeita tem CINCO decks de dez cartas**, um por estrutura. A
  primeira versão era um deck só, com as 50 frases juntas e a unidade abrindo
  direto na rodada; o dono praticou e não gostou — 50 numa fila é longo demais
  e não dá para escolher o que treinar. O corte segue a ordem do CSV, que já é
  temática, então cada deck costuma ser um intervalo contínuo de id (`d-1` a
  `d-10`, `d-11` a `d-20`…), anotado no comentário do bloco da unidade junto
  do bloco original do CSV de onde cada frase veio.
- **Quando o corte sequencial parte uma lição no meio, o deck deixa de ser
  contíguo** — e isso é melhor que partir. Na Unit 3 os blocos do CSV têm 14,
  14, 6, 9 e 7 cartões: cortar de dez em dez deixaria o presente contínuo
  (14 cartões) partido em dois pedaços desiguais. Então o Deck 2 junta o resto
  do "to be" com as seis respostas ao obrigado, o Deck 4 junta o resto do
  contínuo com os verbos do dia a dia, e o Deck 3 fica com os dez do contínuo
  inteiros. O comentário do bloco lista as faixas de cada deck quando elas não
  são contíguas.
- **O rótulo do deck diz a estrutura, não o nome do bloco do CSV** ("Talking
  about your work", "Do we and do they…?", "Spoken contractions"). É interface,
  então em inglês. O `tag` segue `Deck 1` … `Deck 5`, como nas unidades do
  curso.
- **Cuidado com rótulo que contém palavra de botão.** O `:has-text()` do
  Playwright casa por **substring**, então o deck "Stop and start, and what to
  show" (Unit 4) fez o `button:has-text('Start')` do smoke clicar no deck em
  vez do botão de começar a rodada — e o teste falhou com timeout no campo de
  digitação, por culpa do teste. O conserto foi no seletor
  (`button.btn.block:has-text('Start')`), não no rótulo: teste não deve
  depender de texto solto. Se escrever um seletor por texto, prenda-o na
  classe.
- **O registro é de trabalho, e isso vale para cada frase.** O banco existe
  para a pessoa produzir inglês numa reunião, num e-mail e numa entrevista,
  então não entra gíria de bar (`Thanks, man!`, `dude`, `bro`, `Gotcha!`),
  tratamento informal de plural (`you guys`, `y'all`), ordem seca a um colega
  (`Stop sending me the old file!`, `Hurry up and send the file`), cobrança na
  segunda pessoa (`Couldn't you send it earlier?`, `You didn't send what I
  asked for`) nem julgamento com palavra forte (`The client gets mad`). A
  mesma lição cabe numa frase educada — pedido no lugar da ordem, "nós" no
  lugar do "você" acusatório, `frustrated` no lugar de `mad`. Quando a forma
  informal é boa de **entender** mas ruim de escrever, ela fica no cartão com
  uma `note` dizendo isso: é o caso do deck de fala reduzida da Unit 6
  (`gonna`, `wanna`, `gotta`, `lemme`, `gimme`), que existe para a pessoa
  reconhecer o que ouve. Palavra neutra na resposta, informal no `accept`:
  assim quem escreve `weird` não é reprovado, mas quem estuda o cartão aprende
  `odd`.
- **O id da série tem prefixo próprio** (`d-1` … `d-50`). O CSV da série
  recomeça a numeração em 1, e sem o prefixo colidiria com os `t-N` do curso —
  e o registro de poda no topo do `js/data-translate.js`, que cita id, deixaria
  de fazer sentido.
- **Substituir uma unidade apaga os cartões antigos dela.** A Unit 1 perdeu os
  64 cartões do curso (`t-01` a `t-74`) e a Unit 2 perdeu 51 (`t-77` a
  `t-141`); eles continuam no histórico do git. Ao refazer uma unidade, confira
  o que mais aponta para os ids que vão sair. Aconteceu duas vezes com os casos
  dirigidos de sinônimo do `testes/corretor.js`: eles apontavam para `t-36`,
  `t-21` e `t-16` (Unit 1) e, depois de repontados, para `t-77` e `t-91`
  (Unit 2). Agora são **frases sintéticas**, que não dependem de cartão nenhum
  — é o conserto certo para uma rede que quebra a cada substituição.
- **Pergunta repetida entre unidades de propósito acontece, e não é repetição.**
  O `d-16` ("Você tem acesso ao banco de dados?" → `Do you have`) e o `d-78`
  ("Ela tem acesso ao banco de dados?" → `Does she have`) são o mesmo
  enunciado com sujeito trocado: é exatamente a lição da Unit 2. O Jaccard
  acusa (0,67), e a decisão é manter — as respostas não se cruzam, porque
  `do` e `does` são palavras diferentes.
- **Toda unidade passa pela tela de escolha de decks.** Houve um atalho no
  `openTransDecks()` que mandava unidade de um deck só direto para a rodada,
  de quando a série de dados era um deck por unidade. Com cinco decks não há
  mais unidade de deck único, o atalho virou caminho morto e saiu — junto do
  card especial ("Start the round") e do esconde-esconde do botão "Choose other
  decks". **Se uma unidade de deck único voltar**, lembre do laço: esse botão
  chama `openTransDecks()` sem argumento, que com um deck só recomeçaria a
  rodada em vez de abrir uma escolha.

### Unidades

Os decks vivem dentro de **unidades** (`TRANS_UNITS`, `Unit 1` … `Unit 15`), que
são as unidades do curso. A navegação é: card da página inicial → escolha da
unidade → (escolha dos decks, nas unidades que têm mais de um) → rodada.

- **A chave de cada deck é prefixada pela unidade** (`u01-comprehension`). Os
  nomes de baralho se repetem a cada unidade do curso ("Comprehension Practice",
  "Vocab Rocket", "Grammar Hacks"…), então sem o prefixo as chaves colidiriam —
  e o histórico por deck no `localStorage` misturaria unidades diferentes.
- O CSV já traz o número da unidade no nome do deck (`#01 | Comprehension
  Practice`), então importar uma unidade nova é mapear esse prefixo para a chave
  da unidade e declarar os decks com `unit: "uNN"`.
- Unidade sem deck aparece na grade como **"No decks yet"**, com o card em
  tracejado e sem link. É o estado normal das unidades ainda não importadas.
- `transUnitProgress(unitKey)` dá a média de acerto "de primeira" dos decks já
  praticados da unidade — é o que o card da unidade mostra.

### Importar uma unidade nova — procedimento combinado, não precisa perguntar

Quando chegar um CSV de unidade, faça **tudo isto** sem pedir confirmação. O
critério já está combinado; o dono quer o resultado e a lista do que saiu, para
vetar alguma coisa se discordar.

1. **Ler com `encoding="utf-8-sig"`** e conferir o total e a contagem por deck
   contra o que o CSV traz.
2. **Rodar a checagem de repetição antes de importar** — é o
   `node testes/importar.js caminho/do/csv`, que imprime o relatório. Literal
   e semântica:
   - resposta em inglês igual à de um cartão que já existe;
   - resposta nova que já é aceita por um cartão antigo (`gradeTransAnswer`);
   - enunciado em português repetido, dentro da unidade e contra o banco;
   - **enunciados parecidos demais** (Jaccard ≥ 0,5 sobre o português
     normalizado). É o que a comparação literal não pega: na Unit 6 do curso,
     "Estou dentro!", "Estou dentro com isso!" e "Tô dentro!" eram três
     cartões com três respostas diferentes e nenhum teste literal acusava. Na
     série de dados isso virou **um** cartão (`d-282`), com as outras formas
     em `accept`.
3. **Podar**, pelos critérios já firmados (o comentário no topo de
   `js/data-translate.js` guarda a lista com o motivo de cada cartão):
   - **repetição** — fica um cartão só. Se o enunciado repetido tem respostas
     diferentes e todas certas, **junte num cartão** com as outras em `accept`
     e a `note` mostrando quais são;
   - **não há o que traduzir** — a resposta é a própria pergunta (`Whoo!`) ou
     é uma palavra solta (`Number Three.`, `Name?`);
   - **pedaço de fala, não frase** — começa em minúscula ou termina em
     vírgula. Os decks de Comprehension Practice são transcrição e costumam
     perder metade assim: a Unit 6 perdeu 5 de 10;
   - **o enunciado não leva à resposta** — `Mantenha tudo em ordem!` →
     `Keep it real!`; `Picasso começou a pintar` → `Picasso could draw`;
   - **vocabulário que não se usa fora da cena** — `subcamada quadrifônica
     sensível a pressão`.
   **Unidade sem nada para podar acontece** — a Unit 7 entrou inteira. Não
   force corte para cumprir tabela.
4. **Testar o enunciado contra a tradução literal.** Escreva a tradução mais
   óbvia do português de **cada** cartão em `testes/literais/uNN.json` e rode
   `node testes/literal.js NN`: se der `diferente`, o cartão reprova quem
   acertou. Aí decida pela regra das duas situações — `accept` se as duas
   frases servem na mesma hora, `ctx` se o enunciado não tem como escolher. O
   Immersion Time é o deck que mais precisa: na varredura que achou o problema,
   **17 de 17 literais reprovadas estavam nele**. O arquivo fica versionado e
   passa a ser rede permanente: mexer num cartão mais tarde e quebrar a
   tradução óbvia dele falha na bateria. O caso mais comum de reprovação é a
   **combinação**: o `accept` cobre cada troca em separado, mas não as duas
   juntas (na Unit 14 foram 23 de 65 assim).
5. **Cadastrar `accept` com generosidade** onde o português admite mais de um
   inglês certo, e `note` (em inglês) quando o deck estiver treinando uma forma
   que o enunciado não tem como pedir. Caso típico: deck de modais, em que
   `poder` é `can` e `may` ao mesmo tempo — aceite os dois e deixe a forma do
   curso aparecer em **Card answer**, que é onde ela é aprendida. Sinônimo que
   vale para o banco inteiro vai em `TRANS_SYNONYMS`, não aqui.
6. **Conferir gíria e fala reduzida nova** e acrescentar em
   `TRANS_CONTRACTIONS` — a Unit 6 trouxe `lemme`, `gimme` e `Imma`.
   Atenção: a rede automática só enxerga o que **aparece escrito** nos
   cartões. A Unit 8 tem um deck inteiro sobre `kind of`, `sort of`,
   `lots of` e `out of`, mas escreve a forma longa — então `kinda`, `sorta`
   e `outta` não eram acusadas por ninguém e reprovavam quem as escrevesse.
   Quando um deck **ensinar** uma redução, cadastre-a mesmo que o cartão
   traga só a forma longa.
7. Atualizar a contagem em `testes/contagens.json`, rodar a bateria inteira
   (`sh testes/rodar.sh NN`), subir o cache-busting e publicar pelo fluxo
   padrão (branch → commit → PR → merge na `main`).
8. **Relatar o que saiu**, agrupado por motivo, para o dono poder pedir algum
   cartão de volta.

- **O CSV vem em UTF-8 com BOM.** Ao reimportar, ler com `encoding="utf-8-sig"`:
  com `utf-8` puro o cabeçalho da primeira coluna vira `\ufeffid` e a coluna `id`
  some sem dar erro.
- **O CSV não é consistente nem dentro da mesma unidade.** A Unit 6 chama um
  deck de "Grammar Hacks (Part I)" e o outro de "Grammar Hacks 02". Mantenha
  como veio: é o nome que o app do curso mostra.
- `TRANS_DECKS`: um deck por bloco do curso, com `label` e `tag` (`Deck 1`, …).
  Todo cartão precisa apontar para um deck existente — a rodada filtra por deck.
  **O conjunto de decks muda de unidade para unidade** (a Unit 4 trouxe "Study
  Tips", que não existia antes, e chama o segundo Grammar de "Grammar Hacks
  (part II)"; a Unit 5 numera os dois como "(part I)" e "(part II)"). Use sempre
  o nome como o app do curso mostra, e numere as `tag` na ordem daquela unidade.
- **O banco não é o CSV inteiro.** 32 cartões foram podados de propósito, e o
  comentário no topo de `js/data-translate.js` lista todos com o motivo. Ao
  reimportar uma unidade já carregada, confira essa lista antes de recolocar
  tudo — senão os cartões voltam sozinhos. Os motivos que valeram corte:
  - **repetição** — o curso repete a frase entre unidades e às vezes dentro da
    mesma (`What does it mean?` estava em `t-122` e `t-231`; `What do you do
    for fun?` em `t-314` e `t-347`). Fica um só;
  - **não há o que traduzir** — `Whoo!` → `Whoo!`, `Número Três.` →
    `Number Three.`, ou o cartão é um pedaço de fala cortado no meio
    (`but in The Circle I'll be playing the character Rebecca,`);
  - **o enunciado não leva à resposta** — `Mantenha tudo em ordem!` →
    `Keep it real!` é impossível de acertar sem já saber, e o corretor reprova
    a tradução que o português pede;
  - **vocabulário que não se usa fora da cena** (`subcamada quadrifônica
    sensível a pressão`): o deck é para produzir inglês, não decorar legenda.
- **Nenhuma resposta pode valer em dois cartões.** Era o caso das despedidas da
  Unit 1: `Later!` passava em `t-25`, `t-30`, `t-31` e `t-32` ao mesmo tempo, e
  os `accept` de cada um cobriam os outros — decorar uma frase fechava quatro
  cartões e a prática virava a mesma pergunta repetida. Ao cadastrar `accept`,
  cuidado para não invadir o enunciado do vizinho. O autoteste trava isso:
  indexa variante → cartão e falha nomeando os dois donos.
- Cada cartão: `pt`, `en` e, quando couber, `accept` (traduções alternativas
  igualmente corretas) e `note`. **Cadastre `accept` sempre que a frase em
  português admitir mais de um inglês certo** — sobretudo nas despedidas do deck
  Immersion Time; sem isso a rodada reprova resposta boa.
- **Duas respostas certas ou duas situações? A pergunta decide o conserto.**
  Quando uma resposta boa é reprovada, veja se as duas frases em inglês servem
  na **mesma** situação ou em situações **diferentes**:
  - **Mesma situação** → aceite as duas. `eu acho que` é `I think` e
    `I guess` na mesma hora, e nada no enunciado escolhe. Vai em
    `TRANS_SYNONYMS` (se vale para o banco) ou em `accept` (se é reformulação
    daquele cartão).
  - **Situações diferentes** → o enunciado é que está incompleto, e aceitar as
    duas não conserta, só apaga o exercício. `Você quer?` é
    `Do you want some?` oferecendo comida e `Do you want it?` apontando uma
    coisa. Aí o cartão ganha **`ctx`**.
- **`ctx` é a situação do cartão**, uma linha curta mostrada abaixo do
  enunciado **antes** de responder (a `note` só aparece depois, então não serve
  para isso). É conteúdo pedagógico, então vem **em português**, em minúscula e
  sem ponto final: `ctx:"oferecendo comida ou bebida a alguém"`.
  - **Nunca entra na comparação** — quem corrige lê só `en` e `accept`. O
    autoteste trava isso: digitar a própria situação não pode dar `certo`.
  - Use com parcimônia, só onde o enunciado realmente não tem como levar à
    resposta. O deck **Immersion Time** é o freguês: ele ensina expressão
    idiomática, e a tradução literal do enunciado quase nunca é a resposta
    (`Como é?` → `What's that?`, `A qualquer momento.` → `Anytime.`).
  - `ctx` e `accept` não competem: o normal é o cartão ganhar os dois — a
    situação para a pessoa conseguir acertar, e o `accept` para não reprovar
    quem respondeu outra coisa defensável.
- **Sinônimo que vale para o banco inteiro vai em `TRANS_SYNONYMS`, não em
  `accept`.** Palavra que o português não tem como desambiguar (`eu acho que` é
  `I think` e `I guess`; `loja` é `store` e `shop`; `filhos` é `kids` e
  `children`; `obrigado` é `thanks` e `thank you`) entra na tabela e passa a
  valer em toda unidade, inclusive nas que ainda vão entrar. **Grafia
  britânica entra pelo mesmo motivo** (`favourite`, `coloured`, `realise`,
  `practise`, `theatre`): é variação pura, e o banco só tinha cobertura onde
  alguém lembrou — o `t-278` aceitava "favourite" e o `t-452` ("colored") não
  aceitava nada. `accept` continua sendo para reformulação do cartão
  ("Let me try." por "Let me have a go at it."), que é específica dele.
  A prova de que a curadoria manual não escala está no próprio banco: o `t-69`
  aceitava "bathroom" porque alguém lembrou, e o `t-312` reprovava "children"
  porque ninguém lembrou.
  - **Prefira o par de uma palavra ao de duas.** `transDiffWords` normaliza
    palavra por palavra, então `["i guess", "i think"]` conserta a nota mas
    deixa `think` riscado em vermelho na tela — a pessoa lê que acertou e vê a
    palavra marcada como erro. `["guess", "think"]` acerta as duas telas.
  - Só entram pares **sem diferença de sentido nestes decks**. Verbo com sentido
    próprio fica de fora: `comprar` é `buy`, e aceitar `get` deixaria passar quem
    fugiu da palavra que o deck ensina.
  - **O risco é a tabela apagar uma lição.** Se um deck futuro ensinar justamente
    a diferença entre duas dessas palavras, tire o par da tabela e resolva aquele
    cartão com `accept`. Colisão entre cartões o autoteste pega sozinho, na trava
    de resposta intercambiável.
- Se uma célula do CSV trouxer mais de uma resposta (`Peace! / Peace out!`,
  `Thanks a bunch / a ton / a million!`), separe: a primeira vira `en`, o resto
  entra em `accept`, e `note` avisa na interface. Mesma coisa com parte opcional
  (`I (really) appreciate it.`) e com reticências (`I can't thank you enough
  (for) ...`): o `en` vira uma frase completa e o resto vai para `note`.
  Abreviação entre parênteses é o mesmo caso (`XLarge (XL) pants`, no `t-301`):
  `en` fica com a forma por extenso, a curta entra em `accept` e `note` avisa —
  os parênteses viram espaço na normalização, então sem isso quem escrever só
  "XL pants" é reprovado.
- **`note` é interface, então em inglês** ("Also: Thanks a ton!").
- **Número por extenso vale pelo algarismo, inclusive centena e milhar.**
  `TRANS_NUMBERS` cobre 1-20 e as dezenas, e `transFinishNormalize()` compõe o
  resto: soma a dezena com a unidade (`twenty five` → `20 5` → `25`),
  multiplica no `hundred` e no `thousand` (`three thousand` → `3 thousand` →
  `3000`) e soma a composição (`three thousand five hundred` → `3000 500` →
  `3500`; `a hundred twenty` → `100 20` → `120`). O artigo faz o papel do
  número em `a hundred` e `a thousand`, mas `a table` continua sendo artigo.
  Isso era meia cobertura antes da Unit 8 e meia cobertura é pior que nenhuma:
  a tabela parava em doze, então `twenty five` virava `twenty 5`, que não
  casava nem com o algarismo nem com a forma escrita. A centena e o milhar
  entraram com a Unit 3 da série de dados ("três mil linhas"). O que **não**
  está coberto é o algarismo com separador: `3,000` normaliza para `3 000`, e
  por isso o `d-145` traz essa forma em `accept`.
- Fala de filme/série vem **envolta em aspas** no CSV (o diálogo do Pets, na
  Unit 3). Tire as aspas ao importar: a correção ignora pontuação, mas sem isso
  elas aparecem na resposta mostrada na tela. Cuidado com o caso em que a aspa
  fecha antes do ponto final (`"...every day".`).
- **Travessão, aspas curvas e reticências (`–`, `—`, `“ ”`, `’`, `…`) já saem na
  normalização** e podem ficar no cartão como vieram do CSV (o `t-359` traz
  `Put yourself out there – on or offline.` com travessão). Travessão e hífen
  viram espaço, os apóstrofos tipográficos viram `'` e o resto cai no filtro de
  pontuação — quem digita com hífen e teclado sem acento acerta igual. O
  autoteste confere isso sozinho: para todo cartão, a versão só-ASCII **e** a
  versão tipográfica da resposta precisam dar `certo`, nos dois sentidos.
- O enunciado em português usa **fala reduzida** (`tô`, `tá`, `pra`) em vários
  decks. No sentido PT → EN isso não atrapalha: o português é só o enunciado
  exibido, nunca comparado. **Se algum dia o módulo inverter o sentido** (mostrar
  o inglês e pedir o português), aí essas formas precisam ser normalizadas antes
  de comparar — junto de `você`/`vc`, `está`/`tá` e `para`/`pra`.
- Enunciado em português repetido entre cartões **precisa de `accept` cruzado**
  — cada um aceitando a resposta do outro, senão uma resposta certa é reprovada.
  Hoje não há nenhum par assim (a poda tirou `t-75`, `t-98`, `t-231` e `t-347`),
  mas o autoteste continua detectando e cobrando quando aparecer. Atenção: esse
  cruzamento e a trava de resposta intercambiável puxam para lados opostos — se
  um enunciado repetido voltar, o certo é **juntar os dois cartões em um**, com
  as duas respostas em `accept`, não manter dois cartões gêmeos.
- Se o enunciado em português trouxer duas glosas (`Você não deveria. / Não
  precisava!`), deixe uma frase só no `pt` — o enunciado tem que ser traduzível
  — e mande a outra para `note`.
- A correção (`transNormalize`, `gradeTransAnswer`, `transDiffWords`) fica no
  próprio `js/data-translate.js`, porque são funções puras sobre os cartões.
  Ela ignora acento, caixa, pontuação, hífen e contração (inclusive `gonna` ==
  `going to` e `7 a.m.` == `7 AM` == `7am`), e distingue erro de digitação
  (`quase`) de erro de inglês (`diferente`).
- **`'s` e `'d` são ambíguos** e não saem por lista fixa: `my name's Seaburn` é
  "is", `my friend's child` é posse, `he's gone` é "has", `I'd like` é "would" e
  `I'd been` é "had". `transNormalizeVariants()` gera **todas as leituras dos dois
  lados** da comparação e basta uma bater — a forma contraída e a longa valem
  igual, sem reprovar quem escreve a posse sem apóstrofo. Por isso esses dois
  **não** entram em `TRANS_CONTRACTIONS`; as demais contrações (`'re`, `'ve`,
  `'ll`, `'m`, `n't`) entram, porque têm leitura única.
- **`ain't` é o caso mais ambíguo de todos** e vale por `am not`, `is not`,
  `are not`, `has not` e `have not`. Não cabe na `TRANS_CONTRACTIONS`, que troca
  uma forma por **uma** leitura; entra pela mesma porta do `'s` e do `'d`, com
  as leituras saindo do **sujeito que vem antes** (`TRANS_AINT_READINGS`). É o
  que faz quem escreve `He hasn't got the guts` acertar o cartão do `ain't` —
  e a tabela por sujeito é o que impede o corretor de passar a aceitar
  `he am not`. O deck de Immersion Time da Unit 13 é inteiro sobre essa forma,
  e cada cartão de lá ainda leva em `accept` a frase sem a dupla negativa, que
  é como a gramática da escola pediria.
- Guardas para não passar a aceitar inglês inexistente, em `transReadings()`:
  nada de `'s` valendo verbo depois de `this/these/those` ou de pronome de
  sujeito (`you's`), nem depois de sibilante (`Friends's`); e `TRANS_S_NEVER_POSSESSIVE`
  impede `its` de valer por `it's`.
- **Apóstrofo resolvido por acidente é o que já escondeu bug duas vezes.** O
  `o'clock` do `t-1012` passava porque a segunda etapa da normalização apaga
  apóstrofo sobrando — mas quem escrevesse "nine o clock" separado era
  reprovado. A rede cobra cobertura explícita de toda palavra com apóstrofo que
  não seja `'s`, `'d` ou `ain't`, e o conserto é uma linha na
  `TRANS_CONTRACTIONS` (lá estão `["o'clock", "oclock"]` e `["o clock",
  "oclock"]`, os dois sentidos). Foi a mesma rede que achou o `gotcha` e o
  `c'mon`.
- **Contração nova numa unidade futura o teste acusa sozinho.** Toda palavra com
  apóstrofo nos cartões é conferida: se termina em `'re`, `'ve`, `'ll`, `'m` ou
  `n't` e não está em `TRANS_CONTRACTIONS`, o autoteste falha nomeando o cartão.
  O conserto é uma linha na lista. `'s` e `'d` não precisam de nada. Ao importar uma unidade nova, veja
  se ela trouxe contração ou gíria ainda não coberta e acrescente em
  `TRANS_CONTRACTIONS` — vale para o banco inteiro, então rode o autoteste
  depois para conferir que nenhuma unidade antiga quebrou.
- `TRANS_STORAGE_KEY` guarda **histórico por deck**, não o resultado de uma
  rodada: `{ date, decks: { deckKey: { pct, correct, total, date } } }`. Cada
  rodada **mescla** — só os decks praticados são atualizados, os outros mantêm a
  nota da última vez. Suba a chave (`_r3` → `_r4` → …) se o formato mudar de novo.
  Havia uma migração única do `_r2` (chaves sem prefixo de unidade) em
  `loadTransDeckStats()`. Ela mapeava tudo para os decks da Unit 1 do curso,
  que deixaram de existir quando a unidade foi refeita com a série de dados —
  sem deck de destino não havia mais o que migrar, e ela saiu. O dado velho
  fica órfão no `localStorage`, sem efeito.
- **Uma nota só: `state.transGrades`.** Ela serve ao placar da rodada e à
  porcentagem por deck, e `transIsHit()` é a régua das duas.
  - **Contam como acerto:** `certo`; `quase` (o inglês produzido estava certo,
    só a digitação escorregou); e `aceitoManual` — a pessoa apertou "My answer
    is also correct".
  - **Não contam:** `diferente` e `naoLembro`.
  - **Por que a autoavaliação conta.** Ela não é uma segunda tentativa: é a
    pessoa corrigindo *o corretor* sobre a primeira resposta, quando a tradução
    dela estava boa e não estava em `accept`. Foi o caso do `t-382`, que
    aceitava "Sure! Thanks!", "Sure! Thank you!" e "Of course! Thanks!" mas
    reprovava justamente "Of course! Thank you!". Excluir esse cartão da
    porcentagem punia a pessoa por uma falha nossa.
  - **O que garante que continua sendo "de primeira"** é `state.transRevealed`:
    `submitTransAnswer()` e `skipTransCard()` recusam cartão já revelado, então
    cada cartão tem exatamente um veredito submetido. Não é preciso um segundo
    mapa para congelar nada — e é por isso que o antigo `transFirstGrades`,
    que existia só para excluir o `aceitoManual`, foi removido. **Se algum dia
    o "Back" passar a permitir responder de novo, aí sim volta a ser preciso
    congelar o primeiro veredito** — o `transRevealed` é a peça que segura tudo.
  - Quando a autoavaliação é usada muito num mesmo cartão, o conserto certo não
    é mexer na régua: é cadastrar a variação em `accept` ou em
    `TRANS_SYNONYMS`, para a pessoa não precisar do botão.
- O card da página inicial **não** mostra resultado geral de propósito: com muitos
  decks, uma média só não diz onde o estudo está fraco. O feedback fica na tela de
  escolha de decks, uma porcentagem à direita de cada deck.
- **Rodada de correção** (`startTransRetry()`, primeiro botão da tela de resultado):
  refaz só os cartões que ficaram errados, não o deck inteiro. Ela marca
  `state.transIsRetry`, e com esse sinal `finishTransRound()` **não grava** o
  histórico do deck — refazer só os erros acertando tudo gravaria um 100% que não
  representa o deck. A porcentagem de um deck só é recalculada quando ele é
  praticado inteiro.
  **Isso precisa ficar explícito na tela**, senão parece que a gravação quebrou:
  a tela de resultado da correção mostra a porcentagem que **fica valendo** em
  cada deck e deixa "Redo the whole deck" como ação principal. Um aviso genérico
  não basta — foi exatamente assim que a dúvida apareceu na prática.
- **Cuidado com o campo de digitação:** são os três campos do projeto
  (`#trans-input` aqui, `#conv-input` no módulo da conversa e o `<textarea>`
  `#interview-input` na entrevista), e a regra vale para os três. Nunca
  chame `render()` enquanto a pessoa digita (o `innerHTML` é reescrito inteiro e
  leva junto o campo, o foco e o cursor) e nunca coloque texto digitado ou frase
  de cartão dentro de atributo HTML — o `escapeHtml` do projeto não escapa aspas.

## Regras do módulo "Job Interview"

As perguntas que caem em toda entrevista (`INTERVIEW_QUESTIONS`, em
`js/data-interview.js`), com **as respostas do próprio dono** — não respostas
genéricas. O exercício é reproduzir a resposta padrão dele até sair sem pensar.

**Toda pergunta declara o seu `kind`:**

- **`kind:"mirror"`** — a resposta padrão já foi escrita. **Só estas entram na
  rodada.** Existe gabarito: o texto digitado é comparado com o da resposta.
- **`kind:"soon"`** — a resposta padrão ainda não existe. A pergunta fica
  **fora da rodada** e aparece na tela inicial (e no fim da rodada) como o que
  falta escrever. O que ela guarda é o material para escrever essa resposta:
  `porque` (por que o entrevistador pergunta) e `pontos[]` (o que a resposta
  precisa cobrir). O `modelo` dela é só um exemplo de ponto de partida.

**O combinado é um espelho por vez:** o dono pratica uma pergunta até ela sair
inteira, então escreve a resposta padrão da próxima. Quando ela chegar, a
pergunta vira `mirror` — troque `pontos` por `partes[]` e ponha a resposta
inteira no `modelo`. Hoje há quatro espelhos: a pergunta 1 ("Tell me about
yourself."), a 2 ("I noticed a few changes in the last two years — can you walk
me through them?"), a 3 ("Walk me through a recent project.") e a 4, a das
ferramentas da vaga. Faltam a 5 (pretensão salarial) e a 6 (as perguntas para o
entrevistador).

- **O enunciado muda quando a resposta chega, e isso é o normal.** A posição 2
  era "Why are you looking to leave your current role?" e a 4 era "What's your
  experience with Power BI?" — as duas viraram a pergunta como ela é feita de
  verdade, porque é essa que a resposta responde. A `soon` é um lugar reservado,
  não um texto fechado.
- **O enunciado é o que o recrutador PEDE, não a moldura antes dele.** A
  pergunta 4 chegou com três frases, e a primeira só prepara o terreno ("Now I'd
  like to go through the technical requirements with you…"). O que ficou no
  `question` é o pedido, em uma linha: ele é rótulo de card e de etiqueta, e um
  parágrafo ali estoura as duas telas.

### A pergunta é a unidade

- **Cada pergunta tem os SEUS blocos, o seu histórico e as suas rodadas.** A
  navegação é card da tela inicial → **escolha da pergunta** → escolha dos
  blocos → rodada, igual a unidade → decks → rodada do módulo de tradução.
  `getInterviewBlocks(id)` filtra por pergunta; sem argumento devolve todos, que
  é o que as redes de teste percorrem.
- **Nada atravessa de uma resposta para a outra:** a escolha lista só os blocos
  da pergunta aberta, "Select all" marca só os dela, a rodada descarta chave de
  outra pergunta e o "Next block" do resultado aponta para a mesma resposta.
  Mandar para o bloco 1 de outra pergunta no meio de uma resposta seria trocar
  de assunto, e o teste do módulo trava as quatro pontas.
- **A tela de escolha da pergunta aparece sempre**, mesmo com uma só. É a lição
  do `openTransDecks()`: o atalho que pulava a tela virou caminho morto e criou
  um laço no botão de voltar.
- A grade das perguntas reusa `.unit-grid`/`.module-card` da grade de unidades.
  Pergunta ainda sem resposta padrão aparece em tracejado, com **"No standard
  answer yet"** — é o mesmo estado do "No decks yet", e serve de roteiro do que
  falta escrever.
- **O número de blocos é da resposta, não uma tabela.** A pergunta 1 tem
  quatro blocos, a 2 tem quatro, a 3 tem cinco e a 4 tem seis. Nas três últimas o corte
  é o parágrafo em que a resposta foi escrita (na 4 o dono já os entregou
  separados e nomeados). Cortar para igualar partiria um parágrafo no meio, e
  parágrafo é a unidade em que a resposta é dita.
- **Quando a resposta chega já em blocos, respeite a divisão e a ORDEM.** Na
  pergunta 4 a ordem é a tática: o gap só funciona depois do que é forte, e a
  ponte só funciona depois do gap. Na 3 é a mesma coisa: o problema só pesa
  depois do contexto, o número só vale depois do que foi construído, e o passo
  seguinte é o que mostra que ele sabe onde a rotina ainda não chegou. Um bloco pode ter mais de um parágrafo (o
  bloco 2 dela tem dois, um por ferramenta) — a emenda normaliza o espaço em
  branco, então isso não muda o `modelo`.
- **O `funcao` sai do que o dono escreveu junto da resposta**, quando ele
  explica para que serve cada bloco; o que faltar, escreva e diga a ele que
  escreveu. A `dica` é a entrega em voz alta.

**Já houve um `kind:"open"`** (responder livre e marcar um checklist de
autoavaliação) e ele **saiu**: com todas as perguntas indo virar espelho, a
tela dele era caminho morto, e caminho morto no `app.js` é o que o projeto
tira. Está no histórico do git se um dia a ideia voltar. O que ficou da época
são os `pontos`, que agora servem de roteiro de escrita, não de nota.

### A pergunta-espelho

- A resposta vive em **`partes[]`, um bloco por tópico** (na pergunta 1 são
  quatro: quem você é, de onde veio, o que construiu, o que procura), e o
  `modelo` guarda a resposta inteira emendada. Cada bloco tem `topic` (o rótulo
  que a tela mostra, em inglês), `en` (o que tem de ser escrito) e as duas
  orientações do dono: `funcao` e `dica`.
- **A ordem das duas orientações é regra, não enfeite.** A `funcao` diz o que
  aquele bloco precisa fazer ("dar uma etiqueta mental para ela já na primeira
  frase") e aparece **antes** de escrever, junto da contagem de palavras — por
  isso ela **não pode citar palavra da resposta**, e o validador procura
  qualquer trio de palavras do `en` dentro dela. A `dica` é como dizer o bloco
  em voz alta e cita palavra em inglês de propósito ("“analysis” é
  uh-NAL-uh-sis"), então só aparece **depois** de conferir, sob o rótulo
  `Delivery`. Trocar a ordem entrega a resposta; o teste do módulo trava as
  duas pontas.
- **Bloco de uma frase só existe e é de propósito**: o primeiro da pergunta 4
  ("Sure, let me go through them one by one.") tem nove palavras, e a graça
  dele é parar ali. Foi por um bloco assim que a faixa do validador abriu para
  8 a 80 palavras.
- **Cada bloco é praticado como um DECK**, com tela de escolha e histórico
  próprio, igual ao módulo de tradução. O combinado é levar um bloco a 100%
  antes de pegar o próximo, então a tela de escolha mostra a nota de cada um e
  a rodada é a lista de blocos marcados. Dá para marcar mais de um e encadear.
- **Três formas já foram tentadas e descartadas, nesta ordem:** treze partes de
  uma frase cada (picado demais), a resposta inteira numa caixa só (duzentas
  palavras de memória é demais nesta etapa) e os cinco blocos numa fila
  obrigatória (não dá para treinar um só). Se mudar de novo, lembre que o
  `modelo` precisa continuar sendo a emenda exata dos blocos.
- **Reescrever um bloco NÃO custa mais o histórico do módulo.** Cada nota
  gravada leva a **marca do texto** do bloco (`interviewBlockStamp()`: as
  palavras normalizadas, resumidas num número), e `loadInterviewStats()` joga
  fora a nota cuja marca não bate com o texto de hoje — só a dela. Antes disso
  a única saída era subir a `INTERVIEW_STORAGE_KEY`, e um bloco reescrito
  zerava as quatro respostas; foi o que aconteceu no `_r5`. A marca usa o
  `transNormalize()`, então mexer só na pontuação não joga a nota fora, e
  trocar uma palavra joga.
  Nota antiga, sem marca, é julgada pelo **total de palavras** — é o único
  campo dela que acompanha o texto, e é regra de transição: tudo que for
  gravado daqui para a frente tem marca. Chave de bloco que não existe mais
  sai do histórico no mesmo lugar.
- Teste que repete a chave do `localStorage` por escrito falha por estar velho
  e não por bug — o smoke lê `INTERVIEW_STORAGE_KEY` e `TRANS_STORAGE_KEY` da
  própria página.
- **A tela não dá deixa em português**: mostra a pergunta na etiqueta, o
  **tópico** do bloco como enunciado e o campo. Houve uma versão com a frase em
  português acima do campo e ela saiu: ali a deixa entrega a resposta.
- **A nota é por PALAVRA, e essa é a decisão central do módulo.** Mesmo num
  bloco de 40 palavras, o veredito inteiro do `gradeTransAnswer()` não serve de
  nota: uma palavra trocada e uma resposta inventada dão as duas "diferente".
  Quem conta é o **`transDiffWords()`** (o mesmo diff do módulo de tradução),
  dentro do `interviewCheckText()`: a nota é quantas palavras saíram, e a tela
  marca em verde o que faltou e risca o que sobrou.
- **Contração escrita por extenso e typo custam uma palavra, de propósito.**
  "I am" onde a resposta tem "I'm" aparece marcado: num espelho a meta é dizer
  ESTA resposta. A `note` da tela avisa isso, para a marca não parecer bug.
- **Só dá 100% quando não falta nada** (`interviewPct()`): 209 de 210 arredonda
  para 100 e anunciar isso seria mentira num módulo cuja graça é a palavra
  exata, então o resto trava em 99. Com o 100% virando o critério para passar
  de bloco, esse arredondamento não é detalhe.
- **Não cadastre `accept` com outra formulação**, pelo mesmo motivo.
- O validador confere que cada bloco conta 100% de si mesmo, que nenhum tem
  campo `pt`, que o bloco cabe numa tela (8 a 80 palavras), que a `funcao` não
  entrega a resposta, que o `modelo` é a emenda dos blocos e que a soma deles é
  o total que a tela anuncia.

### A nota e o histórico

- Por bloco: palavras reproduzidas / palavras do bloco. Pular ("I don't
  remember") conta zero e **não tira palavras do denominador**.
- Da rodada: a soma dos blocos escolhidos. Com um bloco só, a tela de resultado
  esconde o placar por bloco, que seria uma linha repetindo o total.
- **O histórico é por bloco e MESCLA**, como o `TRANS_STORAGE_KEY` do módulo de
  tradução: `{ date, blocos: { blockKey: { pct, acertos, total, date } } }`.
  Praticar o bloco 2 não pode apagar a nota do bloco 1 — é isso que sustenta o
  "leve um a 100% antes de ir para o próximo", e o teste trava a mescla.
- **A chave do bloco é prefixada pela pergunta** (`i-1-b1`): o "bloco 1" da
  próxima resposta não é este, e sem o prefixo as notas se misturariam. Mesma
  razão das chaves de deck serem prefixadas pela unidade.
- Ao trocar o banco de perguntas ou o formato do histórico, suba
  `INTERVIEW_STORAGE_KEY` em `js/app.js` (`_r1` → `_r2` → …). **Acrescentar uma
  pergunta não é trocar o banco:** as chaves das outras não mudam, e subir a
  chave apagaria a nota de quem está no meio do "leve um bloco a 100%". Suba
  quando o **formato** do histórico mudar. Texto de bloco reescrito não pede
  mais chave nova: quem resolve isso é a marca do texto (acima), que apaga só a
  nota do bloco afetado. Foi por não existir ainda que o `_r4` e o `_r5`
  zeraram tudo. Subir a chave apaga o histórico de TODAS as respostas, porque
  ela é uma só — se precisar mesmo subir, diga isso ao dono.

### A tela

- **O campo é um `<textarea>`** (`#interview-input`, o terceiro campo do
  projeto). O `oninput` guarda o rascunho em `state.interviewDraft` via
  `saveInterviewDraft()`, que **nunca** chama `render()`: abrir o modal de
  saída reescreve o `#app`, e sem o rascunho guardado a pessoa perderia o que
  escreveu.
- A navegação é: card da página inicial → **escolha da pergunta** → escolha dos
  blocos → rodada → resultado. O resultado oferece refazer os mesmos blocos,
  **ir para o próximo bloco** da mesma resposta (o primeiro que ainda não está
  em 100%), voltar à escolha dos blocos ou trocar de pergunta.
- A tela de escolha reusa as classes do módulo de tradução (`.trans-deck-list`,
  `.trans-deck-option`, `.trans-deck-score`): é a mesma tarefa, e duplicar CSS
  por módulo só cria divergência visual.
- O progresso da rodada só aparece com mais de um bloco escolhido.

## Regras do módulo "Analytics Engineer prep"

O pitch do projeto do dono (o pipeline de OEE), em `js/data-project.js`, para
ele treinar até sair sem pensar — **nos dois idiomas**.

- **Um motor, dois bancos.** As telas do espelho (escolha da unidade, escolha
  dos blocos, rodada, resultado), a nota por palavra, a marca do texto e o
  histórico que mescla são os do módulo 04. O 05 é um **segundo banco**
  (`PROJECT_UNITS`) para o mesmo motor: `INTERVIEW_MODULES` em `js/app.js` diz,
  por módulo, qual banco, qual chave de histórico e três textos de tela — e
  nada mais. As funções do motor (`getInterviewRound`, `getInterviewBlocks`,
  `getInterviewBlockByKey`, `getInterviewQuestionById`) recebem o banco como
  último argumento, e sem ele usam o da entrevista.
  **Não duplique as telas por módulo**: é o caminho curto e a próxima
  divergência a consertar. É a mesma decisão que faz três módulos usarem o
  corretor do `js/data-translate.js`.
- **Cada IDIOMA é uma unidade** (`p-en` e `p-pt`), com os mesmos cinco blocos,
  o mesmo conteúdo e os mesmos números — e com histórico próprio. A chave do
  bloco traz o idioma (`p-pt-b3`), como a da pergunta traz a pergunta.
- **O campo do texto a reproduzir chama `en` nos dois idiomas.** O nome veio do
  módulo 04 e quer dizer "o texto que tem de ser escrito", não "o inglês" — no
  `p-pt` o que está lá é português. O que continua proibido é o campo `pt` de
  deixa: nenhum dos bancos dá a frase pronta na outra língua.
- **A `funcao` é a mesma nos dois idiomas** (o bloco faz o mesmo trabalho em
  inglês e em português) e **a `dica` muda**, porque entregar nas duas línguas
  não é a mesma coisa. O teste do módulo trava as duas coisas.
- **O histórico mora em `PROJECT_STORAGE_KEY`**, separado do da entrevista.
  Praticar o pitch não pode encostar na nota do módulo 04, e o teste confere
  isso nas duas direções.
- Os blocos do pitch são **maiores** que os de uma resposta de entrevista (o
  maior tem 86 palavras), e foi por isso que a faixa do validador subiu para
  8 a 95 palavras. A faixa vale para os dois bancos.
- **Validador e testes valem para os DOIS bancos.** O `validar.js` percorre uma
  lista (`BANCOS`), então banco novo entra ali e já nasce coberto; o
  `testes/projeto.js` cuida do que é só do 05 (os dois idiomas, a separação do
  histórico, o card da tela inicial).

## Antes de publicar

**A bateria mora em `testes/`, no próprio repositório, e roda inteira com um
comando:**

```sh
sh testes/rodar.sh 13     # o número é a unidade do smoke; sem ele, a última
```

Ela já viveu numa pasta temporária de sessão e foi perdida junto com o
contêiner — a rede que pega bug é o ativo mais caro do projeto e não pode
depender da máquina que a escreveu. O `testes/README.md` diz o que cada arquivo
defende; a lista abaixo é o que a bateria confere, e serve para conferir se
algum teste foi perdido ou enfraquecido.

Os testes de dado rodam só com o `node`, em um segundo, porque o `comum.js`
carrega o `js/app.js` com um esqueleto de DOM. Isso importa: dá para conferir a
**porcentagem que a tela mostra**, e não só a régua que a calcula — era
exatamente essa diferença que escondia o bug dos 11%.

- `node --check` nos seis arquivos de `js/`
- Validar os bancos: toda categoria com teste e prática, 4 opções e 4 explicações,
  `correct` dentro do intervalo, ids únicos; nos cartões de tradução, todo `deck`
  existente e a contagem por deck igual à do CSV **menos os cartões da lista de
  poda** (o comentário no topo de `js/data-translate.js`). A contagem conferida
  no dia da importação fica em `testes/contagens.json`: unidade nova atualiza o
  arquivo de propósito, cartão que desaparece sem querer falha o teste
- Autoteste do corretor de tradução: para todo cartão, a própria resposta (`en`) e
  cada string de `accept` precisam ser corrigidas como `certo`
- Sonda da tradução literal: para todo cartão com literal cadastrada em
  `testes/literais/uNN.json`, a tradução mais óbvia do português precisa dar
  `certo` — e toda carta da unidade precisa ter literal, senão cartão novo
  passa batido
- Teste da porcentagem por deck: numa rodada com um acerto, um typo, uma resposta
  diferente aceita na autoavaliação e um "Não lembro", **a tela de resultado e o
  histórico do deck têm de mostrar os mesmos 75% (3/4)** — é uma régua só. Se
  der 50%, o `aceitoManual` voltou a ser excluído; se der 100%, o "Não lembro"
  passou a contar. O teste também confere que `transFirstGrades` não voltou ao
  `state`
- Teste da rodada de correção: errando 4 de 9 cartões e depois acertando os 4 na
  correção, o histórico do deck precisa continuar em 56% (5/9) — se virar 100%,
  a correção voltou a gravar por cima
- **Porcentagem do módulo da conversa nas duas telas:** respondendo a prática
  dirigida com um ciclo de certo / certo / typo / autoavaliação / erro, a tela
  de resumo tem de mostrar a mesma fração que o teste mostraria, e as linhas por
  padrão têm de somar o total. Contar quantos exercícios foram respondidos **não
  basta** — era só isso que o smoke conferia, e por isso o resumo da prática
  passou duas rodadas devolvendo 7% com tudo certo
- **Módulo da entrevista:** a escolha de blocos e a rodada dirigidas pelas
  funções de verdade (marcar, começar, campo, submit, next) — a porcentagem que
  a **tela** mostra tem de ser a mesma que a régua calcula e a mesma que fica
  gravada; pular dá 0% e não tira palavras do denominador; o rascunho sobrevive
  a abrir e fechar o modal de saída; e o texto digitado sai escapado, nunca como
  HTML. Na contagem: o próprio bloco dá 100%, trocar uma palavra custa
  exatamente uma, e 209 de 210 mostra 99%, não 100%. **O histórico por bloco
  mescla:** praticar o bloco 2 não pode apagar a nota do bloco 1, e a tela de
  escolha mostra as duas. **A pergunta é uma unidade:** a grade abre só as
  perguntas que já têm resposta padrão, a escolha de uma resposta não lista
  bloco de outra, "Select all" marca só os da pergunta aberta, uma rodada
  chamada com chaves de duas respostas fica na primeira, o "Next block" nunca
  aponta para outra resposta e praticar a segunda não apaga o histórico da
  primeira. **A marca do texto:** a nota de um bloco reescrito some sozinha, a
  dos outros fica, chave de bloco que não existe mais sai, a nota gravada hoje
  nasce com marca, mexer só na pontuação não apaga nada e trocar uma palavra
  apaga. As palavras dos blocos somam a resposta inteira O teste ainda registra **por que** a régua é por
  palavra: o veredito inteiro do corretor dá "diferente" tanto para uma palavra
  trocada quanto para uma resposta inventada — num par de **frases sintéticas**,
  porque rodar isso sobre um bloco curto dá "quase" (a tolerância de digitação
  engole uma palavra numa frase de doze). **A `funcao` aparece antes de escrever
  e a `dica` só depois de conferir.** **Nenhuma pergunta sem resposta
  padrão pode entrar na rodada** — nem no `getInterviewRound()` nem na tela
- **Módulo do pitch (05):** os dois idiomas existem com os mesmos blocos, o
  mesmo tópico e a mesma `funcao`; escrever o português não conta como o
  inglês; a tela de escolha pergunta o IDIOMA; uma rodada não mistura os dois;
  a nota do pitch vai para a chave do 05 e **não encosta** na do 04, nem o
  contrário; trocar de módulo esquece a unidade aberta
- Teste das unidades: 15 na grade, só as carregadas com link, toda chave de deck
  começando com a chave da sua unidade, nenhum deck vazando de uma unidade para
  outra, e o histórico gravado no formato antigo migrando para a chave com prefixo
- Cruzamento dos enunciados repetidos: dois cartões com o mesmo `pt` precisam
  aceitar a resposta um do outro
- Nenhuma resposta intercambiável: nenhuma string de `en` ou de `accept` pode
  ser corrigida como `certo` em mais de um cartão
- Campo `ctx`: só string curta e não vazia, e **nenhuma** delas pode ser
  corrigida como `certo` nem aparecer em `transExpectedAnswers` — a situação é
  enunciado, nunca resposta
- Sinônimos nos dois sentidos: para todo cartão, trocar na resposta uma palavra
  de `TRANS_SYNONYMS` pela equivalente precisa dar `certo` — e os pares
  documentados têm caso dirigido próprio, porque a rede só percorre o que está
  na tabela e não acusa a remoção de um par. Esses casos dirigidos são **frases
  sintéticas**, não cartões do banco: a versão anterior apontava para `t-36`,
  `t-21`, `t-16`, `t-77` e `t-91`, e quebrava a cada unidade refeita com a
  série de dados — que apaga os cartões antigos daquela unidade
- Número por extenso: `twenty five`, `thirty one`, `ninety nine`,
  `three thousand`, `two hundred`, `a hundred twenty` e `three thousand five
  hundred` precisam normalizar igual a `25`, `31`, `99`, `3000`, `200`, `120`
  e `3500` — e `a table` precisa continuar sendo artigo, não número
- Fala reduzida sem apóstrofo: `lemme`, `gimme`, `Imma`, `gotcha` e companhia
  não têm apóstrofo, então a rede das contrações não as enxerga — há uma lista
  própria no autoteste que falha nomeando o cartão quando uma delas aparece sem
  estar em `TRANS_CONTRACTIONS`. Foi ela que achou o `gotcha` do `t-233`, que
  reprovava "Got you!" desde a Unit 4
- `ain't` nos dois sentidos: `I ain't got` == `I haven't got`, `he ain't got` ==
  `he hasn't got`, `he ain't` == `he isn't`, `we ain't gonna` == `we aren't
  going to` — e `he am not` e `I is not` precisam continuar sendo reprovados
- Contração nos dois sentidos: para toda resposta do banco, a versão contraída e
  a expandida precisam dar `certo` — e `This's`, `Friends's`, `you's`, `its` por
  `it's` e `they're` por `their` precisam continuar sendo reprovadas
- Tipografia nos dois sentidos: para toda resposta do banco, a versão só-ASCII
  (`–`/`—` → `-`, `’` → `'`, `”` → `"`, `…` → `...`) e a versão tipográfica
  precisam dar `certo`
- Rede das unidades futuras: nenhum apóstrofo dos cartões pode ficar sem
  cobertura, e as frases sintéticas (`he's gone` == `he has gone`, `I'd like` ==
  `I would like`, `I'd been` == `I had been`, `could've`) precisam dar `certo`
  mesmo não existindo ainda no banco
- Smoke test no Chromium (Playwright, `executablePath: '/opt/pw-browsers/chromium'`):
  abrir `index.html` por `file://`, responder o teste inteiro, chegar no resultado
  e rodar a prática dirigida; no módulo do pitch, abrir a grade dos idiomas,
  escrever um bloco inteiro e conferir que a nota foi para a chave do 05;
  no módulo de tradução, escolher um deck e passar por
  um acerto, um erro de digitação, uma resposta diferente (com a autoavaliação) e
  um "Não lembro"; na entrevista, responder uma pergunta, pular outra, marcar e
  desmarcar o checklist e conferir que o texto digitado sobrevive ao modal de
  saída — conferindo que não há erro de JS
  (o erro de certificado do Google Fonts é do proxy do ambiente, pode ignorar)
