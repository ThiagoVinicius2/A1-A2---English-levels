/* ============================================================
   MÓDULO 04 — "Job Interview" (entrevista em inglês)

   A pergunta vem em inglês e a pessoa escreve a resposta, em inglês. Cada
   pergunta declara o seu `kind`:

   - `kind:"mirror"` — a resposta padrão desta pergunta JÁ existe, escrita pelo
     dono, e o exercício é reproduzi-la até sair sem pensar. **Só estas entram
     na rodada.** Aqui existe gabarito: o texto digitado é comparado com o da
     resposta, parte por parte, pelo mesmo corretor do módulo de tradução
     (contração, caixa, pontuação e erro de digitação já resolvidos lá). A
     resposta vive em `partes[]`, **um bloco por tópico** — na pergunta 1 são
     quatro: quem você é, de onde veio, o que construiu e o que procura —, e o
     `modelo` guarda a resposta inteira emendada. A tela não dá
     deixa em português: mostra a pergunta, o **tópico** do bloco e o campo.
     A resposta inteira numa caixa só já foi tentada e não funcionou nesta
     etapa: são quase duzentas palavras de memória, e o dono pediu para
     separar.

     Cada bloco leva duas orientações, e **a ordem em que elas aparecem é
     regra**: a `funcao` diz o que aquele bloco precisa fazer e aparece
     ANTES, junto da contagem de palavras — por isso ela não pode citar
     palavra nenhuma da resposta (o validador confere isso, procurando
     qualquer trio de palavras da resposta dentro dela). A `dica` é como
     dizer o bloco em voz alta e cita palavra em inglês de propósito, então
     só aparece DEPOIS de conferir, no lugar onde ela serve. As duas são
     conteúdo pedagógico, então em português; o rótulo "Delivery" é
     interface, então em inglês.
   - `kind:"soon"` — a resposta padrão ainda não foi escrita. A pergunta fica
     **fora da rodada**, e o que ela guarda (`porque` e `pontos`) é o material
     para escrever essa resposta: por que o entrevistador faz a pergunta e o
     que uma resposta forte precisa cobrir. O `modelo` é uma resposta de
     exemplo, de analista de dados, para servir de ponto de partida — não é
     gabarito de nada.

   O combinado é um espelho por vez: o dono pratica uma pergunta até ela sair
   inteira, escreve a resposta padrão da próxima, e aí ela vira `mirror` — o
   `modelo` passa a ser a resposta dele (não mais um exemplo), o `kind` muda e
   os `pontos`, que eram o roteiro de escrita, saem.

   **Cada pergunta é uma UNIDADE.** Os blocos são dela, o histórico é dela e a
   rodada nunca atravessa de uma resposta para outra: a navegação é escolher a
   pergunta, escolher os blocos e praticar, igual a unidade → decks → rodada do
   módulo de tradução. Por isso a chave do bloco é prefixada pelo id da
   pergunta (`i-2-b3`), e o `getInterviewBlocks(id)` filtra por ela.

   O número de blocos é da resposta, não uma tabela: hoje são quatro, quatro,
   cinco e seis. O corte é o parágrafo em que a resposta foi escrita — cortar
   para igualar partiria um parágrafo no meio, e parágrafo é a unidade em que
   a resposta é dita.

   Idioma: a pergunta e o modelo são o inglês que a pessoa vai produzir. O
   `porque` e os `pontos` são a orientação — conteúdo pedagógico, então em
   português.
   ============================================================ */

