// Dados das redações: títulos, resumo curto, texto completo e caminho de imagem
const essays = [
  {
    id: 1,
    title: 'POR QUE OS PROCEDIMENTOS ESTÉTICOS ESTÃO AUMENTANDO ENTRE OS JOVENS?',
    summary: 'O aumento dos procedimentos estéticos entre jovens é impulsionado pela pressão das redes sociais e pela baixa autoestima, afetando a saúde mental. Para enfrentar o problema, governo, escolas e sociedade devem promover autoestima, educação emocional e conscientização sobre padrões de beleza.',
    image: 'img/estetica.png',
    full: `Nos últimos anos percebe-se que os procedimentos estéticos estão aumentando cada vez mais principalmente entre os jovens, isso configura-se como um desafio persistente na sociedade brasileira.
 Esse problema se relaciona principalmente pela influência das redes sociais e a baixa autoestima, impactando negativamente na sociedade Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, de modo a propor soluções eficazes
 Em primeiro lugar, é necessário destacar que a influência das redes sociais, impacta fortemente para esse problema. Essa situação é agravada pela pressão de ter o corpo perfeito que a sociedade colocou, o que valoriza esse problema. No filme cisne negro é retrato que a protagonista Nina vive sob constante pressão para atingir a perfeição estética e artística, levando a um estado de desequilibrio emocional, ai vemos como a busca pela perfeição pode comprometer a saúde mental.
 Além disso, a baixa autoestima também influencia diretamente esse cenário. Esse fator se reflete na vida cotidiana de milhares de pessoas, diante disso, enfrentam a pressão psicológica de não se aceitar como é
 Portanto, para combater o aumento dos procedimentos estéticos entre os jovens, é imprescindível a atuação conjunta da sociedade e do Estado. O governo federal por meios de campanhas de conscientização emocional, as escolas e colégios falarem sobre a importância da autoaceitação, garantindo com que as pessoas entendam que nem tudo é sobre corpo ou beleza.`
  },
  {
    id: 2,
    title: 'ACESSIBILIDADE E INCLUSÃO DE PESSOAS COM DEFICIÊNCIA NO BRASIL',
    summary: 'A inclusão de pessoas com deficiência no Brasil é prejudicada pelo preconceito e pela falta de qualificação profissional acessível, limitando oportunidades e direitos. Para mudar esse cenário, é essencial que o poder público e as empresas adotem políticas inclusivas e ações efetivas de conscientização.',
    image: 'img/ACESSIBILIDADE.jpg',
    full: `A Constituição Federal de 1988 assegura a todos os cidadãos o direito á dignidade e á igualdade. Contudo, no Brasil, a temática relacionada a acessibilidade e inclusão de pessoas com deficiência que esses direitos nem sempre são plenamente garantidos. Tal problemática é resultado de fatores como o preconceito e resistência das empresas e a falta de qualificação profissional acessível, o que comprometendo o pleno desenvolvimento social Diante disso, é fundamental analisar os principais desafios relacionados ao tema e propor intervenções eficazes Em primeiro plano, é importante que o preconceito das empresas em contratar pessoas com deficiência, contribui diretamente para a perpetuação da questão. Segundo dados do Instituto Brasileiro de Geografia e Estatística (IBGE) apenas 1% das pessoas com deficiência estão inseridas formalmente no mercado de trabalho Isso demostra que mesmo apesar de existir a lei de cotas (Lei número 8.213/91), que obriga as empresas com mais de 100 funcionários a reservar as vagas para esse público Assim,
enquanto essa realidade persistir, a resolução da problemática se torna inviável.
 Ademais, a falta de qualificação profissional acessível também exerce forte influência sobre a situação. A filósofa Hannah Arendt afirma que "o essencial a ter direitos". Entretanto, quando pessoa com deficiência não tem acesso a uma educação inclusiva e adaptada às suas necessidades, acabam sendo privadas de oportunidades de capacitação e inserção profissional, refletindo em uma folha no cumprimento das garantias básicas. Portanto, é evidente que medidas concretas devem ser adotadas para reverter esse cenário.
 Portanto, é essencial que o poder público invista em políticas inclusivas e campanhas educativas. Somente com ações concretas será possível garantir a igualdades e o respeito às pessoas com deficiência.`
  },
  {
    id: 3,
    title: 'PRINCIPAIS FATORES QUE INFLUENCIAM NA QUALIDADE DE VIDA E NO BEM-ESTAR DA POPULAÇÃO',
    summary: 'A qualidade de vida no Brasil é prejudicada pela infraestrutura urbana precária e pela desigualdade educacional, que geram exclusão e falta de oportunidades. Para mudar esse cenário, governo, escola e famílias devem investir em serviços básicos, educação e cidadania.',
    image: 'images/PRINCIPAIS_FATORES.jpg',
    full: `
No contexto contemporâneo, os desafios para garantir a qualidade de vida e o bem-estar da população brasileira configura-se como um desafio persistente na sociedade brasileira. Esse problema se relaciona, principalmente, com a precariedade da infraestrutura urbana e desigualdade educacional, impactando negativamente o pleno exercício cidadania. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, de modo a propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que a precariedade da infraestrutura urbana. Essa situação é agravada pela negligência governamental, o que perpetuando o problema. Segundo o Instituto Trata Brasil, cerca de 100 milhões de brasileiros não tem acesso á coleta de esgoto, evidenciando a desigualdade no acesso a serviços básicos. Assim, a ausência de medidas concretas contribuem para a manutenção do problema.
Além disso, a desigualdade educacional, também influencia diretamente esse cenário. Tal fator se reflete na vida cotidiana de
milhares de brasileiros que, diante disso, enfrentam exclusão, desemprego e falta de perspectivas. Um exemplo disso é que Segundo um estudo de Todos pela Educação, publicado em agosto de 2025, a desigualdade no acesso a creches entre ricos e pobres aumentou significativamente no Brasil.
 Portanto, para combater os principais fatores que influenciam na qualidade de vida e no bem-estar da população é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, deve investir em infraestrutura urbana sustentável, ampliando o acesso ao saneamento, transporte e espaços públicos. Ademais, a escola e a família precisam atuar na formação de cidadão conscientes, promovendo empatia e respeito Somente com medidas eficazes e continuas será possível transformar essa realidade e promover uma sociedade mais justa e igualitária.`
  },
  {
    id: 4,
    title: 'AS MUDANÇAS CLIMÁTICAS NO BRASIL E SEUS DESAFIOS',
    summary: 'As mudanças climáticas no Brasil são agravadas pela queima de combustíveis fósseis e pelo desmatamento da Amazônia, causando impactos ambientais e sociais. Para enfrentá-las, é essencial que governo, escolas e famílias promovam leis, educação e ações sustentáveis.',
    image: 'img/mudancas_climaticas.jpg',
    full: `No contexto contemporâneo as mudanças climáticas configura-se como um desafio persistente na sociedade brasileira. Esse problema se relaciona, principalmente, com a queima de combustíveis fósseis e o desmatamento da Amazônia, impactando negativamente o pleno exercício de cidadania. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, de modo a de propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que a queima de combustíveis fósseis, como carvão é usada para gerar energia, mas libera gases poluentes na atmosfera, como o dióxido de carbono. De segundo o Painel intergovernamental sobre mudanças climáticas (IPCC), eventos extremos como enchentes e onda de calor já afetam diretamente diversas regiões do Brasil. Assim, a ausência de medidas concretas contribui para a manutenção desse problema.
 Além disso, o desmatamento na Amazônia também influencia diretamente esse cenário. Tal fator se reflete na vida cotidiana de milhares de brasileiros que, diante disso, enfrentam desigualdade, insegurança alimentar e crise hídricas. Um exemplo disso é a crise hídrica de 2021, que afetou a geração de energia e elevou o custo de alimentos como o café.
 Portanto, para combater as mudanças climáticas no Brasil, é imprescindível a atuação conjunta da sociedade e do Estado O Governo Federal, por campanhas educativas, criação de leis ambientais mais rigorosas e fiscalização efetiva, deve conscientizar e punir práticas nocivas ao meio ambiente, garantindo a preservação dos recursos naturais. Ademais, a escola e a família precisam atuar na formação de cidadãos conscientes, promovendo valores como empatia, respeito e senso crítico. Somente com medidas eficazes e contínuas será possível transformar essa realidade e promovendo uma sociedade mais justa e sustentável.`
  },
  {
    id: 5,
    title: 'AS CONSEQUÊNCIAS DO DESCARTE DE LIXO ELETRÔNICO',
    summary: 'O lixo eletrônico cresce devido à falta de infraestrutura para descarte e à obsolescência programada, causando danos ambientais e sociais. Para enfrentar o problema, governo, escolas e famílias devem ampliar pontos de coleta e promover conscientização sobre consumo responsável.',
    image: 'img/AS_CONSEQUENCIAS_DO_DESCARTE_DE_LIXO_ELETRONICO.jpg',
    full: `No contexto contemporâneo, o lixo eletrônico tem se configurado como um desafio persistente na sociedade. Esse problema se relaciona, principalmente, com a falta de infraestrutura e conscientização e obsolescência programada, impactando negativamente o pleno exercício cidadania. Dessa forma, se torna fundamental analisar os fatores que contribuem para essa realidade, a de modo a propor soluções eficazes Em primeiro lugar, é necessário destacar que a ausência de políticas públicas eficazes e de pontos de coleta acessíveis dificulta o descarte correto. Essa situação é agravada pela negligência governamental, que perpetua o problema. De acordo com dados da Organização das Nações Unidas (ONU), apenas cerca de 20% do lixo eletrônico gerado em todo o mundo é reciclado de forma correta, evidenciando a dimensão do desafio. Assim, a ausência de medidas concretas contribuem para a manutenção do problema. Além disso, a obsolescência programada agrava esse cenário ao forçar o consumo constante de produtos com vida útil limitada. Isso afeta milhares de brasileiros, que enfrentam exclusão digital por não conseguirem acompanhar as exigências do mercado. Um exemplo é quando celulares antigos ficam lentos após atualizações. Essa prática reforça a necessidade de promover justiça e respeito aos direitos do consumidor.
 Portanto, para combater o uso incorreto do lixo eletrônico é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, por campanhas educativas e investimentos em pontos de coleta, garantindo o efeito de conscientização, as famílias e escolas também precisam atuar na formação de cidadãos conscientes, promovendo o bem-estar do planeta. Somente com medidas eficazes e continuas será possível transformar essa realidade e promover uma sociedade mais justa e igualitária.`
  },
  {
    id: 6,
    title: 'O CONSUMO DE ULTRAPROCESSADOS E SUAS CONSEQUÊNCIAS À SAÚDE',
    summary: 'O consumo excessivo de ultraprocessados cresce por falta de conscientização alimentar e de políticas públicas, gerando doenças e desigualdade. Para mudar esse cenário, governo, escola e família devem incentivar educação nutricional e hábitos saudáveis.',
    image: 'img/O_CONSUMO_DE_ULTRAPROCESSADOS_E_SUAS_CONSEQUENCIAS_A_SAUDE.jpg',
    full: `No contexto contemporâneo, o consumo excessivo de ultraprocessados configura-se como um desafio persistente na sociedade brasileira. Esse problema se relaciona, principalmente, com a falta de conscientização alimentar e a negligência governamental, impactando negativamente o pleno exercicio da cidadania. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, a fim de propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que a falta de conscientização alimentar colabora para o crescimento do consumo de ultraprocessados. Essa situação é agravada pela desinformação e pela ausência de políticas públicas voltadas para a educação industrializados elevam significativamente os índices de obesidade, nutricional, o que perpetua o problema. De acordo com dados da Organização Mundial da Saúde, dietas ricas em alimentos e doenças cardiovasculares, especialmente entre jovens. Assim, a ausência de medidas concretas contribui para a manutenção doproblema.
 Além disso, a negligência governamental também influencia diretamente esse cenário. Tal fator se reflete na vida cotidiana de milhares de brasileiros que, diante disso, enfrentam doenças crônicas, exclusão social e altos gastos com tratamentos médicos. Um exemplo disso é a crescente incidência de diabetes tipo 2 по país, associada ao consumo de produtos ricos em açúcar e conservantes. Isso evidencia a urgência de ações que promovam valores como equidade, justiça e respeito aos direitos humanos, garantindo à população acesso a uma alimentação saudável e acessível.
Portanto, para reduzir o consumo de ultraprocessados, cabe ao Governo promover campanhas educativas e à família e escola formar cidadãos críticos, a fim de garantir uma sociedade mais saudável.`
  },
  {
    id: 7,
    title: 'FATORES E EFEITOS DA DEPENDÊNCIA EM JOGOS DE APOSTAS NA WEB',
    summary: 'A dependência em apostas online cresce devido ao fácil acesso e à falta de regulamentação, causando prejuízos financeiros e emocionais. Para enfrentar o problema, governo e sociedade devem promover controle, conscientização e educação sobre os riscos.',
    image: 'img/jogos_de_apostas.jpg',
    full: `No contexto contemporâneo, a dependência em jogos de apostas na "web" configura-se como um desafio persistente na sociedade brasileira. Esse problema se relaciona, principalmente, com a facilidade de acesso às plataformas digitais e a ausência de regulamentações eficazes, fatores que comprometem negativamente o bem-estar psicológico e financeiro dos individuos. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, interessar-se propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que a ampla disponibilidade de sites e aplicativos de apostas "online" contribui significativamente para o aumento da dependência. Essa situação é agravada pela negligência governamental na fiscalização dessas plataformas, perpetuando para o problema. De acordo com dados da Organização Mundial da Saúde, o vício em jogos pode ser classificado como um transtorno comportamental, evidenciando o impacto da falta de controle sobre o acesso Assim, a ausência de medidas concretas contribui para a manutenção do problema e para o crescimento de casos de compulsão
 Além disso, a promessa de ganhos fáceis também influencia diretamente esse cenário. Tal fator se reflete na vida cotidiana de milhares de brasileiros que, diante disso, enfrentam exclusão social, endividamento e até quadros de depressão. Um exemplo disso é o aumento de relatos em clínicas de reabilitação sobre jovens que perderam grandes quantias de dinheiro em apostas "online". Isso evidência a urgência de ações que promovam valores como responsabilidade, educação financeira e respeito à saúde mental Portanto, combater a dependência em jogos de apostas "online" exige ação conjunta entre Estado e sociedade. O Governo Federal deve criar leis e campanhas educativas para conscientizar sobre os riscos e controlar as plataformas. Já a população precisa promover valores como empatia e senso crítico. Com medidas eficazes, será possivel transformar essa realidade e construir uma sociedade mais justa.`
  },
  {
    id: 8,
    title: 'A IMPORTÂNCIA DO TRABALHO VOLUNTÁRIO NO COMBATE ÀS DESIGUALDADES SOCIAIS',
    summary: 'Defende o volunO trabalho voluntário torna-se essencial diante das desigualdades sociais agravadas pela falta de políticas públicas eficazes. Para fortalecer seu impacto, governo, escolas e famílias devem incentivar a solidariedade e ampliar ações de engajamento social.tariado como instrumento para reduzir desigualdades e pede incentivos públicos e maior engajamento social.',
    image: 'img/voluntariado.jpg',
    full: ` 
No contexto contemporâneo, o trabalho voluntário configura-se como um desafio persistente na sociedade brasileira, especialmente no enfrentamento das desigualdades sociais. Esse problema se relaciona, principalmente, com a negligência governamental e a falta de acesso igualitário a oportunidades, impactando negativamente o pleno exercício da cidadania. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, seria interessante propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que a ausência de políticas públicas efetivas para populações vulneráveis contribui para o agravamento das desigualdades. Essa situação é perpetuada pela negligência governamental, que falha em garantir direitos básicos como educação e saúde. De acordo com dados do IBGE, milhões de brasileiros vivem abaixo da linha da pobreza, evidenciando a urgência de ações complementares, como o trabalho voluntário, para mitigar esse cenário.
 Além disso, a desinformação sobre o papel do voluntariado também influencia diretamente esse cenário. Muitos cidadãos desconhecem o impacto positivo que ações voluntárias podem gerar em comunidades carentes Um exemplo disso é o projeto "Ação da Cidadania", que mobiliza voluntários para distribuir alimentos e promover inclusão social. Isso evidência a necessidade de promover valores como empatia e solidariedade Portanto, para combater as desigualdades sociais, é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, por campanhas educativas, deve conscientizar a população sobre o valor do trabalho voluntário. Ademais, escolas e familias devem incentivar o engajamento social, promovendo respeito e senso crítico. Somente com medidas eficazes e contínuas será possível transformar essa realidade.`
  },
  {
    id: 9,
    title: 'ADULTIZAÇÃO INFANTIL – CONSEQUÊNCIAS DA PERDA IRREPARÁVEL DA INFÂNCIA',
    summary: 'TratA adultização infantil ocorre devido à exposição precoce a conteúdos impróprios e à cobrança por comportamentos maduros, prejudicando o desenvolvimento das crianças. Para enfrentá-la, é essencial que governo, escola e famílias reforcem proteção, orientação e respeito aos direitos da infância.',
    image: 'img/adultizacao.jpg',
    full: `
No contexto contemporâneo, a adultização infantil configura-se como um desafio persistente na sociedade brasileira. Esse problema está relacionado á exposição precoce a conteúdos impróprios e á cobrança por comportamentos maduros, prejudicando o desenvolvimento integral das crianças Assim, é essencial analisar os fatores que contribuem para essa realidade e propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que a influência da mídia e das redes sociais acelera a perda da infância. Essa situação é agravada pela ausência de regulamentações específicas e pela desinformação dos responsáveis, o que perpetua o problema De acordo com o filósofo Zygmunt Bauman, vivemos numa sociedade líquida, onde valores e e limites se tornam instáveis. Assim, a falta de controle sobre os conteúdos consumidos pelas crianças contribui para comportamentos precoces e impactos emocionais negativos.
 Além disso, a responsabilização precoce dentro do ambiente familiar também influencia desse cenários. Muitas crianças enfrentam tarefas e obrigações que deveriam ser destinadas a adultos, como cuidar de irmãos ou lidar com problemas financeiros.
Um exemplo disso são famílias em situação de vulnerabilidade, onde a infância é abreviada pela necessidade de sobrevivência.
Isso evidência a urgência de ações que promovam justiça e respeito aos direitos da infância
 Portanto, para combater a adultização infantil, é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, por meio de campanhas educativas e fiscalização de conteúdos, deve conscientizar e proteger os direitos das crianças. Ademais escolas e familias devem promover empatia, respeito e senso crítico. Somente com medidas eficazes será possível garantir uma infância plena e saudável.`
  },
  {
    id: 10,
    title: 'CAMINHOS PARA COMBATER O ETARISMO NAS RELAÇÕES SOCIAIS',
    summary: 'O etarismo no Brasil persiste devido à valorização excessiva da juventude e à falta de informação sobre o envelhecimento, causando exclusão e preconceito contra idosos. Para enfrentá-lo, é essencial que governo, escola e sociedade promovam respeito, inclusão e conscientização.',
    image: 'img/etarismo.jpg',
    full: `No contexto contemporâneo, o etarismo configura-se como um desafio persistente na sociedade brasileira. Esse problema está relacionado, principalmente, à valorização excessiva da juventude e á desinformação sobre o envelhecimento, impactando
negativamente o pleno exercício da cidadania por pessoas idosas.
 Dessa forma, toma-se essencial analisar os fatores que contribuem para essa realidade, de modo a propor soluções eficazes Em primeiro lugar é importante destacar que a cultura da produtividade e da estética reforça preconceitos contra pessoas idosas. Essa situação é agravada pela negligência governamental na promoção de políticas inclusivas, o que perpétua para esse problema. Segundo a OMS, o etarismo afeta a saúde mental e física dos idosos, evidenciando a urgência de medidas que combatam esse preconceito.
 Além disso, a exclusão de pessoas idosas do mercado de trabalho e de espaços sociais também influência diretamente esse cenário.
 Tal fator se reflete na vida cotidiana de milhares de brasileiros que combatam esse preconceito.
 Além disso, a exclusão de pessoas idosas do mercado de trabalho e de espaços sociais também influência diretamente esse cenário. Tal fator se reflete na vida cotidiana de milhares de brasileiros que enfrentam desigualdade e invisibilidade. Um exemplo disso éa dificuldade que muitos idosos têm em conseguir emprego, mesmo possuindo experiência. Isso evidência a necessidade de ações que promovam valores como respeito, inclusão e justiça social Assim, para combater o etarismo nas relações sociais, é imprescindível a atuação conjunta da sociedade e do estado. O Governo Federal, por meios de campanhas educativas que conscientizam a população sobre o respeito á terceira idade. Ademais, escola e familia precisam colaborar na formação de cidadãos mais empáticos e críticos. Com medidas eficazes, será possível reduzir o preconceito e construir uma sociedade mais igualitária.`
  },
  {
    id: 11,
    title: 'A IMPORTÂNCIA DA EDUCAÇÃO FINANCEIRA PARA OS JOVENS',
    summary: 'Defende A falta de educação financeira nas escolas e a influência da cultura consumista deixam os jovens despreparados para lidar com o dinheiro. É essencial que governo, escolas e famílias promovam formação financeira para garantir autonomia e responsabilidade.',
    image: 'img/educacao_financeira.jpg',
    full: `No contexto contemporâneo, a educação financeira para os jovens configura-se como um desafio persistente na sociedade brasileira. Esse problema está relacionado principalmente, à ausência de conteúdos financeiros no currículo escolar e à influência da cultura consumista, impactando negativamente o pleno exercício da cidadania. Diante disso, torna-se essencial analisar os fatores que contribuem para essa realidade, de modo a propor soluções eficazes
 Em primeiro lugar, é necessário destacar que a falta de preparo dos jovens para lidar com o dinheiro compromete sua autonomia e estabilidade futura. Essa situação é agravada pela negligência governamental em incluir a educação financeira como disciplina obrigatória nas escolas, perpetuando o problema. Segundo pesquisa do SPC Brasil, mais de 60% dos jovens brasileiros não sabem como organizar suas finanças. Assim, a ausência de políticas concretas contribui para o endividamento precoce e a vulnerabilidade econômica. Além disso, a influenciadas redes sociais e da publicidade estimula o consumo impulsivo, dificultando a construção de hábitos financeiros saudáveis. Tal fator se reflete na vida cotidiana de milhares de jovens que enfrentam dificuldades para distinguir necessidades de desejos. Um exemplo disso é o uso excessivo de crédito para adquirir bens supérfluos, sem planejamento. Isso evidencia urgência de ações que promovam responsabilidade e consciência crítica.
 Portanto, para combater a falta de educação financeira entre os jovens, é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, por meio de campanhas educativas e da inclusão do tema nas escolas deve conscientizar e educar, garantindo uma formação cidadã. Ademais, famílias e instituições de ensino devem promover valores como empatia, respeito e senso critico Somente com medidas eficazes será possível transformar essa realidade.`
  },
  {
    id: 12,
    title: 'DESAFIOS PARA A VALORIZAÇÃO DA CULTURA POPULAR BRASILEIRA',
    summary: 'A cultura popular brasileira ainda é desvalorizada devido à falta de políticas públicas e ao preconceito cultural, o que ameaça suas tradições. Para preservá-la, é essencial que governo, escola e sociedade promovam respeito, reconhecimento e incentivo às manifestações regionais.',
    image: 'img/DESAFIOS_PARA_A_VALORIZACAO_DA_CULTURA_POPULAR_BRASILEIRA.jpg',
    full: `No contexto contemporâneo, a valorização da cultura popular brasileira configura-se como um desafio persistente na sociedade. Esse problema se relaciona, principalmente, com a negligência governamental e o preconceito cultural, impactando negativamente o pleno exercício da cidadania. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, a fim de propor soluções eficazes. 
Em primeiro lugar, é necessário destacar que a cultura popular brasileira, embora rica e diversa, ainda sofre com a falta de reconhecimento institucional. Essa situação é agravada pela ausência de políticas públicas voltadas à preservação e à divulgação das manifestações culturais regionais. De acordo com o Instituto do Patrimônio Histórico e Artístico Nacional (IPHAN), muitas tradições correm risco de desaparecer por falta de incentivo Assim, a omissão do poder público contribui para a marginalização dessas expressões culturais.
 Além disso, o preconceito cultural também influencia diretamente esse cenário. Tal fator se reflete na vida cotidiana de milhares de brasileiros que, diante disso, enfrentam exclusão e desvalorização de suas raízes. Um exemplo disso é a resistência à inserção de manifestações como o maracatu ou o repente nos curriculos escolares. Isso evidencia a urgência de ações que promovam respeito à diversidade e valorização da identidade nacional. 
 Portanto, para combater a desvalorização da cultura popular brasileira, é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, por meio de campanhas educativas e incentivos culturais, deve promover o reconhecimento dessas manifestações, garantindo sua preservação. Ademais, a escola e a familia precisam atuar na formação de cidadãos conscientes, promovendo empatia, respeito e senso crítico. Somente com medidas eficazes e contínuas é possível transformar essa realidade e promover uma sociedade mais justa e plural.`
  },
  {
    id: 13,
    title: 'CAMINHOS PARA A UNIVERSALIZAÇÃO DO SANEAMENTO BÁSICO NO BRASIL',
    summary: 'O saneamento básico no Brasil ainda é precário devido à desigualdade e à falta de investimentos, especialmente nas regiões Norte e Nordeste. São necessárias ações governamentais e sociais para garantir acesso digno à água e ao esgoto.',
    image: 'img/saneamento_basico.jpg',
    full: `No contexto contemporâneo, a universalização do saneamento básico configura-se como um desafio persistente na sociedade brasileira. Esse problema se relaciona, principalmente, com a desigualdade socioeconômica e a negligência governamental, impactando negativamente o pleno exercício da cidadania. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, a fim de propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que milhões de brasileiros ainda vivem sem acesso à água potável e à coleta de esgoto. Essa situação é agravada pela ausência de políticas públicas eficazes, o que perpetua o problema. Segundo o Plano Nacional de Saneamento Básico (Plansab), cerca de 35 milhões de pessoas não têm acesso à água tratada, e mais de 100 milhões vivem sem coleta de esgoto. A falta de investimentos e fiscalização contribui diretamente para a manutenção dessa realidade.
 Além disso, a desigualdade regional também influencia esse cenário. Regiões como o Norte e o Nordeste apresentam os piores indices de cobertura sanitária, refletindo exclusão e vulnerabilidade Um exemplo disso é o baixo percentual de esgoto tratado nessas áreas, o que compromete a saúde pública e o meio ambiente. Isso evidência a urgência de ações que promovam equidade e respeito aos direitos humanos.
 Portanto, para combater a precariedade do saneamento básico no Brasil, é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, por meio de campanhas educativas, investimentos em infraestrutura e fiscalização, deve conscientizar e promover o acesso universal ao saneamento. Ademais, a escola e a familia devem formar cidadãos críticos e empáticos. Somente com medidas eficazes e contínuas será possível transformar essa realidade`
  },
  {
    id: 14,
    title: 'O PAPEL DO ESPORTE COMO FERRAMENTA DE TRANSFORMAÇÃO SOCIAL',
    summary: 'MA falta de políticas públicas e de acesso igualitário ao esporte impede seu papel transformador na vida de jovens em comunidades vulneráveis. É essencial que governo, escola e sociedade ampliem projetos esportivos para garantir inclusão e reduzir desigualdades.ostra como o esporte pode promover inclusão e desenvolvimento social, pedindo investimentos em infraestrutura e programas sociais.',
    full: `No contexto contemporâneo, a prática do esporte como ferramenta de transformação social configura-se como um desafio persistente na sociedade brasileira. Esse problema se relaciona, principalmente, com a negligência governamental e a falta de acesso igualitário às atividades esportivas, impactando negativamente o pleno exercício da cidadania. Dessa forma, torna-se fundamental analisar os fatores que contribuem para essa realidade, a fim de propor soluções eficazes.
 Em primeiro lugar, é necessário destacar que a ausência de políticas públicas voltadas ao incentivo esportivo em comunidades vulneráveis limita o potencial transformador do esporte. Essa situação é agravada pela negligência governamental, o que perpetua o problema. De acordo com o sociólogo Pierre Bourdieu, o capital cultural influencia diretamente as oportunidades de ascensão social, e o esporte pode ser um meio de acesso a esse capital. Assim, a ausência de medidas concretas contribui para a manutenção da exclusão social também influencia diretamente esse cenário. Tal fator se reflete na vida cotidiana de milhares de brasileiros que, diante disso, enfrentam desigualdade e exclusão. Um exemplo disso é a dificuldade de acesso a esportes como tênis ou natação em regiões periféricas. Isso evidência a urgência de ações que promovam valores como equidade, justiça e respeito aos direitos humanos. Portanto, para combater esse problema, é imprescindível a atuação conjunta da sociedade e do Estado. O Governo Federal, por meio de campanhas educativas e incentivos a projetos esportivos comunitários, deve promover inclusão e conscientização, garantindo maior acesso ao esporte. Ademais, a escola e a família precisam atuar na formação de cidadãos conscientes, promovendo empatia, respeito e senso crítico. Somente com medidas eficazes e contínuas é possível transformar essa realidade e promover uma sociedade mais justa e igualitária.`
  },
  {
    id: 15,
    title: 'CRÔNICA',
    summary: 'o silêncio do luto',
    full: `O luto não chega com barulho Ele, vem devagar como uma sombra que se estende quando o sol se põe. No começo tudo perece ser irreal.
o corpo está aqui, mas a alma demora  a aceitar a ausência. O mundo continua, os dias passam mas dentro da gente tempo parece parar.
Há quem diga que luto é dor E é, mas também è amor que ficou sem endereço, saudade que não sabe para onde ir. E o abraço que falta, a voz que ecoa na lembrança, o hábito de olhar para o lado e esperar alguém que não vem mais.
Com o tempo , a dor muda de forma, não desaparece mas aprende a caber. luto se transforma em lembrança, em prece, em gratidão. E agente entende que quem partiu não se foi por completo ficou um pouco, em cada pedaço do coração que ainda chama pelo nome.
`
  }
];

