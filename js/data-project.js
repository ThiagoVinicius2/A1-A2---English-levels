/* ============================================================
   MÓDULO 05 — "Analytics Engineer prep" (o pitch do projeto)

   O dono está se preparando para vaga de Analytics Engineer, e a pergunta
   que decide essa entrevista é a do projeto: contar o que construiu, por que
   construiu assim e o que o resultado diz. Este módulo guarda esse pitch e
   serve para ele treinar até sair sem pensar — **em inglês E em português**.

   Por que os dois idiomas: a entrevista técnica raramente é só em inglês. O
   recrutador abre em inglês, o gerente brasileiro entra e a conversa vira
   para o português no meio. Quem decorou só uma língua trava na outra, e o
   conteúdo é o mesmo — muda a produção.

   **Cada idioma é uma UNIDADE** (`p-en` e `p-pt`), com os mesmos cinco
   blocos e com histórico próprio. É a mesma estrutura das perguntas do
   módulo 04, e de propósito: o motor do espelho (blocos, nota por palavra,
   marca do texto, histórico que mescla) é o do `js/data-interview.js`, e
   este arquivo é só um SEGUNDO BANCO para ele. Duplicar o motor por módulo
   era o caminho curto; seria também a próxima divergência a consertar.

   O campo do texto a reproduzir chama `en` nos dois idiomas. O nome vem do
   módulo 04 e ficou: ele quer dizer "o texto que tem de ser escrito", não "o
   inglês". No bloco `p-pt` o que está lá é português, e é isso que a pessoa
   digita. O que NÃO pode existir é o campo `pt` de deixa — a tela não dá a
   frase pronta em outra língua, em nenhum dos dois bancos.

   Os blocos são os cinco do pitch, na ordem em que ele o escreveu, e os dois
   idiomas são o MESMO pitch — mesma ordem, mesmo conteúdo, mesmos números.
   A `funcao` de cada bloco é a mesma nas duas unidades (o bloco faz o mesmo
   trabalho nas duas línguas); a `dica` muda, porque entregar em inglês e em
   português não é a mesma coisa.
   ============================================================ */