const INTERVIEW_QUESTIONS = [
  /* ---- Pergunta 1: resposta-espelho ----
     Esta é a resposta padrão do dono, escrita por ele. O exercício é
     reproduzi-la: o texto digitado é comparado parte por parte com o que está
     aqui, e o corretor é o mesmo do módulo de tradução. Por isso a resposta é
     guardada em BLOCOS — um tópico por vez. Mandar escrever a resposta
     inteira de uma vez não ensina nada: o erro apareceria todo junto no fim,
     sem dizer qual frase escapou.

     A nota não é um veredito só: mesmo num bloco de 40 palavras, "certo ou
     errado" seria inútil — uma palavra trocada já derruba a comparação
     inteira. Quem conta é o `transDiffWords()` do módulo de tradução, palavra
     por palavra: a nota é quantas palavras da resposta saíram, e a tela
     mostra quais faltaram e quais sobraram. As palavras dos blocos somam a
     resposta inteira — o validador confere essa soma.

     Não cadastre `accept` com outra formulação: o objetivo é dizer ESTA
     resposta, não uma parecida. */
  { id: "i-1",
    kind: "mirror",
    tag: "Opening",
    question: "Tell me about yourself.",
    porque: "É a primeira pergunta e serve para você escolher a história que o resto da "
          + "entrevista vai seguir. A sua resposta padrão vem em quatro blocos: escreva cada "
          + "um de memória, e a tela marca palavra por palavra o que saiu, o que faltou e o "
          + "que sobrou. No fim do quinto você lê a resposta inteira.",
    partes: [
      { topic: "Who you are and what you do",
        funcao: "Dizer quem você é e o que faz em três frases, e fechar com a sua posição "
              + "dentro da área — é ela que diz que tipo de analista você é.",
        dica: "A lista de ferramentas se diz corrida, sem pausa entre elas; a última frase, "
            + "não: ela é a sua opinião e pede um respiro antes.",
        en: "Sure. I'm Thiago, I work as a data analyst. I'm responsible for taking care of "
          + "numbers and analysis, and most of the time I use SQL, Python, Excel and BI "
          + "tools. I focus on the structure behind dashboards — it's the main step of a "
          + "data project." },
      { topic: "Where you came from, and the migration",
        funcao: "Explicar a virada: os anos de indústria, o cargo que já usava dados, por que "
              + "você mudou e há quanto tempo. Fecha com a frase que diz que a decisão foi "
              + "boa — sem ela a história soa como acaso.",
        dica: "É o bloco mais longo: três frases, uma pausa clara entre cada. Os nomes das "
            + "empresas se dizem devagar, e “Volkswagen” em inglês é VOLKS-wagen.",
        en: "I spent 10 years in industry — Volkswagen, Bosch, Sumitomo — and in my last "
          + "years there I worked as a process analyst, focused on manufacturing improvement "
          + "but using a lot of data in my projects. That's why I got interested in data and "
          + "made the migration. It's been around 3 years working specifically with data "
          + "tools and projects, and it was the right decision." },
      { topic: "What you built recently",
        funcao: "Dar a prova concreta: um resultado com número e uma escala com número. Dois "
              + "fatos, nada de explicação — a explicação é a pergunta seguinte.",
        dica: "Os números são o bloco inteiro: diga cada um separado e sem pressa. Se correr "
            + "aqui, a prova se perde.",
        en: "Recently I made an improvement using Python and automated one task that took 4 "
          + "hours a week — now it takes just 15 minutes. I also take care of some tables "
          + "with more than 20 million rows." },
      { topic: "What you are looking for",
        funcao: "Fechar amarrando a sua história à vaga: o ambiente que você procura e para "
              + "onde quer crescer. Nunca termine no bloco anterior — termine aqui.",
        dica: "É o fecho: depois da última frase, silêncio. Deixe a próxima pergunta vir.",
        en: "Now I'm looking for an international team, working in English, where I can keep "
          + "doing analysis and BI — and keep growing on the technical side. That's why I'm "
          + "here." },
    ],
    modelo: "Sure. I'm Thiago, I work as a data analyst. I'm responsible for taking care of "
          + "numbers and analysis, and most of the time I use SQL, Python, Excel and BI "
          + "tools. I focus on the structure behind dashboards — it's the main step of a "
          + "data project.\n\n"
          + "I spent 10 years in industry — Volkswagen, Bosch, Sumitomo — and in my last "
          + "years there I worked as a process analyst, focused on manufacturing improvement "
          + "but using a lot of data in my projects. That's why I got interested in data and "
          + "made the migration. It's been around 3 years working specifically with data "
          + "tools and projects, and it was the right decision.\n\n"
          + "Recently I made an improvement using Python and automated one task that took 4 "
          + "hours a week — now it takes just 15 minutes. I also take care of some tables "
          + "with more than 20 million rows.\n\n"
          + "Now I'm looking for an international team, working in English, where I can keep "
          + "doing analysis and BI — and keep growing on the technical side. That's why I'm "
          + "here." },
  /* ---- Pergunta 2: resposta-espelho ----
     A segunda resposta padrão do dono, e a segunda pergunta a virar espelho. Ela
     responde ao que o recrutador vê no currículo (várias trocas em dois anos) e,
     no mesmo movimento, diz o que ele procura agora — que era a pergunta antiga
     desta posição ("Why are you looking to leave your current role?"). O
     enunciado passou a ser o que de fato é perguntado numa entrevista.

     Os quatro blocos são os quatro parágrafos da resposta, na ordem em que ele a
     escreveu: a explicação das trocas, a troca que não foi escolha dele, o que
     ele faz hoje (e por que isso é força) e o motivo principal de procurar
     outro lugar. Parágrafo é a unidade em que a resposta é dita, então o corte
     segue o parágrafo.

     Os blocos 3 e 4 foram reescritos pelo dono depois da primeira versão: antes
     eles diziam que ele queria sair do BI para a engenharia de dados; agora
     dizem que cobrir o processo inteiro é força e que o motivo principal é
     voltar a trabalhar com time global, em inglês. Os blocos 1 e 2 não mudaram
     — e, por causa da marca do texto, só os dois reescritos perderam a nota. */
  { id: "i-2",
    kind: "mirror",
    tag: "Your move",
    question: "I noticed a few changes in the last two years — can you walk me through them?",
    porque: "É a pergunta que o currículo provoca: várias trocas em pouco tempo pedem uma "
          + "explicação, e quem não a dá deixa o recrutador preencher o espaço sozinho. A sua "
          + "resposta padrão vem em quatro blocos — a explicação, a troca que não foi sua "
          + "escolha, o que você quer agora e o segundo motivo.",
    partes: [
      { topic: "The changes, and the reason behind them",
        funcao: "Assumir as trocas na primeira frase e dizer que existe um fio — depois mostrar "
              + "esse fio como evolução técnica, não como inquietação.",
        dica: "A lista no fim é uma escada e se diz como escada: uma pausa curta depois de cada "
            + "etapa, subindo. Não corra nela.",
        en: "Yes, since moving into data, I've had a few job changes. But there's a reason "
          + "behind that. Each move gave me new challenges and the chance to learn new tools. I "
          + "started with dashboards, then moved into data modeling, and later into building "
          + "data pipelines." },
      { topic: "The change that was not your call",
        funcao: "Tirar da conta a troca que não foi decisão sua, explicando o contrato sem "
              + "queixa e sem culpar ninguém. É fato, não desabafo.",
        dica: "Tom neutro e ritmo normal: foi um contrato que mudou, não uma demissão por "
            + "desempenho — se a voz pedir desculpa, o recrutador ouve problema onde não há.",
        en: "One of these changes was not my decision. My position at Quality Digital was "
          + "linked to a service contract with Boticário, and when the contract was renewed, "
          + "the Data Analyst position was not part of the new agreement." },
      { topic: "What you do today, and why it's a strength",
        funcao: "Dizer que você cobre o processo inteiro e transformar isso em força, não em "
              + "dispersão. É a frase que tira do recrutador a dúvida de onde você se encaixa.",
        dica: "A última frase é a tese do bloco: faça uma pausa antes dela e diga as duas "
            + "metades separadas, porque o contraste é o que carrega o argumento.",
        en: "Today I work across the whole process — I build the data models and I also "
          + "present the results. That's what I want to keep doing. I think it's a strength "
          + "for an analyst: I don't just build the dashboard, I know the data behind it." },
      { topic: "The main reason: a global team again",
        funcao: "Dar o motivo principal e prová-lo com experiência que você já teve, não com "
              + "vontade solta. Fecha dizendo o que mudou desde então — é isso que explica "
              + "por que agora.",
        dica: "O nome da empresa e o do time se dizem devagar: são a prova. A última frase é "
            + "o fecho da resposta inteira — depois dela, silêncio.",
        en: "The main reason I'm looking for a change is the chance to work with a global "
          + "team again, in English. I had that experience as a Process Analyst at Sumitomo, "
          + "working with the Japanese team. But since I moved into data, all my work has "
          + "been in Portuguese. That's the experience I want to have again, now as a data "
          + "analyst." },
    ],
    modelo: "Yes, since moving into data, I've had a few job changes. But there's a reason "
          + "behind that. Each move gave me new challenges and the chance to learn new tools. "
          + "I started with dashboards, then moved into data modeling, and later into building "
          + "data pipelines.\n\n"
          + "One of these changes was not my decision. My position at Quality Digital was "
          + "linked to a service contract with Boticário, and when the contract was renewed, "
          + "the Data Analyst position was not part of the new agreement.\n\n"
          + "Today I work across the whole process — I build the data models and I also "
          + "present the results. That's what I want to keep doing. I think it's a strength "
          + "for an analyst: I don't just build the dashboard, I know the data behind it.\n\n"
          + "The main reason I'm looking for a change is the chance to work with a global "
          + "team again, in English. I had that experience as a Process Analyst at Sumitomo, "
          + "working with the Japanese team. But since I moved into data, all my work has "
          + "been in Portuguese. That's the experience I want to have again, now as a data "
          + "analyst." },

  /* ---- Pergunta 3: resposta-espelho ----
     A pergunta do projeto, que mede como a pessoa PENSA e não o tamanho do que
     ela fez. A resposta do dono chegou em cinco parágrafos e cada um virou um
     bloco, que é a divisão que ela já tinha: o que era a rotina, qual era o
     problema de verdade, o que ele construiu, o resultado e o passo seguinte.

     A ordem aqui também é a tática: o problema só pesa depois do contexto, o
     número só vale depois do que foi construído, e o passo seguinte é o que
     mostra que ele sabe onde a rotina ainda não chegou.

     **Esta pergunta tem DOIS projetos**, e por isso os blocos declaram o
     `grupo`: "The data routine" (a automação da rotina do time) e "The OEE
     pipeline" (o pipeline de OEE, que já foi um módulo 05 separado e voltou
     para cá, que é onde ele é perguntado). Na entrevista cai uma pergunta só
     e ele escolhe o projeto que serve; aqui os dois ficam lado a lado, cada
     um com os seus blocos e a sua nota. */
  { id: "i-3",
    kind: "mirror",
    tag: "Project story",
    question: "Walk me through a recent project.",
    porque: "Aqui eles medem como você pensa, não o tamanho do projeto. A sua resposta padrão "
          + "vem em cinco blocos — o contexto, o problema de verdade, o que você construiu, o "
          + "resultado com número e o passo seguinte.",
    partes: [
      { topic: "What the routine was",
        grupo: "The data routine",
        funcao: "Situar em duas frases: de quem era a rotina e de onde vinham os dados. "
              + "Contexto curto, para o problema do bloco seguinte ter onde cair.",
        dica: "Comece devagar: é a abertura, e a pessoa ainda está se situando. Duas frases e "
            + "siga.",
        en: "Sure. The project was a data routine for my own team. The data comes from an "
          + "internal system." },
      { topic: "The real problem",
        grupo: "The data routine",
        funcao: "Dizer o problema óbvio (o tempo) e então descartá-lo pelo problema real: o "
              + "resultado mudava conforme quem fazia. É o bloco que mostra que você enxerga "
              + "além do cronômetro.",
        dica: "A virada está na frase do meio — faça uma pausa antes dela. É o que separa "
            + "“demorava” de “não dava para confiar”.",
        en: "It was a manual process, and it took about four hours every week. But the time "
          + "was not the main problem. The real problem was that the result changed depending "
          + "on who did it. The validation rules were only in people's heads." },
      { topic: "What you built",
        grupo: "The data routine",
        funcao: "Contar a solução em passos, na ordem em que ela roda, e fechar com a frase "
              + "que explica o ganho de verdade: a regra saiu da cabeça das pessoas e virou "
              + "código.",
        dica: "São passos: marque cada um com uma pausa curta, como quem enumera. A última "
            + "frase é o fecho do bloco, não mais um passo.",
        en: "So I rebuilt the process in Python and SQL. First, the script gets the data from "
          + "the system. Then it cleans and validates the data, always in the same order. "
          + "Then it saves the data in the format we need for analysis. Now the rules are in "
          + "the code, not in people's heads." },
      { topic: "The result, and what matters most",
        grupo: "The data routine",
        funcao: "Dar o número e, logo depois, dizer que o número não é o principal. Quem "
              + "entrega só a economia de tempo parece eficiente; quem entrega a confiança no "
              + "dado parece engenheiro.",
        dica: "Os dois números são a âncora do bloco: diga-os separados e sem pressa. Depois "
            + "do “but for me” o tom muda — é a sua opinião, não o relatório.",
        en: "Today it takes about fifteen minutes instead of four hours. That is around 190 "
          + "hours per year that we can use for analysis. But for me, the most important part "
          + "is different: now the result is the same every time. We don't have two versions "
          + "of the same number anymore." },
      { topic: "The next step",
        grupo: "The data routine",
        funcao: "Fechar mostrando que você sabe onde a rotina ainda não chegou, e que já foi "
              + "atrás disso por conta própria. É o mesmo movimento do bloco da ponte da "
              + "pergunta das ferramentas.",
        dica: "É o bloco mais curto e o fecho: diga-o inteiro, sem emendar outra ideia, e "
            + "pare. A lista do fim se diz devagar, item por item.",
        en: "The next step for this routine is orchestration. I practised that in a personal "
          + "project: a pipeline with Airflow, idempotent DAGs and annual backfill, running "
          + "in Docker." },
      { topic: "Problem",
        grupo: "The OEE pipeline",
        funcao: "Dizer o que o pipeline resolve e qual indicador ele entrega, e fechar com a "
              + "sua credencial de chão de fábrica — é ela que explica por que você escolheu "
              + "este problema.",
        dica: "“OEE” se soletra (ou-i-i) e “VW” também (vi-dâbliu). A "
            + "pergunta do meio é retórica: pausa depois dela.",
        en: "I built a pipeline that turns raw factory data into OEE, the main efficiency KPI "
          + "in manufacturing. The question: which machine to fix first, and which stop "
          + "reason loses the most time? I worked ten years in plants like VW and Bosch, so "
          + "this is the tool I needed back then." },
      { topic: "Architecture",
        grupo: "The OEE pipeline",
        funcao: "A pilha inteira numa frase e a honestidade sobre o dado, dita por você antes "
              + "que perguntem. Duas frases, sem alongar — a arquitetura não é o que decide "
              + "esta pergunta.",
        dica: "“dbt” se soletra (di-bi-ti) e “DuckDB” é duck-di-bi. A "
            + "última frase é a que importa: diga-a sem pressa.",
        en: "Python loads the data, DuckDB is the warehouse, dbt does the modeling and tests, "
          + "and Qlik is the dashboard. The data is synthetic, but the logic is real." },
      { topic: "Modeling",
        grupo: "The OEE pipeline",
        funcao: "A decisão técnica e o erro que ela evita. É o bloco que o entrevistador usa "
              + "para medir se você entende grão — nunca pare antes da segunda frase.",
        dica: "“grain” e “join” são as palavras que ele está esperando: "
            + "diga-as com clareza.",
        en: "I used a star schema with two fact tables, production and downtime, because they "
          + "have different grains. I aggregate downtime per run before the join, so the "
          + "numbers are not duplicated." },
      { topic: "Tests",
        grupo: "The OEE pipeline",
        funcao: "Mostrar que o número é confiável por construção: quantos testes, e o que "
              + "acontece quando um falha. É o bloco mais curto e o que mais separa analista "
              + "de engenheiro.",
        dica: "Duas frases, ritmo firme, sem enfeite. O número abre o bloco, então diga-o "
            + "devagar.",
        en: "There are 24 dbt tests. If one fails, the build stops, so the dashboard only "
          + "shows tested numbers." },
      { topic: "Result",
        grupo: "The OEE pipeline",
        funcao: "Fechar com o número que leva a uma ação e com o passo seguinte — o passo "
              + "seguinte não é falta, é o que mostra que você sabe o que um sistema de "
              + "verdade exigiria.",
        dica: "São dois números: separe-os. E o fecho é a última frase — depois dela, "
            + "silêncio.",
        en: "The plant OEE is 70.6%, and two machines are around 60%, so they are the first "
          + "targets. Next, I would move it to BigQuery with incremental models." },
    ],
    /* Uma resposta POR PROJETO, na ordem dos grupos acima. A pergunta tem
       dois projetos, então não existe "a resposta inteira" — existe uma por
       projeto, e o validador confere cada uma contra os blocos dela. */
    modelo: [
      "Sure. The project was a data routine for my own team. The data comes from an "
          + "internal system.\n\n"
          + "It was a manual process, and it took about four hours every week. But the time "
          + "was not the main problem. The real problem was that the result changed depending "
          + "on who did it. The validation rules were only in people's heads.\n\n"
          + "So I rebuilt the process in Python and SQL. First, the script gets the data from "
          + "the system. Then it cleans and validates the data, always in the same order. "
          + "Then it saves the data in the format we need for analysis. Now the rules are in "
          + "the code, not in people's heads.\n\n"
          + "Today it takes about fifteen minutes instead of four hours. That is around 190 "
          + "hours per year that we can use for analysis. But for me, the most important part "
          + "is different: now the result is the same every time. We don't have two versions "
          + "of the same number anymore.\n\n"
          + "The next step for this routine is orchestration. I practised that in a personal "
          + "project: a pipeline with Airflow, idempotent DAGs and annual backfill, running "
          + "in Docker.",
      "I built a pipeline that turns raw factory data into OEE, the main efficiency KPI "
          + "in manufacturing. The question: which machine to fix first, and which stop "
          + "reason loses the most time? I worked ten years in plants like VW and Bosch, "
          + "so this is the tool I needed back then.\n\n"
          + "Python loads the data, DuckDB is the warehouse, dbt does the modeling and "
          + "tests, and Qlik is the dashboard. The data is synthetic, but the logic is "
          + "real.\n\n"
          + "I used a star schema with two fact tables, production and downtime, because "
          + "they have different grains. I aggregate downtime per run before the join, so "
          + "the numbers are not duplicated.\n\n"
          + "There are 24 dbt tests. If one fails, the build stops, so the dashboard only "
          + "shows tested numbers.\n\n"
          + "The plant OEE is 70.6%, and two machines are around 60%, so they are the "
          + "first targets. Next, I would move it to BigQuery with incremental models.",
    ] },

  /* ---- Pergunta 4: resposta-espelho ----
     A pergunta das ferramentas da vaga, agora na forma em que ela é feita de
     verdade: o recrutador lê a lista do cliente e pede a sua posição em cada
     item. O enunciado guardado é a versão curta dessa pergunta — o que o
     recrutador diz antes ("Now I'd like to go through the technical
     requirements with you, because the client was very specific about them")
     é moldura, e o enunciado é o que ele pede. A versão `soon` desta posição
     era "What's your experience with Power BI?", com uma ferramenta só.

     Seis blocos, na ordem em que o dono escreveu a resposta: anunciar a
     estrutura, o que é forte, o que já está coberto, a ferramenta com a
     fronteira clara, o gap e a ponte. A ordem é a tática da resposta — o gap
     só funciona DEPOIS do que é forte, e a ponte só funciona depois do gap. */
  { id: "i-4",
    kind: "mirror",
    tag: "Tools",
    question: "The role asks for Python, SQL, Spark, Databricks and Airflow — where do you stand on each?",
    porque: "É a pergunta que decide a parte técnica da entrevista. A resposta do dono não "
          + "vende nem se encolhe: ela abre pelo que é forte, marca rápido o que já está "
          + "coberto, delimita sozinha onde o uso ainda não chegou, diz o gap sem rodeio e "
          + "fecha com o que ele leva para o que ainda não usou.",
    partes: [
      { topic: "Announcing the structure",
        funcao: "Dar a ela o sinal de que vem uma lista — ela prepara o papel. E te devolve a "
              + "estrutura se você travar no meio.",
        dica: "Uma frase e um respiro: é um anúncio, não o começo da resposta. Depois dela, "
            + "vá direto para o primeiro item.",
        en: "Sure, let me go through them one by one." },
      { topic: "Where you are strongest",
        funcao: "Abrir pelos dois requisitos que você domina, cada um com o que você FAZ e "
              + "com um número — é o que separa “uso” de “trabalho com isso”.",
        dica: "São duas ferramentas e duas frases: pare entre elas. O número é a âncora do "
            + "bloco, então diga-o devagar.",
        en: "SQL is my strongest. I use it every day: modeling, transformations and query "
          + "optimisation, on datasets of around twenty million rows.\n\n"
          + "Python I use for ETL and automation — extraction from APIs, cleaning and "
          + "validation, mainly with Pandas and NumPy." },
      { topic: "What is already covered",
        funcao: "Uma frase só. É requisito da vaga, você domina, e não vale gastar tempo "
              + "aqui — o tempo é dos blocos que vêm depois.",
        dica: "Ritmo rápido, tom de quem marca item numa lista. Alongar aqui tira o tempo "
            + "dos blocos que decidem a pergunta.",
        en: "On the BI side, Power BI with DAX and Qlik Sense — that's where I come from, so "
          + "that part is well covered." },
      { topic: "Airflow, and where it ends",
        funcao: "Mostrar o que você construiu com a ferramenta e, na última frase, delimitar "
              + "sozinho onde o uso dela ainda não chegou. Parece custar, mas ganha: quem "
              + "delimita o que não fez passa a ser confiável no que diz que fez.",
        dica: "A última frase sai no mesmo tom das outras, sem pausa antes e sem desculpa "
            + "depois — ela é informação, não confissão.",
        en: "Airflow I've used in my own projects. I built a pipeline with idempotent DAGs "
          + "and annual backfill, running in Docker. I haven't used it in production at work "
          + "yet." },
      { topic: "The gap, said straight",
        funcao: "Dizer o que falta antes que ela pergunte, em uma frase e sem rodeio. Quem "
              + "levanta o próprio gap escolhe como ele é dito.",
        dica: "Sem baixar a voz e sem emendar justificativa: a frase termina aqui, e quem "
            + "responde ao gap é o bloco seguinte.",
        en: "Spark and Databricks are the gap, and I'd rather be straight about that. I'm "
          + "studying both at the moment, and I haven't used them in production." },
      { topic: "The bridge",
        funcao: "Fechar com o que você leva para o que ainda não usou: o método é o mesmo, "
              + "o que muda é o motor. É o bloco que transforma o gap em coisa resolvível.",
        dica: "É o bloco mais longo e o fecho da resposta: quatro frases, uma pausa entre "
            + "cada. A última é a prova — diga-a sem pressa e pare.",
        en: "What I do have is the discipline underneath them: layered modeling, incremental "
          + "loads, automated tests and backfill. I apply that every day with SQL and "
          + "Airflow. When I move to Spark, what changes is the execution engine, not the "
          + "way I think about data. And I pick tools up fast — I learned dbt and Airflow on "
          + "my own, outside work." },
    ],
    modelo: "Sure, let me go through them one by one.\n\n"
          + "SQL is my strongest. I use it every day: modeling, transformations and query "
          + "optimisation, on datasets of around twenty million rows.\n\n"
          + "Python I use for ETL and automation — extraction from APIs, cleaning and "
          + "validation, mainly with Pandas and NumPy.\n\n"
          + "On the BI side, Power BI with DAX and Qlik Sense — that's where I come from, so "
          + "that part is well covered.\n\n"
          + "Airflow I've used in my own projects. I built a pipeline with idempotent DAGs "
          + "and annual backfill, running in Docker. I haven't used it in production at work "
          + "yet.\n\n"
          + "Spark and Databricks are the gap, and I'd rather be straight about that. I'm "
          + "studying both at the moment, and I haven't used them in production.\n\n"
          + "What I do have is the discipline underneath them: layered modeling, incremental "
          + "loads, automated tests and backfill. I apply that every day with SQL and "
          + "Airflow. When I move to Spark, what changes is the execution engine, not the "
          + "way I think about data. And I pick tools up fast — I learned dbt and Airflow on "
          + "my own, outside work." },

  { id: "i-5",
    kind: "soon",
    tag: "Money",
    question: "What are your salary expectations?",
    porque: "É pergunta de negociação, não de inglês — mas em inglês ela trava muita gente. "
          + "Dê uma faixa, mostre de onde ela vem e devolva a pergunta. Um número único te "
          + "prende; não dizer nada passa despreparo.",
    pontos: [
      "uma faixa, não um número único",
      "de onde vem a faixa (mercado, sua experiência)",
      "deixar claro que o pacote todo conta",
      "devolver a pergunta com elegância",
    ],
    modelo: "Based on what I've seen for data analyst roles at this level, I'm looking for "
          + "something in the range of X to Y, depending on the rest of the package — "
          + "benefits, remote work and the learning budget matter to me as well. Is that in "
          + "line with the range you have in mind for this role?" },

  { id: "i-6",
    kind: "soon",
    tag: "Your turn",
    question: "Do you have any questions for me?",
    porque: "Tenha sempre duas ou três. É aqui que você mostra que entendeu a vaga e que "
          + "está escolhendo também. Pergunta de salário não entra aqui; pergunta sobre o "
          + "dia a dia, o time e o que é sucesso entra.",
    pontos: [
      "uma pergunta sobre o trabalho do dia a dia",
      "uma pergunta sobre o time ou a stack",
      "uma pergunta sobre o que é sucesso nos primeiros meses",
      "fechar agradecendo e dizendo que segue interessado",
    ],
    modelo: "Yes, a couple. How is the data team organized today — are the analysts embedded "
          + "in the business areas, or is it one central team? And what would success look "
          + "like for this role in the first six months? Last one: which tools are already "
          + "in place, and is there anything you plan to replace this year? Thanks, that's "
          + "helpful — this is the kind of work I was hoping to hear about." },
];