// Render os cards na página
const container = document.getElementById('cards');
essays.forEach(e => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <h2>${e.title}</h2>
    <p class="summary">${e.summary}</p>
    <div class="meta">
      <div style="display:flex;gap:8px;align-items:center">
        <div class="icon" aria-hidden>📄</div>
        <div style="color:var(--muted);font-size:13px">Redação ${e.id}</div>
      </div>
      <div class="actions">
        <button class="btn" data-id="${e.id}" title="Abrir redação">Abrir</button>
        <button class="btn" data-id-print="${e.id}" title="Baixar texto">Baixar</button>
      </div>
    </div>
  `;
  container.appendChild(card);
});

// Controles do modal
const overlay = document.getElementById('overlay');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('closeBtn');

function openModal(id) {
  const item = essays.find(x => x.id === Number(id));
  if (!item) return;
  modalTitle.textContent = item.title;
  modalContent.innerHTML = '';

  // imagem
  const img = document.createElement('img');
  img.src = item.image;
  img.alt = item.title + ' — imagem representativa';
  modalContent.appendChild(img);

  // texto completo, respeitando parágrafos
  item.full.split('\n\n').forEach(p => {
    const pNode = document.createElement('p');
    pNode.textContent = p.trim();
    modalContent.appendChild(pNode);
  });

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  closeBtn.focus();
}

function closeModal() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
}

// Eventos de clique
document.addEventListener('click', ev => {
  const open = ev.target.closest('[data-id]');
  if (open) {
    openModal(open.getAttribute('data-id'));
    return;
  }

  const down = ev.target.closest('[data-id-print]');
  if (down) {
    const id = down.getAttribute('data-id-print');
    const item = essays.find(x => x.id === Number(id));
    if (item) {
      const blob = new Blob([item.title + "\n\n" + item.full], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = item.title.replace(/[^a-z0-9\-]/gi, '_') + '.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }
    return;
  }

  if (ev.target === overlay || ev.target === closeBtn) {
    closeModal();
  }
});

// Suporte ao teclado
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});