const PROJECT_UNITS = [
  { id: "p-en",
    kind: "mirror",
    tag: "English",
    question: "Tell me about a project you built.",
    porque: "É a pergunta que decide a entrevista de Analytics Engineer: ela mede como você "
          + "pensa modelagem, teste e decisão técnica. O pitch tem cinco blocos — o problema, "
          + "a arquitetura, a decisão de modelagem, os testes e o resultado.",
    partes: [
      { topic: "Problem",
        funcao: "Dizer o que o projeto resolve em uma frase e só então explicar o indicador. "
              + "Fecha com a sua credencial de chão de fábrica, que é o que diferencia este "
              + "projeto de um exercício de curso.",
        dica: "“OEE” se soletra (ou-i-i), não se lê como palavra. A pergunta do meio "
            + "é retórica: faça a pausa depois dela.",
        en: "I built an end-to-end pipeline that turns a raw MES export into an OEE number a "
          + "plant manager can act on. In manufacturing, OEE is the main efficiency KPI: "
          + "availability times performance times quality. The question was simple: which "
          + "machine should we fix first, and which stoppage reason costs the most time? I "
          + "worked ten years in plants like Volkswagen and Bosch, so I built the project I "
          + "wish I had back then." },
      { topic: "Architecture",
        funcao: "A pilha inteira numa frase, depois o tamanho do dado e a honestidade sobre "
              + "ele ser sintético — dita por você, antes que perguntem. Fecha com as duas "
              + "camadas, que é o que mostra disciplina de modelagem.",
        dica: "“dbt” se soletra (di-bi-ti) e “DuckDB” se diz "
            + "“duck-di-bi”. A frase do dado sintético é dita no mesmo tom das "
            + "outras: é um fato do projeto, não uma desculpa.",
        en: "Python loads the raw data, DuckDB is the warehouse, dbt does the modeling and "
          + "the tests, and Qlik Sense is the dashboard. The data is synthetic: 18 months, 12 "
          + "machines on 3 lines, about 16 thousand production runs and 84 thousand downtime "
          + "events. The data is synthetic, but the modeling, tests and metric logic are "
          + "real. dbt has two layers. Staging only cleans and casts types, and marts hold "
          + "the business logic." },
      { topic: "Modeling decision",
        funcao: "O bloco mais técnico, e o que mais pesa na vaga: a decisão, o motivo da "
              + "decisão e o erro que ela evita. Nunca pare antes da última frase — é ela "
              + "que prova que você entendeu o grão.",
        dica: "“grain” e “join” são as duas palavras que o entrevistador "
            + "está esperando: diga-as com clareza. A última frase é a conclusão, então "
            + "desacelere nela.",
        en: "I used a star schema with two fact tables, because production and downtime have "
          + "different grains. The production fact has one row per run, with the three OEE "
          + "components. The downtime fact has one row per stop event. They share six "
          + "dimensions: machines, products, operators, shifts, dates and downtime reasons. I "
          + "aggregate downtime to the run level before the join. Otherwise the production "
          + "numbers would be duplicated and the totals would be wrong." },
      { topic: "Tests",
        funcao: "Mostrar que o número é confiável por construção: os tipos de teste, onde "
              + "eles rodam e o que acontece quando falham. É o bloco mais curto e o que "
              + "mais separa analista de engenheiro.",
        dica: "É curto de propósito: três frases, ritmo firme, sem enfeite. A última é a "
            + "conclusão do bloco — diga-a devagar.",
        en: "There are 24 dbt tests: unique keys, relationships between facts and dimensions, "
          + "and accepted values. GitHub Actions runs the whole pipeline on every push, and "
          + "the build fails if any test fails. So the dashboard never shows a number the "
          + "tests haven't cleared." },
      { topic: "Result and next step",
        funcao: "Fechar com números que levam a uma ação e com o passo seguinte. O próximo "
              + "passo não é confissão de falta: é o que mostra que você sabe o que um "
              + "sistema de verdade exigiria.",
        dica: "São quatro números seguidos: diga cada um separado, com pausa, senão viram "
            + "ruído. O fecho é a última frase — depois dela, silêncio.",
        en: "The plant runs at 70.6% OEE. Two machines, Painting and Press 2, are around 60%, "
          + "so those are the first targets. Availability is the weakest component, at about "
          + "80%. The top three stoppage reasons, mechanical breakdown, setup and material "
          + "shortage, carry more than half of the lost time. As a next step, I would move "
          + "the warehouse to BigQuery and add incremental models, because a real MES "
          + "generates data every day." },
    ],
    modelo: "I built an end-to-end pipeline that turns a raw MES export into an OEE number a "
          + "plant manager can act on. In manufacturing, OEE is the main efficiency KPI: "
          + "availability times performance times quality. The question was simple: which "
          + "machine should we fix first, and which stoppage reason costs the most time? I "
          + "worked ten years in plants like Volkswagen and Bosch, so I built the project I "
          + "wish I had back then.\n\n"
          + "Python loads the raw data, DuckDB is the warehouse, dbt does the modeling and "
          + "the tests, and Qlik Sense is the dashboard. The data is synthetic: 18 months, 12 "
          + "machines on 3 lines, about 16 thousand production runs and 84 thousand downtime "
          + "events. The data is synthetic, but the modeling, tests and metric logic are "
          + "real. dbt has two layers. Staging only cleans and casts types, and marts hold "
          + "the business logic.\n\n"
          + "I used a star schema with two fact tables, because production and downtime have "
          + "different grains. The production fact has one row per run, with the three OEE "
          + "components. The downtime fact has one row per stop event. They share six "
          + "dimensions: machines, products, operators, shifts, dates and downtime reasons. I "
          + "aggregate downtime to the run level before the join. Otherwise the production "
          + "numbers would be duplicated and the totals would be wrong.\n\n"
          + "There are 24 dbt tests: unique keys, relationships between facts and dimensions, "
          + "and accepted values. GitHub Actions runs the whole pipeline on every push, and "
          + "the build fails if any test fails. So the dashboard never shows a number the "
          + "tests haven't cleared.\n\n"
          + "The plant runs at 70.6% OEE. Two machines, Painting and Press 2, are around 60%, "
          + "so those are the first targets. Availability is the weakest component, at about "
          + "80%. The top three stoppage reasons, mechanical breakdown, setup and material "
          + "shortage, carry more than half of the lost time. As a next step, I would move "
          + "the warehouse to BigQuery and add incremental models, because a real MES "
          + "generates data every day." },

  { id: "p-pt",
    kind: "mirror",
    tag: "Português",
    question: "Fale sobre um projeto que você construiu.",
    porque: "O mesmo pitch em português. A entrevista técnica costuma virar de língua no "
          + "meio — o recrutador abre em inglês e o gerente brasileiro entra depois —, e "
          + "quem treinou só uma das duas trava na outra.",
    partes: [
      { topic: "Problem",
        funcao: "Dizer o que o projeto resolve em uma frase e só então explicar o indicador. "
              + "Fecha com a sua credencial de chão de fábrica, que é o que diferencia este "
              + "projeto de um exercício de curso.",
        dica: "Em português a tentação é alongar a explicação do indicador. Não alongue: a "
            + "frase do meio é definição, e a pergunta depois dela é o que prende a atenção.",
        en: "Construí um pipeline de ponta a ponta que transforma um export bruto de MES num "
          + "número de OEE que o gerente de planta consegue usar. Na indústria, o OEE é o "
          + "principal indicador de eficiência: disponibilidade vezes performance vezes "
          + "qualidade. A pergunta era simples: qual máquina atacar primeiro, e qual motivo "
          + "de parada custa mais tempo? Trabalhei dez anos em fábricas como Volkswagen e "
          + "Bosch, então construí o projeto que eu queria ter tido lá." },
      { topic: "Architecture",
        funcao: "A pilha inteira numa frase, depois o tamanho do dado e a honestidade sobre "
              + "ele ser sintético — dita por você, antes que perguntem. Fecha com as duas "
              + "camadas, que é o que mostra disciplina de modelagem.",
        dica: "Os nomes das ferramentas ficam em inglês mesmo no meio do português: não "
            + "aportuguese. Os números são a parte que se diz devagar.",
        en: "O Python carrega os dados brutos, o DuckDB é o warehouse, o dbt faz a modelagem "
          + "e os testes, e o Qlik Sense é o dashboard. Os dados são sintéticos: 18 meses, 12 "
          + "máquinas em 3 linhas, cerca de 16 mil corridas de produção e 84 mil eventos de "
          + "parada. Os dados são sintéticos, mas a modelagem, os testes e a lógica das "
          + "métricas são reais. O dbt tem duas camadas. A staging só limpa e converte tipos, "
          + "e a marts tem a regra de negócio." },
      { topic: "Modeling decision",
        funcao: "O bloco mais técnico, e o que mais pesa na vaga: a decisão, o motivo da "
              + "decisão e o erro que ela evita. Nunca pare antes da última frase — é ela "
              + "que prova que você entendeu o grão.",
        dica: "“Grão” e “join” são as palavras que o entrevistador está "
            + "esperando. A última frase é a conclusão: desacelere nela.",
        en: "Usei star schema com duas tabelas fato, porque produção e parada têm grãos "
          + "diferentes. A fato de produção tem uma linha por corrida, com os três "
          + "componentes do OEE. A fato de paradas tem uma linha por evento de parada. As "
          + "duas compartilham seis dimensões: máquinas, produtos, operadores, turnos, datas "
          + "e motivos de parada. Somo as paradas por corrida antes do join. Senão, os "
          + "números de produção se repetiriam e os totais sairiam errados." },
      { topic: "Tests",
        funcao: "Mostrar que o número é confiável por construção: os tipos de teste, onde "
              + "eles rodam e o que acontece quando falham. É o bloco mais curto e o que "
              + "mais separa analista de engenheiro.",
        dica: "Três frases e ritmo firme. A última é a conclusão do bloco — diga-a devagar e "
            + "pare.",
        en: "São 24 testes no dbt: chaves únicas, relacionamento entre fatos e dimensões, e "
          + "valores aceitos. O GitHub Actions roda o pipeline inteiro a cada push, e o build "
          + "quebra se algum teste falhar. Assim, o dashboard nunca mostra um número que não "
          + "passou nos testes." },
      { topic: "Result and next step",
        funcao: "Fechar com números que levam a uma ação e com o passo seguinte. O próximo "
              + "passo não é confissão de falta: é o que mostra que você sabe o que um "
              + "sistema de verdade exigiria.",
        dica: "Quatro números seguidos: um de cada vez, com pausa. Em português a vírgula "
            + "decimal se lê “setenta vírgula seis” — não escorregue para o ponto.",
        en: "A planta roda a 70,6% de OEE. Duas máquinas, Pintura e Prensa 2, ficam perto de "
          + "60%, então são os primeiros alvos. A disponibilidade é o componente mais fraco, "
          + "em torno de 80%. Os três maiores motivos de parada, quebra mecânica, setup e "
          + "falta de material, somam mais da metade do tempo perdido. Como próximo passo, eu "
          + "levaria o warehouse para o BigQuery e usaria modelos incrementais, porque um MES "
          + "real gera dados todo dia." },
    ],
    modelo: "Construí um pipeline de ponta a ponta que transforma um export bruto de MES num "
          + "número de OEE que o gerente de planta consegue usar. Na indústria, o OEE é o "
          + "principal indicador de eficiência: disponibilidade vezes performance vezes "
          + "qualidade. A pergunta era simples: qual máquina atacar primeiro, e qual motivo "
          + "de parada custa mais tempo? Trabalhei dez anos em fábricas como Volkswagen e "
          + "Bosch, então construí o projeto que eu queria ter tido lá.\n\n"
          + "O Python carrega os dados brutos, o DuckDB é o warehouse, o dbt faz a modelagem "
          + "e os testes, e o Qlik Sense é o dashboard. Os dados são sintéticos: 18 meses, 12 "
          + "máquinas em 3 linhas, cerca de 16 mil corridas de produção e 84 mil eventos de "
          + "parada. Os dados são sintéticos, mas a modelagem, os testes e a lógica das "
          + "métricas são reais. O dbt tem duas camadas. A staging só limpa e converte tipos, "
          + "e a marts tem a regra de negócio.\n\n"
          + "Usei star schema com duas tabelas fato, porque produção e parada têm grãos "
          + "diferentes. A fato de produção tem uma linha por corrida, com os três "
          + "componentes do OEE. A fato de paradas tem uma linha por evento de parada. As "
          + "duas compartilham seis dimensões: máquinas, produtos, operadores, turnos, datas "
          + "e motivos de parada. Somo as paradas por corrida antes do join. Senão, os "
          + "números de produção se repetiriam e os totais sairiam errados.\n\n"
          + "São 24 testes no dbt: chaves únicas, relacionamento entre fatos e dimensões, e "
          + "valores aceitos. O GitHub Actions roda o pipeline inteiro a cada push, e o build "
          + "quebra se algum teste falhar. Assim, o dashboard nunca mostra um número que não "
          + "passou nos testes.\n\n"
          + "A planta roda a 70,6% de OEE. Duas máquinas, Pintura e Prensa 2, ficam perto de "
          + "60%, então são os primeiros alvos. A disponibilidade é o componente mais fraco, "
          + "em torno de 80%. Os três maiores motivos de parada, quebra mecânica, setup e "
          + "falta de material, somam mais da metade do tempo perdido. Como próximo passo, eu "
          + "levaria o warehouse para o BigQuery e usaria modelos incrementais, porque um MES "
          + "real gera dados todo dia." },
];