/* A pergunta é de reproduzir a resposta padrão? */
function interviewIsMirror(q) {
  return !!q && q.kind === "mirror";
}

/* A rodada é só o que tem resposta padrão. As `soon` aparecem na tela inicial
   como o que ainda falta escrever, nunca como exercício: sem resposta não há
   o que espelhar, e cobrar uma resposta livre seria outro módulo. */
function getInterviewRound() {
  return INTERVIEW_QUESTIONS.filter(interviewIsMirror);
}

/* Confere a resposta inteira contra a padrão, palavra por palavra. Quem
   compara é o transDiffWords() do módulo de tradução, carregado antes deste
   arquivo — a mesma decisão do módulo da conversa: um segundo corretor
   duplicaria a parte mais delicada do site. A chamada só acontece em tempo de
   execução, nunca na carga.

   Devolve as palavras que saíram, o total da resposta padrão, quantas
   sobraram e o próprio diff, que a tela desenha.

   Por que palavra, e não o veredito inteiro do gradeTransAnswer(): numa
   resposta de 210 palavras, uma trocada já derruba tudo para "diferente", e
   a nota não diria nada sobre o que a pessoa de fato lembrou. A régua é uma
   só — conta palavra —, e por isso escrever "I am" onde a resposta tem "I'm"
   aparece como diferença: num espelho, a meta é dizer ESTA resposta, e uma
   palavra em 210 custa meio ponto percentual. */
function interviewCheckText(esperado, digitado) {
  const diff = transDiffWords(esperado, digitado || "");
  return {
    acertos: diff.expected.filter(w => w.state === "same").length,
    total: diff.expected.length,
    sobraram: diff.typed.filter(w => w.state !== "same").length,
    diff,
  };
}

/* Quantas palavras cada bloco cobra, e quantas a pergunta inteira cobra. É o
   denominador da nota, e sai do mesmo diff que conta os acertos — se saísse de
   outra contagem, o total da tela poderia não bater com a soma dos blocos. */
function interviewPartTotal(parte) {
  return interviewCheckText(parte.en, "").total;
}

function interviewTotalWords(q) {
  return q.partes.reduce((t, parte) => t + interviewPartTotal(parte), 0);
}

/* A chave do bloco, que é o que o histórico guarda. Prefixada pela pergunta
   porque o "bloco 1" da próxima resposta não é este — a mesma razão das
   chaves de deck do módulo de tradução serem prefixadas pela unidade. */
function interviewBlockKey(q, i) {
  return q.id + "-b" + (i + 1);
}

/* Todos os blocos praticáveis, de todas as perguntas que já têm resposta
   padrão, na ordem. É o que a tela de escolha lista. */
/* Sem argumento devolve os blocos de TODAS as perguntas-espelho (é o que as
   redes de teste percorrem); com o id de uma pergunta, só os dela — a pergunta
   é a unidade do módulo, como a unidade é a do módulo de tradução, e cada tela
   trabalha dentro de uma só. */
/* Os GRUPOS de uma pergunta, na ordem em que aparecem nos blocos. Pergunta
   comum tem um grupo só, sem nome (""); a do projeto tem dois, um por projeto.
   É o que permite uma pergunta carregar duas respostas alternativas sem virar
   duas perguntas na grade: na entrevista cai uma pergunta só, e quem escolhe o
   projeto é quem responde. */
function interviewGroups(q) {
  const nomes = [];
  ((q && q.partes) || []).forEach(parte => {
    const g = parte.grupo || "";
    if (nomes.indexOf(g) === -1) nomes.push(g);
  });
  return nomes;
}

/* A resposta de um grupo: com dois projetos o `modelo` é uma lista, uma
   resposta por grupo, na mesma ordem. */
function interviewGroupModel(q, grupo) {
  const i = interviewGroups(q).indexOf(grupo || "");
  return Array.isArray(q.modelo) ? q.modelo[i] : q.modelo;
}

function getInterviewBlocks(questionId) {
  const blocos = [];
  getInterviewRound().filter(q => !questionId || q.id === questionId).forEach(q => {
    q.partes.forEach((parte, i) => {
      blocos.push({ key: interviewBlockKey(q, i), q, i, parte, grupo: parte.grupo || "",
                    total: interviewPartTotal(parte) });
    });
  });
  return blocos;
}

/* Marca do TEXTO de um bloco: muda sempre que o texto muda, e é o que permite
   apagar só a nota do bloco reescrito em vez de subir a chave e zerar o módulo
   inteiro. Reusa o transNormalize() do módulo de tradução (acento, caixa e
   pontuação fora), então mexer só na pontuação de um bloco não joga a nota
   dele no lixo. A chamada é em tempo de execução, nunca na carga — os scripts
   entram antes do app.js. */
function interviewBlockStamp(bloco) {
  const t = transNormalize(bloco.parte.en);
  let h = 0;
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 1000000007;
  return bloco.total + "-" + h;
}

function getInterviewBlockByKey(key) {
  return getInterviewBlocks().filter(b => b.key === key)[0] || null;
}

/* Quantas palavras tem um texto. Serve para a tela inicial dizer o tamanho da
   resposta padrão ("your 210-word answer"). */
function interviewWordCount(texto) {
  return String(texto || "").trim().split(/\s+/).filter(Boolean).length;
}

function getInterviewQuestionById(id) {
  return INTERVIEW_QUESTIONS.filter(q => q.id === id)[0] || null;
}
