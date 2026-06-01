import { quedaEDefesaManualDynamics } from './quedaEDefesa';
import { posicionamentoManualDynamics } from './posicionamento';
import { confrontoDiretoManualDynamics } from './confrontoDireto';

export interface Dynamic {
  id: number;
  title: string;
  area: string;
  icon: string;
  difficulty: string;
  duration: string;
  focus: string;
  materials: string[];
  overview: string;
  steps: string[];
  tip?: string;
  attention?: string;
  coachTip?: string;
  variation?: string;
  subItems?: Omit<Dynamic, 'id' | 'area'>[];
  externalLink?: string;
  youtubeId?: string;
  isShort?: boolean;
}

const rawVideoData = [
  { id: "MREzY94_Mlg", isShort: false, title: "Treino do Dia: Reflexos Rápidos" },
  { id: "J8mYIqYg1-Q", isShort: false, title: "Como Melhorar o Tempo de Reação" },
  { id: "bIeOuyGfQvA", isShort: false, title: "Técnicas de Mergulho do Goleiro" },
  { id: "bcl_M4N4Lp4", isShort: true, title: "Agilidade Curta de Solo" },
  { id: "r7S5Bf_or0s", isShort: false, title: "Drills com Bola de Tênis" }
];

const videoDynamics: Omit<Dynamic, 'id'>[] = rawVideoData.map((v, index) => ({
  title: v.title,
  area: "Vídeos",
  icon: "🎥",
  difficulty: "Iniciante",
  duration: "Variada",
  focus: "Treinamento Visual e Análise Técnica",
  materials: ["Celular ou TV para assistir"],
  overview: "Assista a este vídeo para ter insights incríveis sobre práticas de treinamento e dinâmicas avançadas de goleiros.",
  steps: [
    "Clique no play do vídeo para assistir.",
    "Analise o posicionamento do calcanhar e quadril dos arqueiros.",
    "Tente replicar os mesmos drills de agilidade em sua sessão de treino."
  ],
  tip: "Preste atenção aos micro-movimentos de pés e ajuste de mãos no momento da batida.",
  subItems: undefined,
  youtubeId: v.id,
  isShort: v.isShort
}));

const areasConfig: { name: string; icon: string; themes?: string[] }[] = [
  { name: "Tempo de Reação", icon: "⚡" },
  { name: "Saídas do Gol", icon: "🏃" },
  { name: "Queda e Defesa", icon: "🧤" },
  { name: "Posicionamento", icon: "📐" },
  { name: "1x1 Confronto Direto", icon: "🔥" }
];

const tempoDeReacaoManualDynamics: Omit<Dynamic, 'id' | 'area'>[] = [
  {
    title: "Queda e Levanta com Estímulo de Cor",
    icon: "🟢",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Processamento de códigos de cor e reação veloz",
    materials: ["3 coletes coloridos (verde, vermelho, amarelo)", "apito"],
    overview: "Fazer o goleiro reagir o mais rápido possível assim que enxergar uma cor determinada, reduzindo o tempo entre estímulo visual e resposta do corpo.",
    steps: [
      "Coloque o goleiro em pé, na linha do gol, com joelhos levemente dobrados e peso do corpo levemente à frente — posição de prontidão.",
      "O treinador fica a 6 metros de distância, de frente para o goleiro, com os três coletes escondidos atrás das costas.",
      "Combine o código: colete VERDE = mergulha para a direita; colete VERMELHO = mergulha para a esquerda; colete AMARELO = salta para cima com os dois braços.",
      "O treinador levanta um colete de forma rápida e clara. O goleiro executa o movimento correspondente sem hesitar.",
      "Após cada movimento, o goleiro retorna ao centro imediatamente e assume a prontidão.",
      "Faça 10 estímulos por série, 3 séries com intervalo de 30 segundos de descanso."
    ],
    attention: "O treinador NÃO deve dar nenhuma pista com o corpo antes de mostrar o colete. Mostrar sempre na mesma altura para que a cor seja o único sinal.",
    coachTip: "Anote quantos movimentos o goleiro fez corretamente por série. Com o tempo, o número de acertos aumenta e o tempo de reação cai. Esse é o sinal de evolução.",
    variation: "Adicione um colete AZUL com significado 'não se mova' para treinar também a inibição — não reagir ao sinal errado é tão importante quanto reagir ao certo."
  },
  {
    title: "Solta a Bola — Reação Pura",
    icon: "⚽",
    difficulty: "Iniciante",
    duration: "10 min",
    focus: "Reflexo primário de acompanhamento visual e queda",
    materials: ["2 bolas de futebol"],
    overview: "Treinar o reflexo mais básico e instintivo do goleiro: ver a bola se mover e agir relâmpago sem chute ou direção previamente conhecidos.",
    steps: [
      "O goleiro posiciona-se a 3 metros do treinador, em pé, com braços relaxados e olhos fixos nas mãos do treinador.",
      "O treinador segura duas bolas, uma em cada mão, com os braços estendidos na altura dos ombros.",
      "Sem qualquer aviso ou gesto adicional, o treinador solta UMA das bolas deixando-a cair em queda livre.",
      "O goleiro deve mergulhar de imediato para agarrar a bola ANTES que ela quique no solo pela segunda vez.",
      "Retorne ao centro e repita o estímulo de prontidão.",
      "Faça 10 repetições por série, alternando as mãos aleatoriamente. Complete 3 séries."
    ],
    tip: "O treinador deve evitar inclinações ou respirações antes de soltar a bola para isolar puramente os reflexos de reação."
  },
  {
    title: "Bola de Tênis na Parede",
    icon: "🎾",
    difficulty: "Iniciante",
    duration: "12 min",
    focus: "Reflexos palmares e rastreamento ocular rápido",
    materials: ["3 bolas de tênis", "uma parede lisa"],
    overview: "Desenvolver reflexo rápido de mão e rastreamento visual com bola pequena. A bola menor ricocheteia de forma veloz e força o foco ocular contínuo.",
    steps: [
      "O goleiro fica a 2,5 metros de distância da parede com joelhos semi-flexionados e mãos na altura do peito.",
      "O treinador joga a bola de tênis com força contra a parede, mudando direções e alturas (centro, esquerda, direita, alto).",
      "O goleiro deve agarrar ou desviar o ressalto da parede com uma ou ambas as mãos.",
      "Não há pausas entre os arremessos — tocou a bola, o treinador já dispara a próxima.",
      "Realize séries dinâmicas de 15 arremessos, 3 séries com 30 segundos de pausa."
    ],
    tip: "O goleiro nunca deve piscar ou fechar as pálpebras por medo. Se isso ocorrer, reduza um pouco a potência no início."
  },
  {
    title: "Estímulo Sonoro — Reação ao Apito",
    icon: "📢",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Ativação de canais auditivos reflexos rápidos",
    materials: ["Apito de campo", "bola de futebol", "4 cones"],
    overview: "Treinar o goleiro a reagir velozmente a um som específico de apito, replicando reflexos auditivos de chutes que ele não consegue enxergar.",
    steps: [
      "Posicione 4 cones: um atrás de cada trave de poste, um no centro do gol e um na marca do pênalti.",
      "O goleiro fica estacionado no centro do gol, de costas para o campo (de frente para a rede).",
      "Ao som de UM apito: gira para a direita, toca o cone da trave direita e volta de costas ao centro.",
      "Ao som de DOIS apitos: gira para a esquerda e toca o cone da trave esquerda.",
      "Ao som de TRÊS apitos: dá o sprint até o cone do pênalti simulando corte e retorna.",
      "O treinador alterna os códigos aleatoriamente. Faça 12 estímulos com 45 segundos de descanso, 3 séries."
    ],
    tip: "Este é um exercício ideal para ser usado como ativação neural no aquecimento focado."
  },
  {
    title: "Defesa de Curta Distância — Reação Pura",
    icon: "🥅",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Reflexos à queima-roupa e desvios de área",
    materials: ["Bola de futebol", "cone de marcação a 5 metros do gol"],
    overview: "Simular finalizações de dentro da área com curtíssimo tempo de voo onde a leitura visual normal é insuficiente e exige agilidade pura.",
    steps: [
      "Marque a área de chute com um cone posicionado a exatamente 5 metros da linha da cal do gol.",
      "O goleiro assume a prontidão clássica de pernas dobradas e braços abertos na altura dos quadris.",
      "O batedor posicionado chuta forte e direto variando cantos e força sem anunciar.",
      "O goleiro é obrigado a permanecer imóvel até o contato do pé com a bola, reagindo inteiramente de reflexo.",
      "Após cada intervenção, reposicione rápido ao meio.",
      "Execute 8 chutes por série, 4 séries com 1 minuto de recuperação."
    ],
    tip: "Se o goleiro estiver se atirando antes da batida (adivinhando), repreenda. O foco é reagir, e não antecipar cegamente."
  },
  {
    title: "Palmas — Código de Reação Auditiva",
    icon: "👏",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Orientação e reação motora sob bloqueio visual",
    materials: ["Nenhum material necessário"],
    overview: "Uso do som de batidas de palma como gatilho de ativação para comandos físicos, isolando e aprimorando as conexões cognitivo-motoras auditivas.",
    steps: [
      "Combine o código com o arqueiro: 1 palma = mergulha à direita; 2 palmas = mergulha à esquerda; 3 palmas = salta alto; palma dupla rápida = agacha rente ao solo.",
      "O goleiro fecha completamente as pálpebras em posição de prontidão.",
      "O treinador bate as palmas e o goleiro executa o movimento com o máximo de aceleração possível.",
      "Após a defesa fictícia, desliga os olhos e volta ao meio.",
      "Faça 20 estímulos por série, 3 séries com 1 minuto de descanso."
    ],
    tip: "Varie o intervalo de tempo entre as palmas de 3 a 8 segundos para impedir a formação de ritmo mecânico de contagem."
  },
  {
    title: "Bola Jogada de Cima — Reação à Queda Vertical",
    icon: "⬆️",
    difficulty: "Intermediário",
    duration: "12 min",
    focus: "Timing de tempo de bola de cruzamentos",
    materials: ["Bola de futebol", "Cadeira ou arquibancada alta para suporte"],
    overview: "Treinar a leitura de bolas aéreas descendentes e o momento perfeito do salto, preparando o atleta para bolas de escanteios no segundo poste.",
    steps: [
      "O goleiro posiciona-se na linha do gol, abaixo de um assistente elevado (ou com bola lançada de modo vertical alto).",
      "O assistente joga a bola reta para cima a 4 metros de altura no mínimo.",
      "O goleiro faz a leitura, calcula o tempo de queda e salta de encontro à bola para agarrá-la no ponto máximo de seu alcance.",
      "A meta é retê-la firmemente antes de cair na altura de seus olhos.",
      "Repita 10 interceptações de série, complete 3 séries com 45 segundos de pausa."
    ],
    tip: "Evite que o goleiro pule antes do ponto máximo, pois a tendência de subida gera perda de contato no ar."
  },
  {
    title: "Circuito Curto com Defesa Final",
    icon: "⏹️",
    difficulty: "Avançado",
    duration: "18 min",
    focus: "Velocidade na movimentação e agilidade física sob desgaste",
    materials: ["4 cones de sinalização", "bola de futebol"],
    overview: "Misturar exaustão cardiovascular curta com tomada de decisão reflexiva rápida, gerando o contexto típico de finais de partidas onde os braços pesam.",
    steps: [
      "Monte um quadrado de 3x3 metros com cones rente à linha do gol.",
      "O goleiro arranca do cone 1 (frente esquerda), toca os cones 2, 3, 4 em zigue-zague e corre em recuo rápido para cobrir o centro.",
      "No exato instante em que ele se alinha com o gol, o treinador bate forte e cruzado à baliza.",
      "O goleiro reage ao chute real e salta para desviar.",
      "Descanse 20 segundos corporais e refaça.",
      "Faça 6 repetições por série, 3 séries com 1m 30s de pausa."
    ],
    tip: "O batedor não deve aguardar a estabilização corporal do atleta; o chute deve pegá-lo em pleno estado de transição física."
  },
  {
    title: "Sequência Esquerda-Direita em Velocidade",
    icon: "↔️",
    difficulty: "Avançado",
    duration: "20 min",
    focus: "Tempo de reerguimento técnico de chão",
    materials: ["2 bolas", "2 assistentes laterais"],
    overview: "Treinar a capacidade de reação dupla em curtíssimo intervalo, simulando a dinâmica de chutes sucessivos e rebotes em fuzilamentos de pequena área.",
    steps: [
      "Dois assistentes posicionam-se com bolas em ângulo de 45 graus, distantes 10 metros da área.",
      "O goleiro assume a prontidão no meio do gol.",
      "O assistente da esquerda chuta firme e o goleiro cai para espalmar de lado.",
      "Imediatamente, no máximo 2 segundos depois sem tempo do atleta se levantar de todo, o assistente da direita chutes no canto aposto.",
      "O atleta usa a única mão de impulsão do solo e se estende para abafar o segundo chute.",
      "Faça 6 pares duplos de chutes (12 defesas) por série, 4 séries intensas."
    ],
    tip: "Este exercício desenvolve a musculatura abdominal inferior para explosões ágeis no solo de retreinamento."
  },
  {
    title: "Olhos Fechados — Abre e Reage",
    icon: "🙈",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Isolamento cognitivo e eliminação de dicas visuais corporais",
    materials: ["Bola de futebol"],
    overview: "Anular todas as referências do batedor antes do impacto e forçar o goleiro a ler a bola na trajetória aérea de velocidade em voo.",
    steps: [
      "O goleiro posiciona-se em prontidão no centro da baliza de olhos bem fechados.",
      "O treinador coordena o chute de 10 metros e grita 'AGORA!' rigorosamente no instante do chute firme.",
      "O goleiro escancara os dentes de olhos abertos no som e reage rápido para estancar a bola já navegando a caminho.",
      "No início de treino recue a batida para 10 metros; evolua para 8 e 6 metros com o ganho de rapidez visual."
    ],
    tip: "Gritar 'AGORA' no momento de impacto é fundamental; gritos anteriores estragam a isolabilidade técnica visual."
  },
  {
    title: "Defesa do Rebote Imediato",
    icon: "🔄",
    difficulty: "Avançado",
    duration: "18 min",
    focus: "Ativação secundária sob quedas consecutivas",
    materials: ["2 bolas de futebol", "1 assistente batedor"],
    overview: "Treinar o goleiro a não travar a mente do corpo após a primeira intervenção básica, mantendo postura atenta para rechaçar a sobra do rebote.",
    steps: [
      "O batedor a 8 metros desfere chute rasante no contrapé. O goleiro cai lateral e espalma o couro à frente.",
      "Imediatamente após a queda, o treinador chuta uma segunda bola murchada ou rasteira que já estava posicionada do outro lado.",
      "O arqueiro recupera a base veloz e se projeta em mergulho com pés firmes para tampar o segundo chute.",
      "Faça 6 rodadas de rebote rápido por série. Complete 4 séries com 1m de descanso."
    ],
    tip: "O segundo chute deve respeitar um tempo de 1,5 segundos no máximo após a primeira espalmada para evitar descanso neural."
  },
  {
    title: "Marcador de Posição — Pisca e Defende",
    icon: "🔦",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Reflexos táteis e processamento ocular de flashes de alta velocidade",
    materials: ["Lanterna de celular de alta potência", "bola de futebol"],
    overview: "Utilizar sinais visuais elétricos e flashes para forçar a descodificação rápida de rotas técnicas no córtex, acelerando as respostas práticas de saltos.",
    steps: [
      "O treinador fica posicionado a 6 metros apontando o canhão de flash ou lanterna para os olhos do arqueiro.",
      "O goleiro se mantém firme na base visual de observação.",
      "SINAL: Piscar UMA vez representa chute de assistente na direita; piscar DUAS vezes representa chute de assistente na esquerda.",
      "O goleiro faz a leitura e inicia a impulsão para o canto correto milissegundos antes do pé do batedor conectar a bola."
    ],
    tip: "Esta técnica simula as decisões antecipadas por dados prévios observados em cobranças de grandes jogos de competição."
  },
  {
    title: "Caça ao Cone — Reação e Deslocamento",
    icon: "⚡",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Deslocação explosiva combinada com mapa mental rápido",
    materials: ["5 cones numerados", "apito"],
    overview: "Acelerar as sinapses cognitivas sob movimentações coordenadas exigindo velocidade palmar e mapa espacial da área de gol.",
    steps: [
      "Distribua 5 cones numerados de 1 a 5 espalhados em posições de ângulo da grande área.",
      "Mostre visivelmente a casa de cada cone com o goleiro na prontidão de gol.",
      "O treinador grita um número da cabeça. O goleiro desloca em sprint máximo, toca o cone desejado e volta ao meio.",
      "Imediatamente ao encostar as travas no centro, o treinador anuncia um novo número de ataque.",
      "Efetue 8 arrancadas intensas de deslocamento por série, complete 3 séries."
    ],
    tip: "Meça com cronômetro as séries do atleta. Goleiros com melhora diminuem as séries em até 2 segundos em poucas semanas."
  },
  {
    title: "Penálti com Corpo Falso",
    icon: "🥅",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Leitura técnica da mecânica estrutural corporal do oponente",
    materials: ["Bola de futebol", "cal do calcanhar de pênalti de 11 metros"],
    overview: "Treinar a estabilização muscular e mental no meio do gol impedindo saltos e pulos precipitados gerados por fintas ou olhares de atacantes adversários.",
    steps: [
      "O batedor se posta na cal do pênalti com a bola estacionada.",
      "O arqueiro fica equilibrado simetricamente sob a linha, mãos livres erguidas.",
      "O batedor corre rápido e realiza fintas: batidas secas, paradinhas dramáticas sobre a bola ou toques de curva.",
      "O arqueiro deve segurar o equilíbrio e não dar nenhum salto até o pé realmente contactar a bola no solo.",
      "Se pular antes o chute é cancelado com reinício de série. Execute 10 penalidades completas."
    ],
    tip: "Fixe o olhar analítico no pé de apoio do batedor. Ele revela a trajetória verdadeira sem mentiras corporais."
  },
  {
    title: "Reação ao Nome — Olhos Fechados",
    icon: "🔊",
    difficulty: "Intermediário",
    duration: "12 min",
    focus: "Estímulo oral focado e ativação física direta",
    materials: ["2 assistentes com bolas de gol"],
    overview: "Utilizar gatilho oral nominal do atleta de surpresa no exato momento da batida aérea da bola para suprimir leituras e reações visuais precoces.",
    steps: [
      "Dois assistentes posicionam de lados opostos a 10 metros com suas respectivas bolas.",
      "O goleiro fecha os dentes em prontidão de pálpebras seladas no meio dos postes.",
      "Um assistente voluntário grita o nome do atleta em voz potente e chuta no mesmo milissegundo.",
      "O goleiro abre os olhos e localiza rápido o arque da bola no ar, saltando para travar no peito."
    ],
    tip: "Misture as direções e mantenha o grito no momento de impacto exato para evitar trapaças de tempo lateral."
  },
  {
    title: "Espelho com Colega",
    icon: "🪞",
    difficulty: "Iniciante",
    duration: "10 min",
    focus: "Mapeamento tátil e imitação de movimentos de pernas",
    materials: ["Nenhum acessório especial necessário"],
    overview: "Drill de imitação rápida que ativa neurônios espelho, sintonizando as respostas locomotoras de mergulho aos comandos rápidos de observação corporal.",
    steps: [
      "Os goleiros A e B ficam postados em pé frente a frente regulando uma distância de 1,5 metros.",
      "O atleta A atua como Líder técnico comandando movimentos caóticos (quedas, mergulhos, saltos latentes).",
      "O atleta B reage como Espelho, copiando ágil cada gesto tático no menor período visível de milissegundos.",
      "Exija fluidez e proíba avisos do corpo. Execute 4 turnos dinâmicos de 30 segundos alternados."
    ],
    tip: "A atividade é excelente técnica de divertimento inicial, aquecendo as juntas e ativando a resposta reflexa."
  },
  {
    title: "Defesa Após Rolamento Lateral",
    icon: "🌀",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Ativação secundária veloz após quedas corporais profundas",
    materials: ["Grama macia ou colchonete em gol", "bolas de futebol"],
    overview: "Treinar a impulsão rápida de quadril e reerguimento de perna utilizando uma bota de suporte para contra-atacar chutes de rebote imediato na raia.",
    steps: [
      "O arqueiro deita de lado no solo simulando posição de quem acabou de sofrer um mergulho profundo lateral.",
      "Ao chamado sonoro de 'VAI!' do treinador, o atleta apronta-se de pé veloz por impulsão em uma única mão firme.",
      "No exato toque de seu pé na grama o assistente chuta à trave à queima-roupa no contrapé de quedas.",
      "O arqueiro salta instintivo de elasticidade pura tentando o desvio salvador de luvas."
    ],
    tip: "Disparos prematuros e de força certa na cal do levantamento garantem o temperamento tático exigido."
  },
  {
    title: "Triângulo de Bolas de Tênis",
    icon: "🔺",
    difficulty: "Intermediário",
    duration: "12 min",
    focus: "Visão periférica expandida e agilidade em pequenos arremessos",
    materials: ["6 bolas de tênis de borracha", "3 assistentes voluntários"],
    overview: "Fortalecer a coordenação neuromuscular de dedos de forma múltipla expondo o gol a arremessos ininterruptos rápidos em curta distância periférica.",
    steps: [
      "Três parceiros erguem-se delimitando uma barreira triangular concêntrica ao goleiro a 2,5 metros.",
      "Cada assistente mantém em punho duas bolinhas de tênis de ressalto rápido.",
      "De forma silenciosa e alternada, um batedor joga a bolinha macia em rumo das mãos do goleiro.",
      "O atleta agarra e devolve veloz para o mesmo de modo a girar os olhos para o próximo arremesso nas suas costas."
    ],
    tip: "Exija que o atleta confira as bolas usando puramente a visão periférica sem mexer as travas no gramado."
  },
  {
    title: "Defesa de Chute Desviado no Cone",
    icon: "⚠️",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Adaptação instantânea de quadris a curvas súbitas",
    materials: ["2 cones chapéu gigante empilháveis", "bola de futebol"],
    overview: "Aprender a lidar com desvios súbitos na grande área causados por deflexões em zaga de jogo real, reordenando com elasticidade as mãos de bloqueio.",
    steps: [
      "Posicione os cones gigantes a 3 metros do gol bem distanciados da trave centro.",
      "O batedor chuta forte a 12 metros visando deliberadamente colidir a bola contra os cones.",
      "O choque altera a trajetória do couro com curva instável na direção de postes.",
      "O goleiro estuda o ressalto sem se atirar previamente e reage à nova rota no ar de pulo livre."
    ],
    tip: "Se jogar nas bases do chute original é falha crítica. Mantenha os quadris firmes e atire-se apenas após o impacto nos cones."
  },
  {
    title: "Série de Reação com Bola de Borracha",
    icon: "🔴",
    difficulty: "Intermediário",
    duration: "10 min",
    focus: "Restauração de reflexos de agarre a solos de ressalto caótico",
    materials: ["1 bola densa de borracha pesada"],
    overview: "Corrigir posições estáticas de braço soltando bolas que adquirem trajetórias estranhas e quiques instáveis na grama do campo ou concreto.",
    steps: [
      "O arqueiro firma-se no meio de área em prontidão.",
      "O treinador se posta a 6 metros e arremessa a bola pesada quicando com violência no solo à sua frente.",
      "O desvio do quique joga a bola altos, baixos ou laterais imprevisíveis por irregularidades de borracha.",
      "O arqueiro acompanha visualmente detalhado o ressalto e bloqueia de manoplas firmes."
    ],
    tip: "Experimente bater a bola variando a rotação de pulso para gerar spin aéreo de ressaltos ainda mais complexos."
  },
  {
    title: "Reação ao Cruzamento Variado",
    icon: "📐",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Tomada de decisão aérea rápida e leitura de cruzamentos",
    materials: ["Bolas de futebol", "Atacante cruzador na linha de fundo"],
    overview: "Estimular o discernimento tático rápido do goleiro entre abafar o ataque na pequena área ou fincar-se na trave protegendo o chute final.",
    steps: [
      "Um batedor se posiciona na ponta extrema da linha de fundo para cruzar bolas na área.",
      "O goleiro assume a prontidão de pés soltos no centro da área maior do gol.",
      "Sorteie o cruzamento: bola tensa rente à trave, bola de balão alto ao segundo poste, ou rasteira em calcanhar.",
      "O arqueiro reage com intenção total: se gritar 'MINHA!' corre e abafa; se silenciar protege a baliza."
    ],
    tip: "A indecisão é o pior cenário para gols aéreos. Ensine o atleta a ser imperioso ao definir e assumir a saída com braços."
  },
  {
    title: "Defesa de Livre Direto com Barreira",
    icon: "🧱",
    difficulty: "Intermediário",
    duration: "12 min",
    focus: "Leitura rápida de bola após cobertura e barreira visual",
    materials: ["3 a 4 atletas de linha para simular a barreira", "bolas de futebol"],
    overview: "Treinar a explosão de braço em intervenções de falta curta onde a parede de defensores tampa a trajetória de chutes firmes cruzados.",
    steps: [
      "Erga a barreira protetora de jogadores a 9 metros de distância espacial do gol.",
      "O arqueiro posiciona-se cobrando a visibilidade das traves que restaram expostas.",
      "O batedor bate faltas curtas variadas: chicoteando por fora, batidas secas ou cavadas por cima.",
      "O goleiro capta a bola só após ela cruzar a barreira de cabeças e voa para intervenção segura."
    ],
    tip: "Nunca perca o foco na parte inferior de barreira. Espiar as pernas ajuda a ler a saída de bola precocemente."
  },
  {
    title: "Pega Rápida — Série de Bolas de Tênis Lançadas",
    icon: "🟢",
    difficulty: "Iniciante",
    duration: "10 min",
    focus: "Aceleração de frequência de fechamento de mãos de pegada",
    materials: ["10 bolas de tênis de borracha", "1 assistente veloz"],
    overview: "Maximizar o volume biomecânico de fixações palmadas em curto transcorrer de tempo para afinar a agilidade de dedos contra chutes prensados.",
    steps: [
      "O assistente se ajoelha a 3 metros do atleta com o balde de 10 bolinhas em prontidão rápida.",
      "O goleiro ergue as mãos abertas de dedos dispostos na altura do peito.",
      "O assistente lança as 10 bolas de sequência acelerada nas pontas de dedos (alto, baixo, laterais).",
      "O atleta assegura de pegada de garras, solta a bola rápido e reorienta para travar a vindoura."
    ],
    tip: "Cronometre o circuito. Lance as 10 bolas em menos de 20 segundos para forçar o estresse biomecânico do atleta."
  },
  {
    title: "Saída nos Pés com Reação ao Drible",
    icon: "🦶",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Combate à queima-roupa 1x1 e leitura do drible",
    materials: ["Bola de futebol", "Atacante condutor na grande área"],
    overview: "Aperfeiçoar as tomadas de abafamento em saídas rasteiras impedindo saltos fáceis e mantendo base de perna esticada contra dribles secos.",
    steps: [
      "O atacante corre de 20 metros conduzindo a bola em direção ao gol em ritmo controlado.",
      "O goleiro sai rápido e estoca a corrida de 4 a 6 metros diante do adversário para estreitar o ângulo.",
      "O adversário toma decisões rápidas de fintas: chutar rasteiro, driblar na meia lateral ou simular toque.",
      "O goleiro reage ao lance com o braço estendido de barreira sem projetar o tronco precocemente."
    ],
    tip: "Instrua o goleiro a monitorar o quadril e peso de base do batedor. Ele revela as direções de corrida e desvios."
  },
  {
    title: "Bola Alta — Reação ao Bate-Cabeça do Atacante",
    icon: "👱",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Reflexo rápido aérea após deflexões de cabeceio",
    materials: ["Bola de futebol", "1 cruzador lateral", "1 cabeceador ativo"],
    overview: "Treinar a elasticidade das manoplas diante de testadas de área de curtíssima distância, onde a bola descarta o tempo usual de leitura de voo normal.",
    steps: [
      "O cruzador alinha-se na lateral cobrando bolas curvas diretas à pequena área do gol.",
      "O atacante salta firme entre os zagueiros e desfere testadas fortes direcionadas aos cantos de postes.",
      "O arqueiro reorienta a reação e salta no reflexo limite para espalmar na trave ou desviar do contrapé."
    ],
    tip: "Instrua o arqueiro a treinar quedas utilizando a mão trocada caso o cabeceio vá ao contrapé traseiro de salto."
  },
  {
    title: "Defesa Surpresa — Treinador Atrás",
    icon: "🔙",
    difficulty: "Avançado",
    duration: "12 min",
    focus: "Reflexos de desatenção tática e foco cognitivo circular",
    materials: ["Bola de futebol", "Assistente simulador à frente"],
    overview: "Exercitar a chamada 'visão mental de 360 graus' forçando o goleiro a registrar perigos que surgem de posições invisíveis e desprovidas de foco frontal.",
    steps: [
      "O arqueiro posiciona-se no centro da trave focado à grande área (posição comum de proteção).",
      "O treinador se posta escondido ATRÁS da linha de fundos do gol com a bola.",
      "O assistente posicionado à frente simula gestos de cruzamento para distrair a atenção do atleta.",
      "Sem som, o treinador de trás passa a bola rente ao poste rasteira por baixo de trave de surpresa.",
      "O arqueiro de escutar ou ver a poça no gramado vira de calcanhar e salta rápido para abafar."
    ],
    tip: "Este drill recondiciona os reflexos mentais ensinando a nunca desligar os canais neurais na área."
  },
  {
    title: "Pé de Apoio do Cobrador — Leitura de Penálti",
    icon: "📖",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Estudo visual mecânico de batida de falta",
    materials: ["Bola de futebol", "Cal de pênalti de 11 metros"],
    overview: "Tornar o goleiro um especialista em prever trajetórias de pênaltis reais estudando a direção em que o calcanhar de apoio é fincado antes do chute.",
    steps: [
      "Explique a lei técnica: o calcanhar de apoio do cobrador indica com 90% de certeza a direção final de bola.",
      "O cobrador avança com velocidade normal de corrida e bate as cobranças sem trapaças orais.",
      "O arqueiro estuda a fixação técnica do pé de apoio e se atira para o lado correto com aceleração."
    ],
    tip: "Treine a musculatura de glúteos e coxa para impulsão lateral máxima após decifrar o sinal anatômico de apoio."
  },
  {
    title: "Dois Gols — Defesa com Escolha Rápida",
    icon: "👥",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Tomada de decisão em frações de centésimos sob perigos bifurcados",
    materials: ["2 mini-gols recolhidos ou 4 cones", "bolas de futebol"],
    overview: "Eliminar a hesitação nervosa em lances com múltiplos batedores, exigindo uma decisão tática relâmpago de cobertura de meta.",
    steps: [
      "Monte os dois mini-gols lado a lado separados por 80 cm de margem central.",
      "Dois atacantes se perfiram a 6 metros do gol com suas bolas prontas para batida contínua.",
      "Ao chamado de apito ambos finalizam de modo desconhecido ou apenas um chuta falsamente.",
      "O goleiro avalia o mais rápido possível e se atira para tampar a baliza do chute verdadeiro."
    ],
    tip: "A mente deve estar limpa da dor do erro de escolha; o valor está na determinação instantânea de queda."
  },
  {
    title: "Salto e Pega — Bola Alta com Pressão",
    icon: "🏋️",
    difficulty: "Avançado",
    duration: "12 min",
    focus: "Impulsão de quadril e combate aéreo físico",
    materials: ["Bola de futebol", "Atacante de combate físico corporal"],
    overview: "Fortalecer a ascensão aérea de braço sob o estresse físico gerado por trombadas e contato corporal ativo de zagueiros ou atacantes oponentes.",
    steps: [
      "O treinador lança bolas curvas rasteiras ou altas de lado em rumo das traves centro.",
      "O atacante avança na corrida com o arqueiro disputando fisicamente a posse pelo ar.",
      "O goleiro salta estendendo os ganchos laterais para reter a bola de pegada firme no teto vertical."
    ],
    tip: "Flexione o joelho e use as articulações como barreira corporal protetora durante a decolagem."
  },
  {
    title: "Reação ao Chute de Fora da Área",
    icon: "🛰️",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Monitoramento de curvas de ar e balanço em voo longo",
    materials: ["Bola de futebol", "Cobrador de chutes de longa distância"],
    overview: "Treinar a paciência de base visual acompanhando curvas do vento a 20 metros de distância, evitando saltos adiantados e quedas desequilibradas.",
    steps: [
      "O batedor chuta forte a 20 metros variando efeitos e bochechas aéreas.",
      "O arqueiro posiciona-se adiantado em 1 metro da linha de gol focado em prontidão técnica de base.",
      "O atleta acompanha a rota, aguarda a descida de curva de ar e salta firme de manopla esticada."
    ],
    tip: "Não retroceda de passos; estar ligeiramente adiantado diminui os ângulos livres e favorece defesas aéreas."
  },
  {
    title: "Cinco Tiros — Pressão Contínua",
    icon: "🔥",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Resistência de reação neural sob fracionamentos seguidos",
    materials: ["5 bolas de futebol", "1 atacante ágil batedor"],
    overview: "Construir a fadiga física e cardiovascular intencional do atleta para exercitar a agilidade de impulsão cerebral sob escassez de oxigênio.",
    steps: [
      "Selecione 5 bolas de gramados alinhadas perfeitamente a 10 metros da baliza.",
      "O finalizador bate a primeira bola. O goleiro cai lateral e defende de mergulho.",
      "Sem margem para erguer o corpo, o assistente chuta a segunda bola 2 segundos após a queda.",
      "O arqueiro recupera a base ágil e se lança nas 5 defesas sequenciais da rodada."
    ],
    tip: "A velocidade dos abdominais de solo nas quedas é o que decreta a excelência deste exercício."
  },
  {
    title: "Reação na Bola Parada — Escanteio",
    icon: "🚩",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Previsão tridimensional em zonas de aglomeração de área",
    materials: ["Bolas de futebol", "1 batedor lateral", "2 batedores de área"],
    overview: "Superar a ansiedade perceptual de tráfego de cabeças em pequenas áreas coordenando saídas aéreas limpas de socos aéreos firmes.",
    steps: [
      "O cruzador bate escanteios curvados, cerrados ou à meia altura de poste.",
      "Os companheiros disputam espaço gerando toques e fintas em área de baliza central.",
      "O goleiro se lança no reflexo da bola, desvia com a ponta de luva ou soca com punho trancado."
    ],
    tip: "Sua determinação a cobrar a bola deve ser explícita com o comando sonoro potente e direto: 'MINHA!'."
  },
  {
    title: "Defesa com Óculos Escuros",
    icon: "🕶️",
    difficulty: "Iniciante",
    duration: "10 min",
    focus: "Contraste neurológico perceptual acelerado",
    materials: ["Óculos escuros de sol de plástico", "bolas de futebol"],
    overview: "Diminuir a entrada de luminosidade no início para subitamente retirar os óculos e sentir a aceleração instantânea de processamento ocular da bola.",
    steps: [
      "O arqueiro usa óculos escuros de sol modificados de baixa claridade lateral.",
      "Treine 5 Mergulhos de finalizações sob canais escuros de óculos ativos.",
      "Retire os óculos de súbito e proceda com 5 defesas idênticas em plena luz de dia.",
      "Sinta a nítida aceleração neurológica de percepção e rapidez das pontas de luva."
    ],
    tip: "Este treino estimula os canais subcorticais de prontidão instintiva de agilidade visual rápida."
  },
  {
    title: "Corrida Lateral com Finalização Surpresa",
    icon: "🏃",
    difficulty: "Intermediário",
    duration: "12 min",
    focus: "Mapeamento tático contra-pé e deslocamentos coordenados",
    materials: ["4 cones delineadores", "bolas de futebol"],
    overview: "Evitar freadas instáveis no contrapé de deslocamento lateral forçando o equilíbrio imediato no momento do chute adversário de surpresa.",
    steps: [
      "Disponha 4 cones paralelos à linha de gol separados por 1 metro de calçada.",
      "O goleiro corre de passos laterais rápidos raspando a ponta de luva nas cabeças de cones.",
      "Ao comando sonoro repentino de 'JÁ!' o batedor desfere chute no contrapé de quedas.",
      "O goleiro trava o deslocamento, ajusta as travas à grama e mergulha firme no lado inverso."
    ],
    tip: "Calcanhares colados aumentam a lentidão e quedas ruins. Desloque de base paralela de amortecimento."
  },
  {
    title: "Defesa em Zigue-Zague de Obstáculos",
    icon: "⚡",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Coordenação fina e arranques de solo velozes",
    materials: ["6 cones de sinalização de solo", "bolas de futebol"],
    overview: "Combinar o processamento de coordenação pés e agilidade na escada ou cone com a decolagem veloz de mergulhos reflexivos sequenciais.",
    steps: [
      "Coloque os 6 cones de zigue-zague a 1,5 metros distanciados no gramado da baliza.",
      "O goleiro dribla passos de agilidade de pés rápidos em zigue-zague tocando os topos dos cones.",
      "Ao cruzar a saída de cones o assistente chuta à trave em batida forte direcionada.",
      "O arqueiro reorienta a aceleração e voa de mãos estendidas para proteção segura."
    ],
    tip: "A velocidade e amortecimento de joelho na transição é o que decreta o valor técnico do exercício."
  },
  {
    title: "Bola Nas Costas — Orientação Espacial",
    icon: "👤",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Orientação e balizar sem visualizador direto",
    materials: ["Bola de futebol", "Batedor a 8 metros de cal de gol"],
    overview: "Afinar a base tátil espacial do gol sem olhar as traves ensinando o atleta a se posicionar baseado no som de impactos da batida na redonda.",
    steps: [
      "O arqueiro de costas focado à rede de gol mantém posição estática de prontidão de baliza.",
      "O batedor a 8 metros desfere chute com curva focado a poste ou ângulo de rede.",
      "Ao escutar o estalo de calçado na bola o goleiro gira rápido 180 graus e se estende de salto."
    ],
    tip: "Este drill recondiciona o atleta de bica de área a nunca perder o norte espacial de traves."
  },
  {
    title: "Marcação de Tempo — Cronômetro de Reação",
    icon: "⏱️",
    difficulty: "Iniciante",
    duration: "15 min",
    focus: "Medição de tempos e velocidade de arranques de perna",
    materials: ["Cronômetro digital manual", "cone delineador a 3 metros", "bola"],
    overview: "Obter medidas palpáveis e concretas diárias de tempo de reação corporal favorecendo o espírito competitivo técnico de melhoria rápida de tempos.",
    steps: [
      "Disponha o cone de retorno a 3 metros de linha de cal de trave.",
      "Ao erguer do braço de treinador o cronômetro começa alto de sprint.",
      "O goleiro corre rápido, rebate o cone de mão de luva e recua veloz cobrindo o gol.",
      "O tempo cessa ao cruzar a linha. Registre de forma técnica semanal de arqueiros."
    ],
    tip: "Realize este monitoramento a cada duas de semanas para incentivar o arqueiro a melhorar tempos."
  },
  {
    title: "Defesa de Bola Chutada de Costas",
    icon: "🤸",
    difficulty: "Avançado",
    duration: "12 min",
    focus: "Leitura de batidas curvas caóticas e desvios de voleio",
    materials: ["Bola de futebol leve ou esponja macia", "Batedor acrobático"],
    overview: "Remover as antecipações fáceis expondo o goleiro a voleios de costas ou bicicletas acrobáticas onde a trajetória é de leitura incrivelmente instável.",
    steps: [
      "O atacante de costas para o gol recebe cruzamentos altos manuais de bota a 8 metros.",
      "Ele finaliza rápido executando voleios de costas altos, curvas ou bicicletas divertidas.",
      "O goleiro reage puramente à rota imprevisível e lança no desvio seguro de trave."
    ],
    tip: "O uso de bolas macias previne lesões em simulações corporais complexas do batedor."
  },
  {
    title: "Gol Pequeno — Máxima Reação",
    icon: "🥅",
    difficulty: "Iniciante",
    duration: "10 min",
    focus: "Precisão espacial extrema e rebatimentos curtos",
    materials: ["2 cones de demarcação de 1,5 metros", "bolas de futebol"],
    overview: "Limitar as traves a dimensões minúsculas para forçar a agilidade técnica de pernas e velocidade de braço estendido rente ao solo.",
    steps: [
      "Erga o mini-gol empilhando cones a 1,5 metros no cento exato de traves comuns.",
      "O goleiro foca de prontidão a abafar apenas as bolas rasteiras e firmes do círculo pequeno.",
      "Os batedores aceleram passes secos buscando as arestas do mini-gol de cones.",
      "O atleta usa pés e quedas curtas de ombro para abafar de visual seguro."
    ],
    tip: "Ao voltar à baliza maior na sequência as travas e traves parecerão muito mais fáceis de cobrir."
  },
  {
    title: "Corrida de Saída com Escolha de Lado",
    icon: "🔀",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Sprint com alternância rápida de rumo e decisão espacial",
    materials: ["2 cones adicionais de sinalização lateral", "bolas de futebol"],
    overview: "Treinar saídas agressivas de baliza exigindo frenagem firme articulada e tomada de direção de sprint conforme comandos de sinalização visual rápida.",
    steps: [
      "Disponha um cone lateral na esquerda e um na direita distanciados 8 metros de traves.",
      "O arqueiro corre rápido de frente no sprint ao apito de treinador.",
      "Após 3 passos rápidos, de braço erguido o treinador aponta veloz para um dos lados.",
      "O goleiro breca ágil de calcanhar, corre e rebate o cone indicado de luva e volta rápido de costas."
    ],
    tip: "Verifique se a freada é feita com pés paralelos de amortecimento protegendo as juntas."
  },
  {
    title: "Defesa da Marca do Pênalti — Saída a Tempo",
    icon: "⏱️",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Abafamento rasteiro rápido de bacia de área",
    materials: ["Bola de futebol", "marcações táticas de cal de 4m e 11m"],
    overview: "Regular o timing exato de saídas rasteiras abafadas impedindo chutes colocados por cobertura ou batidas rasantes por debaixo do corpo.",
    steps: [
      "Defina a cal de saída a 4 metros de baliza com o goleiro postou ao fundo.",
      "O finalizador corre e desfere batidas de bacia aberta do calcanhar do pênalti.",
      "O goleiro se lança no sprint e deve cruzar a cal de 4 metros exatamente na batida de bola.",
      "O arqueiro estende os ganchos laterais em rede abrindo o tronco de barreira tátil."
    ],
    tip: "Sair adiantado favorece gols de coberturas rápidas. Sair atrasado anula a barreira de abafamento."
  },
  {
    title: "Jogo Reduzido — Goleiro Reativo",
    icon: "🎮",
    difficulty: "Intermediário",
    duration: "20 min",
    focus: "Cenários dinâmicos de jogo em reflexo integral",
    materials: ["Mini-gols táticos", "4 a 6 jogadores de linha ativos no gramado"],
    overview: "Forçar a união de toda a bagagem prática reflexiva de solo em partidas reduzidas e dinâmicas de 3x3 sem tempos mortos de zaga.",
    steps: [
      "Configure a quadra reduzida de 20x30m contendo batedores frequentes chutando livre.",
      "O goleiro gerencia cruzamentos de fundo de linha, fintas cara a cara, desvios e rebotes de postes.",
      "O ritmo acelerado de chutes curtos gera a melhor fixação de reflexos sob desgaste físico."
    ],
    tip: "Debata os comportamentos de rebote e posicionamento após final de sessões."
  },
  {
    title: "Desafio do Reglete — Medir a Reação",
    icon: "📏",
    difficulty: "Iniciante",
    duration: "10 min",
    focus: "Agilidade palmar de garra palpebral puro",
    materials: ["Régua de medição de alumínio de 50 cm"],
    overview: "Medição palpável simples de agilidade do sistema nervoso capturando quedas livres de réguas metálicas estimulando o foco de arqueiros.",
    steps: [
      "O assistente segura a barra verticalmente sobre a mão aberta do goleiro.",
      "O goleiro aproxima o polegar de margem de 1 cm sem encostar na régua de alumínio.",
      "De forma muda e sem indícios a régua cai de queda estendida livre.",
      "O atleta fecha as pinças rápidas para prender antes de cair completa."
    ],
    tip: "Anote e faça competições divertidas entre os goleiros de sua base promovendo união técnica."
  },
  {
    title: "Sequência de Cores no Corpo — Toca e Reage",
    icon: "🎨",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Estresse neurológico multifocal coordenativo",
    materials: ["3 coletes coloridos de treino", "bola de futebol"],
    overview: "Estimular o tempo de reação cognitiva do goleiro distraindo as luvas com toques de coordenação no próprio corpo antes do mergulho rasante.",
    steps: [
      "Defina o código: VERDE = coxa direita; VERMELHO = coxa esquerda; AMARELO = testa.",
      "O treinador levanta o colete de cor e o goleiro rapidamente faz o toque no ponto indicado.",
      "No milissegundo do toque o batedor bate forte de primeira à baliza.",
      "O arqueiro desliga o foco coordenativo e voa de prontidão de luva firme ao drible."
    ],
    tip: "Excelente drill para quebrar o hábito estático de manter mãos caídas no abdômen."
  },
  {
    title: "Triangulação com Defesa Final",
    icon: "🔱",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Rastreamento tático de rotas e passes de área",
    materials: ["Bolas de futebol", "3 batedores rápidos em raia"],
    overview: "Replicar a velocidade tática de tabelas e passes quebra-linhas na área, exigindo ajuste de travas e bisectrizes visuais constantes de arqueiros.",
    steps: [
      "Três atletas circulam bola rápida variando posições na raia sem reter a redonda.",
      "O goleiro desloca pequeno acompanhando de pernas os calçados e bisectriz das traves.",
      "Ao chute repentino de surpresa, o arqueiro breca e decola de salto nos postes."
    ],
    tip: "Instrua os passes a serem velozes e curtos. Passes lentos arruínam a prontidão do goleiro."
  },
  {
    title: "Defesa em Série com Intervalo Variável",
    icon: "⏱️",
    difficulty: "Avançado",
    duration: "15 min",
    focus: "Estado de estresse reflexo sob tempos variantes",
    materials: ["5 bolas de futebol", "1 batedor firme"],
    overview: "Manter o sistema tático neuromuscular em alerta total disparando chutes em tempos variáveis na raia forçando prontidão sem descansos fixos.",
    steps: [
      "O batedor alinha as 5 bolas a 12 metros de baliza.",
      "Chuta a primeira; após o mergulho as batidas seguintes ocorrem de prazos caóticos (2s, 6s, 1s, 4s).",
      "O goleiro é obrigado a segurar a posição de mola estática mantendo mãos altas e base dobrada."
    ],
    tip: "O facilitador deve usar fintas de chute corporais para testar se o goleiro está se atirando por puro desespero."
  },
  {
    title: "Último Recurso — Defesa com o Pé",
    icon: "👟",
    difficulty: "Intermediário",
    duration: "12 min",
    focus: "Abafamento rasteiro com calcanhar e pés rápidos",
    materials: ["Bolas de futebol", "1 finalizador a 4 metros de baliza"],
    overview: "Despertar o reflexo palmar de pernas e bota para desvios rasantes que descartam o tempo de descida manual, salvando bolas de drible direto.",
    steps: [
      "O batedor posicionado a 4 metros chuta chapa firme rente aos dois postes inferiores.",
      "O goleiro atua com braços trancados nas costas, usando unicamente pernas e calcanhar.",
      "Ele se lança estendendo a bota de lado para desviar a redonda da linha de gols.",
      "Faça 10 chutes firmes por rodada, complete 3 séries."
    ],
    tip: "Ao libertar os braços o arqueiro sentirá as pernas operarem com perfeita coordenação e grip do solo."
  },
  {
    title: "Bola ao Rosto — Não Feche os Olhos",
    icon: "👁️",
    difficulty: "Iniciante",
    duration: "10 min",
    focus: "Prevenção de piscar de pálpebra sob pancadas próximas",
    materials: ["Bola leve de esponja macia ou tênis", "1 assistente manual"],
    overview: "Combater o reflexo involuntário palpebral de fechar os olhos na hora do impacto da bola no rosto, mantendo a visão de rebote limpa e sob controle.",
    steps: [
      "O assistente a 2 metros joga a bola macia e leve flutuada direto no rosto do goleiro.",
      "O goleiro mantém mãos erguidas de barreira de dedos e DEVE reter com olhos escancarados de foco.",
      "Se piscar ou virar o rosto a série retrocede para o zero. Faça 15 repetições limpas de foco."
    ],
    tip: "A compreensão técnica de que os olhos abertos protegem o rosto ajuda o arqueiro de base a vencer o medo."
  },
  {
    title: "Sessão Livre — Goleiro Escolhe o Lado",
    icon: "🆓",
    difficulty: "Iniciante",
    duration: "12 min",
    focus: "Reflexão sobre drible de fintas e análise técnica de pênaltis",
    materials: ["Bola de futebol", "1 batedor firme"],
    overview: "Oferecer ao goleiro a experiência perceptiva de antecipações cegas versus leituras reais, comparando acertos de drible sob travas de cal.",
    steps: [
      "O goleiro brada em alta voz o lado que vai saltar: 'VOU À ESQUERDA!' e mergulha cego nas fintas do cobrador.",
      "Na sequência ele atua de modo livre reagindo puramente ao calcanhar do oponente.",
      "Compare as taxas de acerto e de trauma físico muscular dos saltos guiados."
    ],
    tip: "Excelente atividade mental de relaxamento e conversa técnica ao final das sessões intensas."
  },
  {
    title: "Queda de Escada com Desvio Final",
    icon: "🪜",
    difficulty: "Intermediário",
    duration: "15 min",
    focus: "Coordenação dinâmica de pés e saltos de traves",
    materials: ["Escada de agilidade de solo", "bolas de futebol"],
    overview: "Sincronizar a alta frequência compassada de pés de escada com a decolagem veloz de mergulhos reflexivos na beira de postes.",
    steps: [
      "O arqueiro faz passos cruzados rápidos de alta rotação na grade de solo.",
      "Ao encerrar o último quadrado da escada ele salta de imediato em mergulho rasante.",
      "O assistente capricha no chute firme rente ao poste inferior testando a elasticidade do arqueiro."
    ],
    tip: "Mantenha calcanhares suspensos de solo nas passadas laterais para propulsões saudáveis."
  }
];

const saidasDoGolManualDynamics: Omit<Dynamic, 'id' | 'area'>[] = [
  {
    title: "Saída Básica ao Cone — Aprendendo a Sair",
    icon: "📐", difficulty: "Iniciante", duration: "12 min",
    focus: "Qualidade do deslocamento de saída em linha reta",
    materials: ["1 cone", "bola"],
    overview: "Ensinar ao goleiro o movimento correto de saída do gol: sair em linha reta, com o corpo baixo e controlado, até um ponto determinado. Esse é o exercício fundamental para todos os outros de saída — se o goleiro não sabe sair em linha reta, as situações de jogo se tornam muito mais difíceis.",
    steps: [
      "Posicione um cone a 9 metros da linha do gol, no centro.",
      "O goleiro parte da linha do gol, no centro, em posição de prontidão: joelhos dobrados, peso levemente à frente, braços abertos.",
      "Ao sinal do treinador, o goleiro caminha ou trota em direção ao cone — não corre, pois o foco é no controle do corpo.",
      "Durante o deslocamento, o goleiro deve manter o corpo sempre de frente para o campo, sem girar os ombros nem cruzar os pés.",
      "Ao chegar ao cone, o goleiro para, abaixa ligeiramente os joelhos e assume posição de prontidão novamente.",
      "O treinador avalia: o goleiro está em linha reta? Os pés estão corretos? O corpo está baixo? Corrija antes de continuar.",
      "Faça 6 saídas, pausando 30 segundos entre cada uma para corrigir. Repita 3 séries."
    ],
    attention: "Goleiros iniciantes tendem a cruzar os pés ao se deslocar, o que limita a capacidade de frear e mudar de direção. Corrija isso antes de aumentar a velocidade.",
    coachTip: "A postura correta ao parar no cone é: pés à largura dos ombros, joelhos dobrados, peso do corpo levemente para frente (não para trás). Isso permite reagir rapidamente em qualquer direção.",
    variation: "Aumente para 2 cones: um a 6 metros e outro a 12 metros. O treinador indica qual cone o goleiro deve atingir com o braço levantado."
  },
  {
    title: "Saída nos Pés — Receber a Bola Rolada",
    icon: "⚽", difficulty: "Iniciante", duration: "10 min",
    focus: "Interceptação segura de bola no solo",
    materials: ["Bola"],
    overview: "Treinar a saída do goleiro para interceptar uma bola rolada em direção aos seus pés, que simula um passe errado do adversário ou uma bola que passa pela defesa. Essa é uma das saídas mais comuns no jogo e precisa ser dominada com segurança total.",
    steps: [
      "O goleiro posiciona-se no centro do gol em posição de prontidão.",
      "O treinador fica a 15 metros com a bola e rola ela suavemente em direção ao gol, pelo chão.",
      "O goleiro sai do gol em direção à bola assim que ela começar a se mover.",
      "Ao chegar perto da bola, o goleiro abaixa o corpo dobrando os joelhos — não se abaixa curvando a coluna. O corpo fica de frente para a bola.",
      "O goleiro recolhe a bola com as duas mãos, abraçando-a contra o peito ou pegando pelo lado.",
      "Após pegar a bola, o goleiro levanta imediatamente e distribui para os lados (simula a reposição de jogo).",
      "Faça 8 repetições. Pausa de 30 segundos. Repita 3 séries. Varie a velocidade do rolamento."
    ],
    attention: "O goleiro não pode se abaixar curvando apenas as costas com as pernas retas — esse movimento lento e desequilibrado é perigoso. Os joelhos dobram primeiro, o tronco desce depois.",
    coachTip: "Ensine o goleiro a posicionar o corpo levemente de lado ao pegar a bola no chão — se a bola escorregar das mãos, o corpo serve de barreira. Isso é chamado de 'posição de barreira'.",
    variation: "O treinador rola a bola em diferentes velocidades: lenta, média e rápida. A bola rápida obriga o goleiro a sair mais rápido e a pegar com segurança em movimento."
  },
  {
    title: "Saída 1x1 — Goleiro Fecha o Ângulo",
    icon: "🥅", difficulty: "Intermediário", duration: "15 min",
    focus: "Fechamento de ângulo e ponto de parada em enfrentamento",
    materials: ["Bola", "1 batedor ou atacante"],
    overview: "Treinar a situação mais temida pelos goleiros: o confronto direto com um atacante em velocidade. O objetivo da saída no 1x1 não é necessariamente pegar a bola, mas fechar o ângulo ao máximo para que o atacante tenha o menor espaço possível para finalizar.",
    steps: [
      "O atacante parte de 25 metros com a bola nos pés, em velocidade moderada, em direção ao gol.",
      "O goleiro sai do gol assim que o atacante cruzar a linha de 20 metros — não espera o atacante chegar perto.",
      "O goleiro se desloca em direção ao atacante, mantendo o corpo baixo, braços abertos e olhos na bola — não no rosto do atacante.",
      "O goleiro para a saída quando estiver a 4 ou 5 metros do atacante — não deve continuar avançando indefinidamente.",
      "Na posição de parada, o goleiro fica firme, aguardando a decisão do atacante: se o atacante chutar, reage; se tentar driblar, acompanha.",
      "O atacante pode chutar ou tentar o drible. O goleiro reage ao que o atacante fizer.",
      "Faça 10 repetições por série. Pausa de 1 minuto. Repita 3 séries. Varie a velocidade do atacante."
    ],
    attention: "O erro mais comum é o goleiro continuar avançando mesmo depois que o atacante chutou. Ao sair, o goleiro deve frear e esperar — não ficar se jogando para frente sem controle.",
    coachTip: "Explique ao goleiro o conceito de 'ponto de parada': existe um ponto ideal para parar a saída. Muito longe = o atacante dribla por cima; muito perto = o ângulo continua aberto. 4 a 5 metros é a referência.",
    variation: "O atacante parte de diferentes ângulos (centro, diagonal esquerda, diagonal direita). O goleiro precisa ajustar a trajetória de saída conforme o ângulo do atacante."
  },
  {
    title: "Saída Aérea no Cruzamento — Pegar com as Duas Mãos",
    icon: "👐", difficulty: "Intermediário", duration: "15 min",
    focus: "Timing de interceptação aérea alta",
    materials: ["Bola", "1 cruzador na lateral"],
    overview: "Treinar a saída do goleiro para interceptar cruzamentos antes que cheguem aos atacantes. A saída aérea é um dos movimentos mais impactantes do goleiro — quando bem executada, elimina o perigo antes mesmo de acontecer.",
    steps: [
      "O cruzador posiciona-se na lateral, na altura da grande área, com a bola.",
      "O goleiro começa no centro do gol, um passo à frente da linha.",
      "O cruzador anuncia 'VOU CRUZAR' e faz um cruzamento alto em direção ao primeiro terço da área.",
      "O goleiro decide se sai ou fica: se a bola vier com trajetória que ele pode alcançar antes de cair na área, SAI; se vier muito fechada ou muito longa, FICA.",
      "Ao sair, o goleiro se desloca com passos rápidos em direção à bola e salta com o joelho levantado (joelho de ataque) para proteger o corpo.",
      "O goleiro agarra a bola com as duas mãos acima da cabeça, no ponto mais alto que conseguir.",
      "Após a pega, o goleiro desce com a bola protegida contra o peito.",
      "Faça 10 cruzamentos. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O goleiro não pode sair andando em direção à bola — precisa de passos decididos e rápidos. Qualquer hesitação no meio do caminho é perigosa: ou sai com tudo, ou fica.",
    coachTip: "O joelho levantado não é apenas para proteção — ele também impulsiona o salto e eleva o centro de gravidade, permitindo que o goleiro alcance bolas mais altas. Treine o hábito de subir sempre com o joelho.",
    variation: "O cruzador não anuncia mais. O goleiro decide sozinho se sai ou fica com base apenas na trajetória da bola."
  },
  {
    title: "Saída e Soco — Quando Não Dá para Pegar",
    icon: "🥊", difficulty: "Intermediário", duration: "15 min",
    focus: "Aproveitamento de soco para afastar perigo aéreo",
    materials: ["Bola", "1 cruzador"],
    overview: "Treinar a saída para socar a bola quando a trajetória não permite a pega segura. Saber quando socar ao invés de tentar pegar é uma habilidade tática importante — uma tentativa de pega frustrada em cruzamento disputado pode resultar em gol.",
    steps: [
      "O cruzador envia cruzamentos variados: alguns com trajetória favorável (goleiro pega), outros com trajetória ruim (goleiro soca).",
      "Para as bolas de trajetória ruim (muito alta, muito rápida, muito lateral), o goleiro sai e soca.",
      "O soco correto: o goleiro salta, abre a mão em forma de punho fechado e usa os nós dos dedos para bater na bola com força.",
      "O soco deve ser direcionado para fora da área, de preferência para os lados (nunca para o centro).",
      "Para as bolas que permitem pega, o goleiro pega normalmente com as duas mãos.",
      "O treinador, após cada bola, diz se a decisão foi correta: 'Devia pegar' ou 'Devia socar'.",
      "Faça 12 cruzamentos misturados. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O soco nunca deve ser feito para o centro da área — um soco fraco ou mal direcionado para o meio é uma das situações mais perigosas no futebol. Sempre para as laterais.",
    coachTip: "Ensine o critério da decisão: 'Se eu tenho dúvida se consigo pegar, soco'. A dúvida já é motivo para socar — porque no meio do caminho, a tentativa de mudar de decisão resulta em erro.",
    variation: "Adicione um atacante disputando a bola. Agora o goleiro precisa decidir pegar ou socar com pressão física — muito mais parecido com o jogo real."
  },
  {
    title: "Saída pelo Corredor Central — Sprint Controlado",
    icon: "🏃", difficulty: "Iniciante", duration: "12 min",
    focus: "Deslocamento frontal reto e alinhado",
    materials: ["2 cones formando corredor", "bola"],
    overview: "Ensinar o goleiro a sair pelo corredor central do gol de forma alinhada e controlada, sem se afastar lateralmente desnecessariamente. Saídas que desviam do eixo central abrem ângulos. O corredor central é a linha mais eficiente de saída para a maioria das situações frontais.",
    steps: [
      "Posicione dois cones a 1 metro de cada lado do centro, formando um corredor de 2 metros de largura, da linha do gol até 12 metros à frente.",
      "O goleiro deve fazer todas as saídas passando dentro desse corredor — sem sair pela lateral.",
      "O treinador rola ou chuta a bola em diferentes trajetórias frontais. O goleiro sai para interceptar, sempre dentro do corredor.",
      "Se o goleiro sair do corredor, a repetição é invalidada e refeita.",
      "Faça 10 saídas. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "Muitos goleiros têm o hábito de sair em diagonal mesmo para bolas frontais — isso abre um dos cantos. O corredor corrige esse vício visualmente.",
    coachTip: "Após dominar o corredor, retire os cones e veja se o goleiro mantém a saída alinhada sem a referência visual. Se mantiver, internalizou o movimento correto.",
    variation: "Reduza o corredor para 1 metro (50 cm de cada lado do centro). Mais precisão exigida na saída."
  },
  {
    title: "Saída com Comunicação — Goleiro Grita 'MINHA!'",
    icon: "📢", difficulty: "Intermediário", duration: "15 min",
    focus: "Liderança de área e aviso verbal claro",
    materials: ["Bola", "2 zagueiros", "1 cruzador"],
    overview: "Treinar o goleiro a comunicar verbalmente sua intenção de sair ANTES de sair, para que os jogadores de campo não interfiram. A comunicação é parte da saída — um goleiro que sai sem avisar colide com o zagueiro e ambos erram.",
    steps: [
      "Monte uma situação de cruzamento real: cruzador na lateral, dois zagueiros na área, goleiro no gol.",
      "O cruzador envia um cruzamento.",
      "Se o goleiro decidir sair, deve gritar 'MINHA!' com voz firme e alta ANTES de iniciar o deslocamento.",
      "Os zagueiros, ao ouvir 'MINHA', param o movimento e deixam espaço para o goleiro.",
      "Se o goleiro não gritar, os zagueiros disputam a bola normalmente — o goleiro aprende pela consequência.",
      "Se o goleiro decidir ficar, não grita nada — os zagueiros jogam normalmente.",
      "Faça 12 cruzamentos. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O grito deve ser ANTES de sair, não durante. Um grito tardio não dá tempo para os zagueiros recuarem e pode causar colisão.",
    coachTip: "Treine o volume do grito — em dias de jogo com barulho de torcida, o goleiro precisa gritar com força real. Goleiros tímidos costumam falar baixo em treino e isso vira problema em jogo.",
    variation: "Adicione ruído de fundo (música alta na caixa de som) para simular o barulho do estádio e exigir que o goleiro grite ainda mais alto."
  },
  {
    title: "Saída Atrasada — O Que Fazer Quando Hesitou",
    icon: "🔄", difficulty: "Intermediário", duration: "15 min",
    focus: "Recuo acelerado e recuperação de posicionamento",
    materials: ["Bola", "1 cruzador"],
    overview: "Treinar o goleiro a lidar com a situação em que hesitou na saída e a bola já está na área. Quando o goleiro sai tarde demais, a melhor decisão geralmente muda — em vez de ir buscar a bola, precisa recuar rapidamente para defender o gol.",
    steps: [
      "O cruzador envia uma bola cruzada. O goleiro começa a sair mas o treinador grita 'VOLTA!' no meio do deslocamento.",
      "Ao ouvir 'VOLTA', o goleiro deve frear imediatamente, girar e retornar ao gol o mais rápido possível.",
      "Logo após o goleiro retornar, o assistente finaliza a bola ao gol — o goleiro deve ainda tentar a defesa.",
      "A transição de 'sair' para 'voltar e defender' é o elemento central do exercício.",
      "Faça 8 repetições. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O recuo deve ser feito de frente para o campo (correndo de costas) — nunca dar as costas para a área ao retornar. O goleiro precisa manter os olhos na bola durante todo o recuo.",
    coachTip: "Ensine o goleiro que recuar rápido de frente é mais difícil do que parece — treine o passo de recuo (passos curtos e rápidos para trás, de frente para o campo) separadamente.",
    variation: "O treinador decide aleatoriamente quando gritar 'VOLTA' — às vezes logo no início da saída, às vezes mais tarde. O goleiro nunca sabe quando virá o comando."
  },
  {
    title: "Saída em Diagonal — Cruzamento do Lado Ruim",
    icon: "📐", difficulty: "Avançado", duration: "12 min",
    focus: "Saídas de linha de fundo com curva de ângulo",
    materials: ["Bola", "1 cruzador em ângulo fechado"],
    overview: "Treinar a saída em diagonal para cruzamentos que vêm de ângulo fechado, situação em que a saída não é frontal mas sim lateral. Saídas em diagonal exigem que o goleiro saia mais rapidamente pois a bola tem trajetória mais curta e menos previsível.",
    steps: [
      "O cruzador posiciona-se na linha de fundo, em ângulo fechado (praticamente na linha do gol, lateral).",
      "O goleiro começa no centro do gol.",
      "O cruzador cruza a bola em diagonal para a área. A trajetória vem de um ângulo quase perpendicular ao gol.",
      "O goleiro deve ajustar a trajetória de saída para interceptar a bola — a saída não é frontal, é em diagonal.",
      "O goleiro sai rapidamente, pega ou soca a bola e retorna à posição.",
      "Faça 8 cruzamentos de cada lado. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Cruzamentos de ângulo fechado têm trajetória muito curta dentro da área — o goleiro precisa sair mais cedo e mais rápido do que em cruzamentos abertos.",
    coachTip: "A posição inicial muda conforme o lado do cruzamento. Para cruzamentos do lado direito, o goleiro pode se posicionar levemente mais próximo do poste direito — encurtando a distância de saída.",
    variation: "O cruzador varia: ora cruza de ângulo fechado, ora abre e cruza de posição normal. O goleiro ajusta a posição inicial conforme a posição do cruzador."
  },
  {
    title: "Saída nos Pés com Disputa — 1x1 Rasteiro",
    icon: "🎯", difficulty: "Avançado", duration: "15 min",
    focus: "Mergulho de abafamento e barreira corporal lateral",
    materials: ["Bola", "1 atacante"],
    overview: "Treinar a saída rasteira nos pés do atacante quando a bola é disputada, situação em que o goleiro precisa se jogar aos pés sem medo de contato físico. Diferente da saída nos pés de bola solta, aqui o atacante está ativo e corajoso.",
    steps: [
      "O atacante conduz a bola a partir de 20 metros, em velocidade crescente.",
      "O goleiro sai do gol quando o atacante cruzar os 15 metros.",
      "Ao se aproximar do atacante, o goleiro se joga aos pés — deita de lado, com o corpo formando uma barreira, e tenta alcançar a bola com as mãos.",
      "O goleiro deve se jogar de lado (não de frente) para proteger a cabeça e ampliar a área de cobertura.",
      "Ao pegar ou bloquear a bola, o goleiro a protege com os dois braços contra o corpo.",
      "Faça 8 saídas. Pausa de 1 minuto e 30 segundos. Repita 3 séries."
    ],
    attention: "O goleiro NUNCA deve se jogar de frente (cabeça para a bola) em saída 1x1 — o risco de contato na cabeça é alto. O movimento correto é de lado, com o ombro indo primeiro.",
    coachTip: "Treine o movimento de queda lateral separadamente antes de colocar o atacante. O goleiro deita de lado no chão, se levanta e repete — assim automatiza a posição sem o estresse do confronto.",
    variation: "O atacante pode tocar a bola por cima do goleiro quando este se jogar. Isso ensina o goleiro a calcular o timing — jogar cedo demais dá espaço para o toque por cima."
  },
  {
    title: "Saída com Orientação de Posição — Pé de Apoio no Ângulo",
    icon: "📐", difficulty: "Intermediário", duration: "15 min",
    focus: "Senso posicional e micro-ajustes corporais de partida",
    materials: ["Bola", "cones nos quatro cantos da grande área"],
    overview: "Ensinar ao goleiro como ajustar a posição inicial conforme a posição da bola no campo, de forma que cada saída seja feita da melhor posição de partida possível, reduzindo distâncias.",
    steps: [
      "Posicione cones nos 4 cantos da grande área. Cada cone tem um número.",
      "O treinador grita um número e o goleiro se desloca para a posição correta de partida em relação àquele cone.",
      "Por exemplo: cone 1 (canto esquerdo próximo) = goleiro vai levemente para o lado esquerdo; cone 4 (canto direito longe) = goleiro vai para o centro levemente à direita.",
      "Após o reposicionamento, o treinador chuta ou cruza a bola do cone indicado.",
      "O goleiro realiza a saída a partir da nova posição.",
      "Faça 12 posicionamentos + saídas. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O reposicionamento deve ser discreto e rápido — não pode ser tão exagerado que deixe um lado do gol completamente aberto. O objetivo é otimizar a saída, não descobrir o gol.",
    coachTip: "Use fita adesiva no chão para marcar a posição ideal do goleiro para cada cone. Com o tempo, o goleiro internaliza as posições e não precisa mais das marcações.",
    variation: "O treinador grita o número mas finaliza de outro ponto. O goleiro que se reposicionou demais leva gol pelo outro lado — aprende a não exagerar no ajuste."
  },
  {
    title: "Saída ao Escanteio Rasteiro",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Mergulho de solo e antecipação sob curva rasteira",
    materials: ["Bola"],
    overview: "Treinar especificamente a saída para escanteios cobrados rasteiros, que cruzam a área pelo chão. Esses cruzamentos são perigosíssimos pois passam por baixo dos jogadores e chegam rápido.",
    steps: [
      "O cobrador posiciona-se no escanteio e cruza a bola rasteira, pelo chão, para a área.",
      "O goleiro começa no centro do gol, levemente adiantado.",
      "Ao ver a bola sair do pé do cobrador pelo chão, o goleiro sai imediatamente em direção à linha do escanteio rasteiro.",
      "O goleiro se abaixa completamente — joelhos no chão ou quase — para pegar a bola rasteira de forma segura, abraçando-a contra o peito.",
      "Se não conseguir pegar, empurra a bola para fora da área com as mãos abertas.",
      "Faça 10 cobranças. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "Bolas rasteiras em cruzamento têm trajetória muito difícil de prever — um jogador no caminho pode desviar. O goleiro deve estar preparado para que a bola mude de direção.",
    coachTip: "Posicione o goleiro levemente à frente da linha e do lado do escanteio que está sendo cobrado — isso encurta o caminho até a bola rasteira.",
    variation: "Coloque um jogador na linha da bola para criar desvio involuntário. O goleiro pratica a saída para bola que pode ou não ser desviada."
  },
  {
    title: "Saída com Recuo Rápido — Lob sobre o Goleiro",
    icon: "🔄", difficulty: "Avançado", duration: "15 min",
    focus: "Corrida em direção à linha contra cavadas",
    materials: ["Bola", "1 finalizador"],
    overview: "Treinar o recuo rápido do goleiro quando o atacante tenta o lob (bola por cima). Quando o goleiro sai do gol e o atacante toca a bola por cima, o goleiro precisa recuar o mais rápido possível e tentar salvar.",
    steps: [
      "O atacante posiciona-se a 25 metros com a bola. O goleiro sai do gol até 8 metros.",
      "O atacante então toca a bola levemente por cima do goleiro, com trajetória de lob.",
      "O goleiro deve frear, girar rapidamente e correr em direção ao gol para tentar salvar.",
      "O objetivo não é sempre salvar — mas sim fazer o movimento correto: frear, girar, correr.",
      "Se o goleiro conseguir bater a bola pela linha de fundo, é considerado sucesso mesmo sem pegar.",
      "Faça 8 repetições. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O recuo deve ser de frente — o goleiro não vira de costas e corre. Deve correr de lado com passadas largas para manter a visão da bola.",
    coachTip: "A última defesa possível no lob geralmente é bater a bola com a ponta dos dedos pela linha de fundo — melhor do que entrar no gol. Treine esse gesto específico com o goleiro.",
    variation: "O atacante pode chutar direto ou fazer o lob — o goleiro não sabe qual será. Isso torna a saída mais difícil, pois sair demais = lob fácil; não sair = chute livre."
  },
  {
    title: "Saída Lateral — Cruzamento do Segundo Poste",
    icon: "🏃", difficulty: "Intermediário", duration: "14 min",
    focus: "Mapeamento aéreo superior cruzado",
    materials: ["Bola", "cruzador no lado direito"],
    overview: "Treinar a saída do goleiro para o segundo poste em cruzamentos longos. Cruzamentos para o segundo poste exigem mais deslocamento lateral.",
    steps: [
      "O cruzador posiciona-se no lado direito, na linha lateral da grande área.",
      "O goleiro começa ligeiramente à direita do centro do gol.",
      "O cruzador envia um cruzamento longo para o segundo poste (esquerdo).",
      "O goleiro se desloca rapidamente pela linha do gol, com passos laterais rápidos, até o segundo poste.",
      "Ao chegar na posição, salta para interceptar a bola — pega ou soca.",
      "O foco desta fase é o deslocamento lateral pela linha do gol, não a saída frontal.",
      "Faça 8 cruzamentos para o segundo poste de cada lado. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O goleiro não deve correr para o segundo poste cruzando os pés — deve usar passos laterais rápidos (shuffle) para manter o controle e poder parar rapidamente.",
    coachTip: "O erro mais comum é o goleiro chegar ao segundo poste tarde demais. Isso acontece porque ele espera demais para iniciar o deslocamento. Ensine a sair logo que a bola cruza a linha da grande área.",
    variation: "O cruzador pode alternar: ora primeiro poste, ora segundo poste. O goleiro administra conforme a trajetória da bola."
  },
  {
    title: "Saída de Gol — Treino de Decisão com Placa",
    icon: "🧠", difficulty: "Iniciante", duration: "15 min",
    focus: "Processamento visual tático binário Sair/Ficar",
    materials: ["2 placas (ou cartões) coloridas — verde e vermelha"],
    overview: "Desenvolver a habilidade de decisão rápida: SAIR ou FICAR. O goleiro que fica em dúvida é o pior cenário no jogo real. Esse exercício treina a decisão de forma rápida e segura.",
    steps: [
      "O treinador posiciona-se a 12 metros do gol com uma bola. Ao lado, tem uma placa verde (SAIR) e uma placa vermelha (FICAR).",
      "O treinador vai mostrar a bola de diferentes formas: bola parada (estuda se sai), bola em movimento em direção ao gol, bola cruzada, etc.",
      "Após cada situação, o treinador levanta a placa correspondente ao que o goleiro DEVERIA ter feito.",
      "O goleiro levanta o polegar para 'concordo' ou aponta para o lado para 'discordo'.",
      "O treinador explica o motivo de cada decisão: 'Aqui você devia ter saído porque a bola estava na área sem jogadores'.",
      "Faça 15 situações. Pausa de 2 minutos. Repita 3 séries."
    ],
    attention: "Esse exercício é de ensino, não de performance. Não coloque excesso de cobrança se ele errar — cada repetição é oportunidade de aprendizado.",
    coachTip: "Crie uma regra simples junto com o goleiro: 'Se eu posso pegar a bola ANTES de qualquer atacante, SAIO. Se não tenho certeza, FICO.' Simplificar acelera decisões.",
    variation: "Faça o exercício em situações de jogo real: pause o jogo reduzido com um apito e pergunte ao goleiro repentinamente: 'O que você faria agora, sair ou ficar?'"
  },
  {
    title: "Saída com Bola Devolvida pelo Zagueiro",
    icon: "⚽", difficulty: "Iniciante", duration: "12 min",
    focus: "Domínio de pés sob velocidade e reposição curta",
    materials: ["Bola", "1 zagueiro"],
    overview: "Treinar a saída do goleiro para receber um recuo do zagueiro e distribuir rapidamente. O goleiro moderno precisa agir como um líbero recuado confiável de passes curtos.",
    steps: [
      "O zagueiro posiciona-se a 15 metros do gol com a bola.",
      "O goleiro sai do gol em direção ao zagueiro ao ver que ele vai recuar.",
      "O zagueiro devolve a bola pelo chão com força média. O goleiro a domina com os pés (regra de recuo).",
      "Após dominar, o goleiro distribui imediatamente: ora pela direita, ora pela esquerda, ora chutando comprido.",
      "O goleiro não pode ficar segurando a bola — distribui em menos de 3 segundos.",
      "Faça 10 recuos. Pausa de 30 segundos. Repita 3 séries."
    ],
    attention: "O goleiro não pode usar as mãos para pegar o recuo com os pés — isso é falta. Caso esteja com dificuldade no domínio, treine o passe de volta separadamente.",
    coachTip: "O goleiro deve sair para o recuo com decisão e velocidade — quanto mais longe do gol ele dominar a bola, mais tempo tem para pensar na distribuição e mais seguro fica.",
    variation: "O zagueiro varia a força do recuo: às vezes forte (obriga o goleiro a parar a bola rapidamente), às vezes fraco (o goleiro precisa correr mais para alcançar)."
  },
  {
    title: "Saída Dupla — Dois Cruzamentos Seguidos",
    icon: "👐", difficulty: "Avançado", duration: "15 min",
    focus: "Recuperação física compassada de postes",
    materials: ["2 bolas", "2 cruzadores, um de cada lado"],
    overview: "Treinar a saída seguida de reposicionamento rápido e nova saída em sequência. No jogo, situações de escanteio com rebote exigem duas saídas seguidas.",
    steps: [
      "Dois cruzadores posicionam-se, um em cada lateral, cada um com uma bola.",
      "O cruzador da direita cruza a primeira bola. O goleiro realiza a saída — pega ou soca.",
      "Imediatamente (2 a 3 segundos depois), o cruzador da esquerda cruza a segunda bola.",
      "O goleiro ainda está se recuperando da primeira saída e precisa reposicionar e sair de novo.",
      "O foco está na velocidade de reposicionamento entre as duas saídas.",
      "Faça 6 pares de cruzamentos. Pausa de 1 minuto e 30 segundos. Repita 4 séries."
    ],
    attention: "A segunda saída é sempre mais difícil — o goleiro está fora de posição após a primeira. O exercício testa exatamente a superação desse cansaço.",
    coachTip: "Observe se o goleiro 'viaja' após a primeira saída, ou seja, se dispersa. Ensine-o a alinhar-se imediatamente de volta ao centro após fazer a defesa.",
    variation: "Os dois cruzadores enviam bolas simultaneamente. O goleiro escolhe qual delas deve interceptar taticamente."
  },
  {
    title: "Saída com Obstáculo — Jogador no Caminho",
    icon: "🏃", difficulty: "Intermediário", duration: "15 min",
    focus: "Mapeamento espacial tridimensional de pequena área",
    materials: ["Bola", "1 cruzador", "1 jogador obstáculo"],
    overview: "Treinar a saída com a presença de um jogador no caminho do goleiro. No jogo real, a área sempre está cheia de jogadores e o goleiro raramente tem caminho livre.",
    steps: [
      "O cruzador envia um cruzamento. Um jogador posiciona-se no caminho entre o goleiro e o espaço de salto.",
      "O goleiro deve decidir: contornar o jogador, saltar à frente dele, ou recuar e tampar a meta.",
      "Se sair, deve comunicar fortemente com 'MINHA!' para desencorajar o choque.",
      "O jogador no caminho a princípio serve de obstáculo estático. Posteriormente pode disputar a bola.",
      "Faça 10 cruzamentos. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O goleiro não deve atropelar o jogador no caminho de forma deliberada. Deve comunicar cedo e contornar ativamente.",
    coachTip: "O grito 'MINHA!' deve ser dado antes do salto para dar tempo ao jogador estático de encolher os ombros.",
    variation: "O jogador obstáculo passa a disputar ativamente a bola de forma moderada, tentando o cabeceamento."
  },
  {
    title: "Saída Baixa — Interceptar Passe Cortado",
    icon: "🥅", difficulty: "Intermediário", duration: "12 min",
    focus: "Abafamento terrestre de passes diagonais",
    materials: ["2 bolas", "2 jogadores de campo"],
    overview: "Treinar a saída do goleiro para interceptar passes cortados pela defesa que estão indo em direção ao gol, mas sem força suficiente.",
    steps: [
      "Dois jogadores trocam passes a 20 metros. Um deles chuta murcho em desvio simulado à trave.",
      "O goleiro deve ler a rota e arrancar velozmente em abafamento para coletar a posse.",
      "O objetivo é interceptar antes que o atacante chegue para concluir o rebote.",
      "A fração de segundo de arranque determina a eficácia da saída.",
      "Faça 10 situações. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "O goleiro precisa decidir no milissegundo em que a bola sofre o desvio, não hesitando na linha de fundo.",
    coachTip: "Se a bola ultrapassa os zagueiros e viaja murcha em direção à baliza pequena, a responsabilidade de recolher é inteiramente do goleiro.",
    variation: "Adicione um atacante avançando de forma real para disputar a sobra contra o goleiro."
  },
  {
    title: "Saída de Gol com Linha Alta — Posição Avançada",
    icon: "🏃", difficulty: "Avançado", duration: "15 min",
    focus: "Sprint defensivo além da área grande",
    materials: ["Cones demarcadores", "bola"],
    overview: "Treinar o goleiro a jogar com linha de defesa alta, posicionando-se de forma adiantada e agindo como líbero para interceptar lançamentos em profundidade nas costas da zaga.",
    steps: [
      "Marque com cones uma linha a 18 metros do gol (linha de zagueiros) e outra a 35 metros (meio-campo).",
      "O goleiro fica estacionado perto da marca de 18 metros de forma adiantada.",
      "O assistente faz lançamentos longos cobrindo as costas da zaga imaginária.",
      "O goleiro arranca em velocidade para despachar de primeira o passe longo no solo.",
      "Faça 10 intervenções ágeis. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Se o goleiro hesitar após sair da área, o oponente o encobrirá facilmente. O compromisso de sprint deve ser total.",
    coachTip: "Sua meta corporal é despachar a bola para as laterais se houver marcação iminente do atacante.",
    variation: "O batedor varia o lançamento: ora manda no gramado (líbero de pé), ora finaliza direto ao gol (recuo rápido)."
  },
  {
    title: "Saída de Bola Aérea com Salto — Técnica do Joelho",
    icon: "👐", difficulty: "Intermediário", duration: "15 min",
    focus: "Proteção física e decolagem de salto aéreo de balões",
    materials: ["Bolas de futebol"],
    overview: "Aperfeiçoar especificamente a técnica do joelho de ataque elevado no salto alto durante a saída de gol aérea, fornecendo proteção e impulsão excelentes.",
    steps: [
      "O treinador faz cruzamentos em balão fechado na área.",
      "O goleiro ataca a bola saltando de perna de apoio e levantando o joelho à frente.",
      "A instrução visa subir o joelho do mesmo lado em que o goleiro se desloca.",
      "O treinador corrige o joelho de ataque que deve estar perpendicular protetor.",
      "Faça 10 cruzamentos por série, repetindo por 3 séries completas."
    ],
    attention: "O joelho levantado serve para proteção e propulsão mecânica, não devendo ser usado para agredir desnecessariamente os colegas.",
    coachTip: "O ato de elevar o joelho projeta o centro de gravidade corporal para cima, adicionando altura extra à decolagem.",
    variation: "Introduza um atacante de marcação passiva que exerce barreira próxima ao arqueiro."
  },
  {
    title: "Saída para Lançamento em Profundidade",
    icon: "👟", difficulty: "Avançado", duration: "15 min",
    focus: "Leitura rápida de passes diagonais compridos",
    materials: ["Bola de futebol", "1 atacante ativo"],
    overview: "Treinar a leitura espacial de lançamentos em profundidade nas costas de laterais, fazendo o goleiro escolher entre prender no gol para 1x1 ou abafar o passe.",
    steps: [
      "O assistente realiza o lançamento de 40 metros para o atacante infiltrar.",
      "O goleiro lê na partida se consegue encurtar o passe antes do oponente.",
      "O critério base: se a bola toca e corre no relvado úmido, abafa-se em velocidade.",
      "Se o batedor estiver muito perto, retém a posição recuada.",
      "Faça 10 repetições. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Hesitação no meio da corrida é o pior erro tático possível. Decida firmemente.",
    coachTip: "Ensine: se o tempo de viagem da bola é longo e o atacante vem distante, a bola é sempre do goleiro.",
    variation: "Bandeire o atacante com olhos focados no passe, simulando leituras táticas cegas."
  },
  {
    title: "Saída Rápida — Bola Cruzada Rasteira com Atacante",
    icon: "🥅", difficulty: "Avançado", duration: "15 min",
    focus: "Interceptação corporal lateral baixa em cruzamentos",
    materials: ["Bola", "1 cruzador de ponta", "1 atacante na área pequena"],
    overview: "Formular a resposta rápida de solo para cruzamentos rápidos rasteiros batidos das pontas, onde atacantes tentam fazer desvios rápidos de sola.",
    steps: [
      "O ponta desfere o cruzamento de curva rasteira rente ao limite da marca penal.",
      "O goleiro ataca a bola deslizando de lado para cobrir o máximo de folga rasteira.",
      "Colete e acolha a bola contra o peito abafando a trajetória física.",
      "Faça 10 repetições. Pausa de 1 minuto de intervalo. Repita 3 séries."
    ],
    attention: "Não tente segurar com mãos moles se o atacante esticar o pé de sola. Desvios e sobras devem ser rebatidos para longe.",
    coachTip: "Sua meta aqui é abaixar flexivelmente os joelhos antes de projetar as manofas de grip.",
    variation: "O cruzador alterna a rota aérea e terrestre murcha repentinamente."
  },
  {
    title: "Saída Distribuída — Sair e Já Distribuir",
    icon: "⚽", difficulty: "Intermediário", duration: "15 min",
    focus: "Visão periférica de transição sob pegadas aéreas",
    materials: ["Bola", "2 alas posicionados nos lados opostos"],
    overview: "Goleiros modernos não apenas defendem; eles aceleram transições diretas. Este drill foca em repor a bola nos corredores nos primeiros segundos após o abafamento.",
    steps: [
      "O treinador desfere o balão aéreo alto em direção ao batedor.",
      "O goleiro estuda a posição de alas laterais enquanto o couro voa no ar.",
      "Após a pegada limpa, salta de pé e desfere o lançamento rasteiro rente ao solo.",
      "O passe deve ser concluído em menos de 2 segundos de margem técnica.",
      "Realize 10 cruzamentos táticos. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "Mantenha o foco principal no grip de bola aérea; a reposição lateral vem somente em segundo plano lógico.",
    coachTip: "Use o lançamento em gancho por cima de ombro para maior precisão de meia-distância.",
    variation: "Os alas se movem em zigue-zague obrigando o goleiro a ler o dote de vanguarda."
  },
  {
    title: "Saída com Chuva de Bolas — Alta Intensidade",
    icon: "⛈️", difficulty: "Avançado", duration: "18 min",
    focus: "Condicionamento anaeróbio tático sob cruzamentos consecutivos",
    materials: ["6 bolas de jogo", "3 batedores activos"],
    overview: "Exigir do arqueiro a leitura rápida de tomada de decisões sob exaustão muscular severa, simulando abafamentos em blitz contínuas dentro da pequena área.",
    steps: [
      "Posicione 3 cruzadores em posições distintas (trave esquerda, trave direita, marca central).",
      "Eles cruzam consecutivamente com intervalo mínimo de decolagem de 3 segundos.",
      "O goleiro defende a primeira bola, devolve e já salta focado no próximo batedor.",
      "Mantenha este ciclo ativo por 6 defesas seguidas de decolagens.",
      "Efetue 3 séries fechadas de 6 bolas com 2 minutos de recuperação de pernas."
    ],
    attention: "Sua margem de erro aumenta por fadiga cardíaca. Controle a exalação e mantenha postura baixa.",
    coachTip: "Sinalize qual bola o atleta começou a hesitar. Mapeie este teto físico de progressão.",
    variation: "Os chutes finais passam a ser firmes a gol após o quarto balão aéreo de fadiga."
  },
  {
    title: "Saída em Sprint — Largada ao Sinal",
    icon: "🏃", difficulty: "Iniciante", duration: "10 min",
    focus: "Rapidez de transição e arranque rápido de solas",
    materials: ["Cones", "cronômetro de campo"],
    overview: "Formular a potência explosiva e o primeiro passo do goleiro em arrancadas curtas em direção ao limite de baliza.",
    steps: [
      "Fixe o cone alvo na divisa central de 10 metros de solo.",
      "Ao sinal mecânico do apito, o goleiro desfere arranque em velocidade total.",
      "Toque no cone e retorne trotando em ativação reativa confortável.",
      "Cronometre a batida técnica de tempo de arranque.",
      "Faça 6 arrancadas por série, repetindo por 3 séries completas."
    ],
    attention: "Não queime a largada de forma antecipada. Espere o som real do apito de campo.",
    coachTip: "Goleiros excelentes cruzam esta raia de solo em menos de 1,9 segundos de relógio.",
    variation: "Mude as distâncias do cone para 6m e 12m alternadamente para simulação."
  },
  {
    title: "Saída com Gol Vazio — Atacante em Velocidade",
    icon: "🥅", difficulty: "Avançado", duration: "15 min",
    focus: "Corrida em diagonal para preencher barra vazia",
    materials: ["Bola de futebol", "1 atacante firme"],
    overview: "Intervir em lances onde as defesas perdem a posse de bola no centro, obrigando o goleiro a sair da área para despachar a jogada em lances críticos.",
    steps: [
      "Posicione a bola solta a 25 metros da linha das traves no solo.",
      "Ao sinal tático do apito, o goleiro e o atacante correm ao mesmo tempo pela área.",
      "O goleiro desliza de peito no relvado ou chuta de primeira para afastar a rota tática adversária.",
      "Faça 8 rodadas intensas de decolagem. Pausa de 1m 30s. Repita 3 séries."
    ],
    attention: "Evite carrinhos de frente que causam colisões perigosas ou cartões vermelhos imprevistos.",
    coachTip: "A abordagem lateral de sola de chute protege as costelas e impede quebras mecânicas.",
    variation: "Ofereça vantagem de 1 segundo de largada ao rival de campo para simular pressão."
  },
  {
    title: "Saída em Zigue-Zague — Deslocamento com Obstáculos",
    icon: "🏃", difficulty: "Intermediário", duration: "12 min",
    focus: "Passo coordenado lateral em espaço curto",
    materials: ["5 cones delineativos de cor verde", "bolas de chute"],
    overview: "Treinar a agilidade dos pés e o balanço do tronco despersonalizando cones no relvado antes do bloqueio técnico final.",
    steps: [
      "Disperse os cones no solo em trajetórias lineares espaçadas a 1,5 metros.",
      "O goleiro serpenteia de passos laterais em alta intensidade de rotação.",
      "Rente ao último cone, o treinador levanta o cruzamento alto de surpresa.",
      "O goleiro executa o salto técnico interceptando o couro no ar.",
      "Efetue 8 repetições por série. Pausa de 1 minuto de descanso. Repita 3 séries."
    ],
    attention: "Não olhe para as marcas de sola de cones no relvado do campo. Busque focalizar à frente.",
    coachTip: "A agilidade periférica permite mapear obstáculos sem perder a rota tática principal de bola.",
    variation: "O treinador rola por solo ou lança no ar de modo oculto à decisão final."
  },
  {
    title: "Saída com Cobertura — Dois Atacantes",
    icon: "📐", difficulty: "Avançado", duration: "18 min",
    focus: "Angulação tática e retaguarda simulada em 2x1",
    materials: ["Bola", "2 batedores em superioridade ofensiva"],
    overview: "Aclimatar o raciocínio tático reativo do goleiro em enfrentamentos simulados de 2 atacantes contra 1 defensor de meta, forçando cobertura parcial.",
    steps: [
      "Os atacantes correm lado a lado conduzindo a posse com passes alternados de meta.",
      "O goleiro sai cobrindo o corredor central sem mergulhar excessivamente no batedor principal.",
      "Conserve equilíbrio parcial cobrindo a rota final de passe de trave.",
      "Se o batedor deferir chute direto, reage de reflexo lateral de sola.",
      "Dez lances simulados compõem a série de decolagens táticas."
    ],
    attention: "No cenário de 2x1, fechar completamente as opções e travas é impossível. Cubra o maior ângulo iminente.",
    coachTip: "Tente encurtar o tempo de infiltração esticando as linhas com fintas físicas.",
    variation: "Evolua para 3 atacantes contra o goleiro isolado de pequena área."
  },
  {
    title: "Saída de Escanteio — Posicionamento e Comunicação",
    icon: "🥅", difficulty: "Avançado", duration: "15 min",
    focus: "Gestão tática e posicionamento dinâmico em escanteios",
    materials: ["Bola", "4 zagueiros ativos", "1 cobrador tático de escanteio"],
    overview: "Fornecer aos goleiros as condições reais de cobrança tática de escanteio onde o arqueiro gerencia a cobertura de postes, travas e avisos de marcas.",
    steps: [
      "Configure a cobrança de escanteio formal com quatro defensores fechando posições.",
      "O goleiro se alinha a 1 metro de poste mais distante do canto cobrado.",
      "Instrua verbalmente marcas individuais com gritos consistentes ('FULANO, POSTE!').",
      "O cobrador alça o balão no poste central e o goleiro ataca com determinação e soco.",
      "A saída aérea precisa conter voz unificada de comando 'MINHA!'.",
      "Doze cobranças fechadas. Pausa de 1m 30s. Repita 3 séries."
    ],
    attention: "A comunicação deve preceder todas as ações de salto e decolagens térmicas imprevistas.",
    coachTip: "Grave as posições de retaguarda de cima se possível para analisar a bisectriz.",
    variation: "Alterne cobranças abertas e fechadas sem sinal prévio de canais."
  },
  {
    title: "Saída para Bola Dividida — Chegar Junto com o Atacante",
    icon: "🥊", difficulty: "Avançado", duration: "15 min",
    focus: "Coragem física no choque e proteção com ombro e joelhos",
    materials: ["Bola de futebol", "1 atacante ativo"],
    overview: "Treinar o goleiro para situações em que a bola está dividida a meia altura, exigindo timing excelente, decolagem dinâmica e proteção impecável de costelas.",
    steps: [
      "Goleiro e atacante largam de marcas distantes 10 metros da bola de forma simultânea.",
      "Eles disputam o toque central do couro em velocidade total.",
      "O goleiro se projeta deitando de ombro e recolhendo o couro contra o abdômen protetor.",
      "Nunca estique pernas insolas de chute de forma violenta.",
      "Faça 8 saídas disputadas. Pausa de 1 minuto de repouso. Repita 3 séries."
    ],
    attention: "Entrar de cabeça baixa exposta causa lesões complexas. Proteja o pescoço e ombro.",
    coachTip: "Gritar 'MINHA!' com volume desencoraja a dividida dura por parte de atacantes amadores.",
    variation: "Adicione vantagens de metragem para testar tempos de percursos."
  },
  {
    title: "Saída com Recuo — Bola Atrás da Defesa",
    icon: "🔄", difficulty: "Avançado", duration: "15 min",
    focus: "Troca rápida de direção frente-trás de baliza",
    materials: ["Bola de jogo", "1 passador tático", "1 atacante infiltrado"],
    overview: "Sincronizar o recuo de costas com rapidez máxima de perna após tentativas frustradas de abafar passes longos que foram recolhidos pelo oponente.",
    steps: [
      "O batedor lança a bola nas costas da grande área compacta.",
      "O goleiro arranca inicialmente para interceptar; porém o batedor desvia antes.",
      "O goleiro rapidamente freia de sola e corre de passos laterais de recuo para alinhar-se.",
      "Prepare a postura de defesa estática na cal de baliza para rebaixar o chute.",
      "Faça 10 lançamentos. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Girar e correr de costas para o campo cega a trajetória de voo de finalizações. Corra de lado.",
    coachTip: "O uso de agilidade abdominal inferior facilita a brecada de solo em gramados úmidos.",
    variation: "O atacante tenta a finalização por cavada murcha de drible lateral."
  },
  {
    title: "Saída Alta com Dois Pontos — Primeiro e Segundo Poste",
    icon: "📐", difficulty: "Intermediário", duration: "15 min",
    focus: "Alternação rápida de leitura e ponto ótimo de colisão aérea",
    materials: ["Bola", "cruzador de linha lateral", "fitas demarcativas de postes"],
    overview: "Treinar o reconhecimento rápido de parábolas abertas e fechadas de cruzamentos longos de balões, definindo rota técnica ideal de saída de postes.",
    steps: [
      "O cruzador bate ora balões no primeiro poste (fechados), ora no segundo poste (abertos).",
      "No lance fechado: o goleiro encurta a rota saltando em tempo de viagem curto.",
      "No lance aberto: desloca de shuffle de lado para colher rente ao mastro distante.",
      "O goleiro calibra o tempo de salto em milissegundos.",
      "Faça 12 repetições de cruzamentos de ala por série, 3 séries de repetição."
    ],
    attention: "A leitura visual precisa ser resolvida nos primeiros 0,5 segundos de voo de balão.",
    coachTip: "Rotacione a sola de apoio para facilitar a impulsão cruzada de pernas.",
    variation: "O cruzador introduz chutes secos no ângulo central de meta de surpresa."
  },
  {
    title: "Saída com Pressão de Tempo — Cronometrado",
    icon: "⏱️", difficulty: "Intermediário", duration: "12 min",
    focus: "Métricas rígidas de eficiência mecânica e saída",
    materials: ["Bolas de futebol", "cronômetro profissional de campo", "cones"],
    overview: "Obter dados objetivos quantitativa e qualitativamente de tempo de deslocamento do goleiro na saída de meta, monitorando sua taxa semanal.",
    steps: [
      "Determine a raia linear clássica de 15 metros de relvado.",
      "O goleiro corre ao sinal do apito e o treinador aciona a marca de segundos.",
      "Interrompa o relógio no instante exato de contato palmar com o couro.",
      "Transcreva as estatísticas no caderno de anotações táticas semanais.",
      "Seis saídas consecutivas formam a série de tabulações."
    ],
    attention: "Não antecipe a largada com brecadas falsas de sola; simule saídas fiéis de jogo.",
    coachTip: "Tempos de percursos abaixo de 2,2 segundos representam nível de arqueiro avançado.",
    variation: "Estipule cronometragens aéreas de saltos calculados de postes."
  },
  {
    title: "Saída com Bola de Costas — Saída pelo Grito",
    icon: "🔊", difficulty: "Intermediário", duration: "12 min",
    focus: "Audição tática e tempo de reação sob bloqueios visuais",
    materials: ["Bolas de futebol de campo"],
    overview: "Formular a ativação nervosa rápida do goleiro em situações cegas de orientação reativa espacial, iniciando a decolagem orientada por comando de audição.",
    steps: [
      "O goleiro se posta de costas ao campo em pose estrita de prontidão.",
      "O batedor rola firme o couro nas costas em direção ao centro da baliza.",
      "Brade com vigor 'BOLA!' simultaneamente ao toque do passe.",
      "O arqueiro gira de ombros, identifica o rumo espacial e desliza para interceptar.",
      "Faça 8 intervenções de giros rápidos por série, completando 3 blocos."
    ],
    attention: "A agilidade de giro de quadril previne quedas lentas ou tropeços de calcanhar.",
    coachTip: "Selecione rotações alternadamente para esquerda e direita para estabilização corporal.",
    variation: "Insira cartões falados ('DIREITA!', 'ESQUERDA!') para apurar vetores dedutivos."
  },
  {
    title: "Saída de Contra-Ataque — Gol Descoberto",
    icon: "🥅", difficulty: "Avançado", duration: "15 min",
    focus: "Recuperação urgente de redes sob transições velozes",
    materials: ["Bola", "2 finalizadores de corridas de vanguarda"],
    overview: "Treinar as reações corporais do líbero recuado em transições onde a defesa falhou e o goleiro recua de metas desguarnecidas em alta velocidade.",
    steps: [
      "O goleiro inicia posicionado a 15 metros (simulando apoio ofensivo anterior).",
      "Dois batedores avançam rápidos com bola em contra-golpe iminente.",
      "O goleiro corre em direção às traves com passos cruzados de lado.",
      "Estabilize o ponto de parada e reaja ao chute reativo desferido à queima-roupa.",
      "Faça 8 repetições inteiras. Pausa de 1m 30s de descanso. Repita 3 séries."
    ],
    attention: "Mantenha a calota craniana e ombros erguidos direcionados para o vetor ofensivo.",
    coachTip: "Utilize marcos geográficos corporais de poste para situar-se nas balizas.",
    variation: "Desenvolva saídas de líbero para rebater o couro antes do chute adversário."
  },
  {
    title: "Saída com Escolha de Bola — Alta ou Baixa",
    icon: "⚖️", difficulty: "Avançado", duration: "15 min",
    focus: "Análise analítica e priorização estrita de bolas iminentes",
    materials: ["2 bolas", "assistente batedor de ala"],
    overview: "Estimular o arqueiro a julgar e escolher taticamente qual bola dentre duas enviadas possui maior teor de risco à integridade da baliza pequena.",
    steps: [
      "O batedor arremessa o balão aéreo ao mesmo tempo em que outro rola o passe no solo.",
      "O goleiro escolhe a melhor opção em milionésimos de segundo.",
      "Despache a primeira por intermédio de abafamento e salte para conter a sobra.",
      "Faça 10 conjuntos de bolas. Pausa de 1 minuto de recuperação. Repita 3 séries."
    ],
    attention: "A decolagem dividida ou hesitante gera perda de estabilidade palmar sob o couro.",
    coachTip: "Bolas de solo próximas a pequena trave têm prioridade lógica se houver chutes.",
    variation: "Adicione comandos verbais do treinador para alteração de percurso."
  },
  {
    title: "Saída para Faltas Próximas — Bola Levantada",
    icon: "📐", difficulty: "Intermediário", duration: "15 min",
    focus: "Leitura rápida de barreira e cruzamento alçado curto",
    materials: ["Bola de futebol", "cobrador capacitado de baliza"],
    overview: "Treinar e estruturar a saída aérea do goleiro em situações de faltas de ala curtas onde a zaga recua e o perigo aéreo surge na grande área.",
    steps: [
      "O cobrador alça balões de curva fechada da marca de 20 metros de distância.",
      "O goleiro julga o percurso e decide se decola entre cabeças ou conserva as traves.",
      "Consiga a pegada firme ou execute o soco lateral do punho com força.",
      "Faça 10 cobranças consecutivas. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Sair e travar no meio do percurso é altamente letal para as metas. Conclua.",
    coachTip: "Sua meta corporal é adiantar-se a 1,5 metros da baliza para ganhar impulsão aérea.",
    variation: "O cobrador desfere fuzilamentos rápidos no canto oposto de meta para flutuação."
  },
  {
    title: "Saída Técnica — Foco no Pé de Apoio",
    icon: "📐", difficulty: "Intermediário", duration: "12 min",
    focus: "Mecânica de quadril e engajamento corporal de perna de apoio",
    materials: ["Bolas de futebol tácticas"],
    overview: "Afinar a biomecânica de decolagem aérea focando toda a impulsão lateral na planta do pé de apoio voltado ao mastro de bola, evitando quebras de joelho.",
    steps: [
      "O treinador envia balões altos no corredor central e postes laterais.",
      "O goleiro ataca o couro garantindo que o pé de apoio direcione o vetor vertical.",
      "A planta deve estar rotacionada de quarenta e cinco graus em direção ao voo.",
      "O treinador realiza filmagem para correção técnica posterior.",
      "Dez cruzamentos táticos. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "Não use a ponta dos dedos dos pés isolada para saltar para não sobrecarregar panturrilhas.",
    coachTip: "A sola colada no solo no instante de impulsão aumenta a força mecânica de arranque.",
    variation: "Pratique saltos parados na trave por 20 repetições de aclimatação corporal."
  },
  {
    title: "Saída Combinada — Sai, Defende, Distribui",
    icon: "🔄", difficulty: "Avançado", duration: "15 min",
    focus: "Sequenciamento rápido de abafamento e transição de corredores",
    materials: ["Bolas", "2 alas de corridas rápidas nos limites de campo"],
    overview: "Conectar e automatizar com fluidez profissional a tripla resposta defensiva moderna de meta: decolagem ágil, intervenção tática e contra-ataque direcionado.",
    steps: [
      "O batedor efetua o cruzamento alto na cal de pênalti de forma estrita.",
      "O goleiro faz a saída de prontidão, salta alto protegendo de joelho de ataque.",
      "Garante a posse com pegada de copo firme e desfere reposição rápida nas pontas.",
      "A transição tática para rearmar o ataque deve durar menos de 2,5 segundos.",
      "Dez sequências por série de exercícios. Complete 3 séries estáveis."
    ],
    attention: "Mantenha a cabeça baixa alinhada ao lançar para precisão de passe curto de solo.",
    coachTip: "Ensine a reposição de bola em gancho alto de braço para alcançar os alas.",
    variation: "Insira atacantes ativos de marcação no relvado para travar as transições."
  },
  {
    title: "Saída em Jogo Reduzido — Goleiro Ativo",
    icon: "🥅", difficulty: "Avançado", duration: "18 min",
    focus: "Tática de líbero e saída em campo miniaturizado",
    materials: ["Bolas de jogo", "6 ou 8 jogadores de campo activos"],
    overview: "Impor ao arqueiro o desafio real de posicionamento ativo e saídas táticas em metragens reduzidas com marcações cerradas de pivôs.",
    steps: [
      "Organize partidas de 3x3 na risca de 25x35 metros de campo de jogo.",
      "Saídas aéreas recolhidas contam de bônus extra de meta para o placar da equipe.",
      "O goleiro atua de assessor rasteiro de passes de líbero em recuos curtos.",
      "Disbute em blocos de 6 minutos de partidas intensas.",
      "Faça 4 repetições do exercício com 2 minutos de recuperação cardiovascular."
    ],
    attention: "A regra de pontuação extra não deve levar a saídas imaturas e sem lastro tático.",
    coachTip: "Mantenha a agressividade e voz de autoridade alta para governar a zaga.",
    variation: "Caso ocorra gols provenientes de hesitações em rebotes, retira-se pontos de escore."
  },
  {
    title: "Saída com Viseira — Visão Reduzida",
    icon: "🕶️", difficulty: "Avançado", duration: "12 min",
    focus: "Focalização técnica ocular de percurso de bola",
    materials: ["Óculos ou viseira limitadora", "bola de treino"],
    overview: "Fomentar a atenção de trajeto de voo limitando canais visuais secundários periféricos do goleiro, forçando monitoramento estrito do pé do cobrador.",
    steps: [
      "O goleiro fixa a viseira delimitadora bloqueando canais de topo visual de testa.",
      "O assistente realiza cobranças de curvas aéreas na altura central de meta.",
      "O arqueiro localiza a bola usando apenas o visor e ataca no salto.",
      "Após 5 lances, o atleta retira a viseira e efetua mais 5 defesas abertas.",
      "Efetue três ciclos alternados. Pausa de 1 minuto de recuperação de vista."
    ],
    attention: "Não posicione a viseira de modo cego absoluto para preservar a rota tátil de postes.",
    coachTip: "O contraste neural pós-viseira acelera a velocidade final e o dote espacial.",
    variation: "Faça lances curtos terrestres com bola de tênis para agilidade ocular rápida."
  },
  {
    title: "Saída Lateral Rápida com Dois Passos",
    icon: "📐", difficulty: "Intermediário", duration: "12 min",
    focus: "Economia de deslocamento em postes curtos",
    materials: ["Bola de jogo cruzador"],
    overview: "Instruir e focar o goleiro de baliza pequena a encurtar os deslocamentos laterais de mastro usando rigorosamente dois passos estruturados de impulsão lateral.",
    steps: [
      "O batedor alça bolas em balão curto a no máximo 2 metros do centro de goleiro.",
      "Imposto pela regra, o goleiro dá passo externo de sola e impulsão de perna interna.",
      "Pode se estender de soco ou acolher contra peito sem passos extras desordenados.",
      "Toda tentativa que ultrapassar 2 transições de pés é considerada inválida.",
      "Dez cruzamentos táticos. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "O cobrador tático deve bater na metragem demarcada fielmente para fluência.",
    coachTip: "A economia de passos em lances curtos garante o contato antes do rival cabecear.",
    variation: "Reduza para 1 passo largo estendido para intervenções de postes curtos."
  },
  {
    title: "Saída com Passagem de Linha — Marca no Chão",
    icon: "📐", difficulty: "Intermediário", duration: "15 min",
    focus: "Ruptura de amadorismo posicional de trave de fundo",
    materials: ["Fita adesiva ou giz demarcador de solo", "bolas de futebol"],
    overview: "Utilizar guias temporários táteis de solo no relvado do campo para desmistificar o receio do arqueiro em encurtar os lances de drible frontal em 1x1.",
    steps: [
      "Marque com fita adesiva paralela ou giz a metragem de 6 metros das traves de baliza.",
      "Em todos os simulados táticos de 1x1, o arqueiro deve cruzar a barreira de fita.",
      "O atacante avança livre e o goleiro sai de prontidão cruzando a meta linear de solo.",
      "Se estabiliza a paragem no ponto ótimo após transpiciar a marca de solo.",
      "Dez intervenções simuladas. Pausa de 1 minuto de descanso. Repita 3 séries."
    ],
    attention: "A faixa serve como conselho visual estruturado de avanço, não como trava estática físico-motora.",
    coachTip: "Com o progresso tático lateral do goleiro, remova as fitas para testar a base mental.",
    variation: "Cole fita marcadora de 12 metros de limite máximo para lobs preventivos."
  },
  {
    title: "Saída com Reposicionamento Rápido — Vai e Volta",
    icon: "🔄", difficulty: "Avançado", duration: "15 min",
    focus: "Arrancada reversa e velocidade de retaguarda de meta",
    materials: ["Cones delineadores", "bolas de finalização"],
    overview: "Aprimorar as correlações corporais e o sprint reverso ágil de retaguarda após tomadas paradas de saídas falsas sob rebote acelerado rasteiro.",
    steps: [
      "O goleiro arranca veloz para o cone demarcado de 8 metros (saída imaginária alta).",
      "No toque físico de cone pelo goleiro, o treinador brada enérgico 'VOLTA!'.",
      "O goleiro inverte o peso corporal de joelhos e recua em corrida lateral acelerada.",
      "Ao encostar o calcanhar na linha branca de gol, o assistente chuta à queima-roupa.",
      "Executa a queda lateral técnica mantendo braços firmes sob o couro.",
      "Faça 8 repetições exaustivas. Pausa de 1 minuto de descanso. Repita 3 séries."
    ],
    attention: "Não dê as costas ao campo de jogo batedor para preservar as trajetórias de bola.",
    coachTip: "Movimentos curtos laterais sem cruzar pés mantêm a base baixa equilibrada.",
    variation: "Chute sem aviso verbal para testar a atenção reativa do atleta de fundo."
  },
  {
    title: "Saída de Cobrança de Falta Lateral — Bola Cruzada",
    icon: "📐", difficulty: "Intermediário", duration: "15 min",
    focus: "Mapeamento e leitura de trajetórias com curvas e giros",
    materials: ["Bola de campo", "batedor capacitado de faltas de ala"],
    overview: "Orientar o posicionamento tátil inicial e a impulsão aérea em balões batidos de faltas laterais com curvas de rotação interna de extrema complexidade de área.",
    steps: [
      "O batedor posicionado alça o couro em curva fechada nas metragens laterais.",
      "O goleiro lê se o vetor é de cruzamento ou chute direito sob a baliza.",
      "Avança firme de soco punho se a parábola de voo invadir a barra pequena.",
      "Grita 'MINHA!' para desencorajar pivôs e zaga próxima.",
      "Faça 12 repetições por série. Pausa de 1 minuto de descanso. Repita 3 séries."
    ],
    attention: "Bolas rasteiras ou em giro fechado alteram de rumo facilmente no ar de modo letal.",
    coachTip: "Observe o giro das ranhuras sob o couro para antecipar a parábola de descida rápida.",
    variation: "Insira desvios passivos de atacantes na trave frontal para sobrecarga."
  },
  {
    title: "Saída Progressiva — 5, 8, 12 Metros",
    icon: "📏", difficulty: "Intermediário", duration: "15 min",
    focus: "Diferenciação conceitual de distâncias e pontos de paradas táticos",
    materials: ["Cones delineadores de cores distintas", "bola de jogo"],
    overview: "Consolidar no arsenal tático os três distanciamentos pilares de saídas e fechamentos em 1x1: abafamento curto (5m), ponto de parada (8m), e encurtamento longo (12m).",
    steps: [
      "Fixe cones para as metragens correspondentes de 5 m, 8 m, e 12 m na área grande.",
      "O treinador simula cenários compatíveis: drible do batedor (5m), infiltração em velocidade (8m), e bola longa solta (12m).",
      "O goleiro corre sprintando e fixa o de calcanhar no cone demarcador correspondente.",
      "Aplica o abafamento adequado para o distanciamento corporal estipulado.",
      "Realize 12 conjuntos (4 de cada cone). Pausa de 1 minuto de descanso. Repita 3 séries."
    ],
    attention: "Observe os cones como conselho geográfico de referências de baliza, não como amarras.",
    coachTip: "Sua meta é sanar a hesitação de pernas antes de partir para a interceptação de couro.",
    variation: "Retire todas as marcas tácteis e avalie o senso de espaço consolidado na grama."
  },
  {
    title: "Saída em Situação Real de Jogo — Coletivo",
    icon: "🥅", difficulty: "Avançado", duration: "20 min",
    focus: "Mapeamento e integração total de fundamentos sob cansaço real",
    materials: ["Bola standard de jogo", "10 atletas activos (duas equipes completas compacto)"],
    overview: "O coroamento do treino técnico de baliza. Consolidar todas as decolagens térmicas, abafamentos baixos, orientações verbais, e reposições de braço sob ambiente competitivo.",
    steps: [
      "Instale partida de 5x5 de velocidade em metragens reduzidas com balizas normais de gol.",
      "O arqueiro atua sob monitoramento técnico direto de intervenções reais.",
      "Analise se utilizou joelhos de proteção alta, voz de autoridade, e rota de conselho.",
      "Disbute em blocos de 10 minutos de jogada competitiva com 2 minutos de pausa.",
      "Forneça conselho quantitativo e tático pontual individual ao arqueiro."
    ],
    attention: "Não permita agressões mecânicas de joelho; jogue com vigor porém esportividade clara.",
    coachTip: "Monitore a assertividade de conselho e cobertura de alas no fechamento de postes.",
    variation: "Altere as regras táticas induzindo cruzamentos constantes para a baliza pequena."
  }
];

const goalkeeperBonusDynamics: Omit<Dynamic, 'id'>[] = [
  {
    title: "Planilha de Ficha de Avaliação Técnica de Goleiros",
    area: "Bônus",
    icon: "📋",
    difficulty: "Iniciante",
    duration: "5 min",
    focus: "Monitoramento e progressão técnica de arqueiros.",
    materials: ["Impressora", "Prancheta", "Cronômetro"],
    overview: "Modelo profissional para avaliar os fundamentos do goleiro: queda, posicionamento, saída de gol e jogo de pés, registrando notas de evolução.",
    steps: [
      "Acesse a ficha técnica e preencha os dados do arqueiro.",
      "Durante o treino, atribua notas de 1 a 5 para cada fundamento avaliado.",
      "Registre o tempo médio de reação do atleta usando o Desafio do Reglete.",
      "Compare as notas semanalmente para traçar melhorias de desempenho."
    ],
    tip: "Ter dados visuais e notas ajuda o goleiro a se autovalorizar e focar nas suas maiores deficiências de drible ou elasticidade.",
    externalLink: "https://drive.google.com/file/d/1hQijZ1RGBBP1KiRDGxMcSV-PIRkiyZeo/view?usp=sharing"
  },
  {
    title: "Quiz Tático de Regras de Jogo",
    area: "Bônus",
    icon: "🧠",
    difficulty: "Variada",
    duration: "15 min",
    focus: "Capacitação técnica das regras da FIFA para goleiros.",
    materials: ["Cartões de perguntas impressos ou celular"],
    overview: "Goleiros inteligentes jogam melhor. Jogo de quiz de 10 perguntas rápidas com as regras cruciais de recuo de bola, pênaltis, infrações e cartões.",
    steps: [
      "Divida os goleiros em duplas ou trios decorando as regras.",
      "Apresente as perguntas rápidas sobre toque de mão, tiro de meta direto e advertências.",
      "Comemore o conhecimento; dê 10 pontos por resposta certa.",
      "Quem completar a maior soma recebe um brinde de fitas ou luvas."
    ],
    tip: "Goleiros taticamente educados ganham segundos valiosos na partida simulando ou acelerando reposições com perfeição legal.",
    subItems: [
      { title: "Pergunta 1: Recuo de Lateral", focus: "Quiz Regras", materials: [], overview: "O goleiro pode receber a bola com a mão se for recuada de canela/coxa, e se for de arremesso lateral?", steps: ["De arremesso lateral, o goleiro É PROIBIDO de tocar a mão. Se tocar, o árbitro apitará tiro livre indireto."], tip: "Foque na bola nos pés caso venha de lateral.", icon: "❓", difficulty: "Iniciante", duration: "1 min" },
      { title: "Pergunta 2: Toque de Mão Fora de Área", focus: "Quiz Regras", materials: [], overview: "O que acontece se o goleiro defender com a mão totalmente fora da grande área para cortar ataque promessor?", steps: ["É considerado infração tática com possibilidade de expulsão direta se impedir chance clara."], tip: "Mantenha o corpo posicionado sempre dentro do cal de área.", icon: "❓", difficulty: "Intermediário", duration: "1 min" },
      { title: "Pergunta 3: Pênalti de Apoio", focus: "Quiz Regras", materials: [], overview: "O goleiro precisa estar com os dois pés na linha de gol na hora do apito do pênalti?", steps: ["Pela regra atual da FIFA, o goleiro precisa ter ao menos uma parte de um dos pés tocando a linha ou alinhada à linha."], tip: "Mantenha a agilidade focando um calcanhar sobre a cal.", icon: "❓", difficulty: "Iniciante", duration: "1 min" },
      { title: "Pergunta 4: Recuo Involuntário", focus: "Quiz Regras", materials: [], overview: "Caso o zagueiro chute a bola de canela tentando tirar e ela vá em direção ao gol, o goleiro pode agarrá-la?", steps: ["Sim. Entende-se que foi um rebote ou corte involuntário, e não uma intenção de recuo deliberado."], tip: "Na dúvida, agarre firme sem hesitação.", icon: "❓", difficulty: "Intermediário", duration: "1 min" }
    ]
  },
  {
    title: "Checklist de Manutenção de Luvas e Equipamentos",
    area: "Bônus",
    icon: "🧤",
    difficulty: "Iniciante",
    duration: "5 min",
    focus: "Preservação da vida útil das luvas e grip do látex.",
    materials: ["Sabão neutro", "Água morna", "Toalha macia"],
    overview: "Guia passo a passo essencial para lavar, secar e guardar as luvas de látex de goleiro profissional mantendo o grip impecável.",
    steps: [
      "Após o treino, lave as luvas em água morna com sabão neutro para remover suor e poeira.",
      "Nunca torça as luvas; comprima o látex com uma toalha macia para remover o excesso de umidade.",
      "Seque à sombra em local ventilado longe do sol forte para não ressecar.",
      "Guarde em estojo apropriado sem colar os látex um no outro."
    ],
    tip: "Manter o látex levemente úmido antes das sessões ativa as propriedades de aderência natural do grip.",
    externalLink: "https://drive.google.com/file/d/1qdY5UQDlZwXE1fAjw7mX3zeRd0AC9XeV/view?usp=sharing"
  }
];

// Goalkeeper generated contents
const activityConcepts = [
  { 
    name: "Drill de Repetição", 
    logic: "Execução em série com foco no desenvolvimento biomecânico ideal dos movimentos e posturas do arqueiro.",
    steps: (t: string, f: string) => [
      `Posicione os arqueiros ${f} com luvas calçadas.`,
      `Inicie com passes rápidos focados no tema de ${t}.`,
      `O batedor realiza de 8 a 10 finalizações direcionadas ao alvo técnico de ${t}.`,
      `O goleiro mergulha focando na amortização do ombro e posicionamento ideal de dedos.`,
      `Efetue 3 séries fechadas de repetição técnica para consolidação das sinapses motoras.`
    ]
  },
  { 
    name: "Simulado de Pressão", 
    logic: "Exercício acentuado físico-mental forçando tomadas de decisão rápidas sob cansaço severo.",
    steps: (t: string, f: string) => [
      `Introduza o circuito tático com o calcanhar focalizado em ${t}.`,
      `Trabalhe o trajeto ${f} de modo que o goleiro execute saltos laterais prévios antes de deter o chute firme real.`,
      `Insira canais de poluição visual e tráfego de adversários para simular uma partida real.`,
      `O goleiro decolado reprime a fadiga de pernas e salta nos postes de reflexo puro.`,
      `Finalize avaliando a flexibilidade física apresentada.`
    ]
  },
  { 
    name: "Circuito de Agilidade", 
    logic: "Deslocamentos em sprint compassados sobre cones ou escadas de agilidade de solo antes da batida real.",
    steps: (t: string, f: string) => [
      `Configure 4 cones delineadores ou grades de solo focando em agilidade de ${t}.`,
      `Os goleiros executam a escada lateral ${f} em velocidade de joelho alto.`,
      `Imediatamente na transição de saída sofrerá chute firme no poste correspondente do drible.`,
      `Cronometre as tomadas de decolagem de solo para ajustar a potência.`,
      `Reveja o posicionamento de sola de apoio de impulsão.`
    ]
  },
  { 
    name: "Análise Reativa de Posição", 
    logic: "Conversa em círculo focado em corrigir a bisectriz visual da baliza e o posicionamento de arranque de perna.",
    steps: (t: string, f: string) => [
      `Estude a postura biomecânica de ${t} com os atletas alinhados em círculo ${f}.`,
      `Instrua o goleiro líder a demonstrar o erro clássico de manter calcanhares fixos de solo no drible.`,
      `A comunidade de arqueiros debate o fechamento do ângulo e a bisectriz de traves.`,
      `Faça simulações curtas manuais para conferir o avanço técnico no solo.`,
      `Elogie a flexibilidade de manoplas e o foco no quadril batedor.`
    ]
  },
  { 
    name: "Desafio de Precisão Técnica", 
    logic: "Competição pontuada que premia a técnica pura e o controle corporal em intervenções a gol.",
    steps: (t: string, f: string) => [
      `Divida o grupo em duplas táticas ${f} sob regras estritas de ${t}.`,
      `Posicione cones alvos marcando os cantos complexos inferiores e superiores.`,
      `Os goleiros efetuam 5 mergulhos de defesa visando a técnica pura de amortecer o impacto.`,
      `Comemore a agilidade por contagem de pontos simulando a pressão psicológica de estádios.`,
      `Premie a melhor luva de grip e consagre o arqueiro evoluído.`
    ]
  },
  { 
    name: "Duelo de Posição 1x1", 
    logic: "Situações clássicas de superioridade ofensiva em pequena área para forçar a leitura rápida de quadril.",
    steps: (t: string, f: string) => [
      `Prepare a zona de área pequena focado no dote de ${t}.`,
      `Os atacantes invadem de drible ${f} com bola sob travamento lateral de trave.`,
      `O arqueiro estuda a fixação técnica de pé de apoio do batedor para prever o bloqueio rasteiro.`,
      `Comande as saídas rápidas de abafamento mantendo articulações recolhidas e braços estendidos.`,
      `Dê feedback tático imediato de posicionamento.`
    ]
  }
];

const actionVerbs = [
  "Bloquear-se de", "Interceptar a rota de", "Espalmar o drible em", "Antecipar-se na defesa de", "Abafar de ombro o ângulo de",
  "Desviar e cobrir", "Reposicionar a base em", "Garantir a trave de", "Salvar de elasticidade", "Dominar o voo em", "Socar de soco firme",
  "Lançar rápido de contra-ataque", "Segurar firme de grip", "Orientar a zaga em", "Estabilizar joelhos na batida de", "Mergulhar ágil no contrapé de",
  "Comandar com voz de autoridade", "Saltar de impulsão alta em", "Corrigir os passos de", "Acelerar a decolagem técnica de", "Ajustar o quadril na defesa de"
];

const formats = [
  "em duplas", "em circuito", "em círculo", "individualmente", "com dois atacantes ativos", 
  "com finalizador estático", "em formato de gincana", "através de deslocamento curto", 
  "em rodízio rápido", "em campo reduzido"
];

const tipTemplates = [
  "Mantenha sempre os olhos escancarados durante todo o trajeto da bola, mesmo em rebotes rápidos.",
  "O pé de apoio no momento do mergulho deve estar firme para gerar força de impulsão adequada.",
  "Nunca cruze os calcanhares no deslocamento lateral para evitar brecadas instáveis e quedas lentas.",
  "Posicione o peso do seu corpo ligeiramente na ponta dos pés para um tempo de arranque menor.",
  "Em saídas aéreas, suba com o joelho flexionado à frente para se proteger de colisões físicas.",
  "Use a voz de comando firme ('MINHA!') para afastar a zaga e assumir o controle de pequena área.",
  "Sua postura de prontidão deve conter cotovelos flexionados e mãos alinhadas na altura do tórax.",
  "Grave os treinos em vídeo para mostrar o alinhamento da bisectriz de ângulo e corrigir na hora.",
  "Em rebotes de velocidade média, busque direcionar a bola para as laterais do campo, nunca ao centro.",
  "Lembre-se: o tempo de reação não é apenas velocidade física, é agilidade de processamento visual."
];

const materialsPool = [
  ["Bolas de futebol", "Cones delineadores", "Estacas de agilidade"],
  ["Bolas de tênis", "Parede de rebote", "Cronômetro"],
  ["Escada de agilidade de solo", "Cinto de tração elástica", "Bolas de borracha"],
  ["Mini-gols de cone", "Colchoado macio de solo", "Apito de treino"],
  ["Corda de tração corporal", "Rebotador inclinado", "Colete de cores coloridas"]
];

const titlePatterns = [
  (c: string, t: string, v: string) => `Treino de ${c}: Foco em ${t}`,
  (c: string, t: string, v: string) => `Trabalho de ${v} para ${t}`,
  (c: string, t: string, v: string) => `Protocolo de ${c}: Coordenação de ${t}`,
  (c: string, t: string, v: string) => `Simulado Prático: ${t}`,
  (c: string, t: string, v: string) => `Exercício de Agilidade: ${c} e ${t}`,
  (c: string, t: string, v: string) => `Oficina Técnica: ${v} em ${t}`,
  (c: string, t: string, v: string) => `Radar de Goleiro: ${t} (${c})`,
  (c: string, t: string, v: string) => `O Desafio de ${c} para ${t}`,
  (c: string, t: string, v: string) => `Treino Específico: ${t}`,
  (c: string, t: string, v: string) => `Arranque Neural: ${t} com ${v}`
];

function toTitleCase(str: string) {
  return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

const durations = ["10 min", "15 min", "20 min", "25 min", "30 min"];
const difficulties = ["Iniciante", "Intermediário", "Avançado"];

export const dynamics: Dynamic[] = [];

// Seeded random generator for consistency
function mulberry32(a: number) {
  return function() {
    var t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

const rand = mulberry32(12345);

let idCounter = 1;

areasConfig.forEach((area) => {
  if (area.name === "Tempo de Reação") {
    // Add the 50 real exercises parsed from PDF!
    tempoDeReacaoManualDynamics.forEach((d) => {
      dynamics.push({
        ...d,
        id: idCounter++,
        area: "Tempo de Reação"
      });
    });
    return;
  }

  if (area.name === "Saídas do Gol") {
    saidasDoGolManualDynamics.forEach((d) => {
      dynamics.push({
        ...d,
        id: idCounter++,
        area: "Saídas do Gol"
      });
    });
    return;
  }

  if (area.name === "Queda e Defesa") {
    quedaEDefesaManualDynamics.forEach((d) => {
      dynamics.push({
        ...d,
        id: idCounter++,
        area: "Queda e Defesa"
      });
    });
    return;
  }

  if (area.name === "Posicionamento") {
    posicionamentoManualDynamics.forEach((d) => {
      dynamics.push({
        ...d,
        id: idCounter++,
        area: "Posicionamento"
      });
    });
    return;
  }

  if (area.name === "1x1 Confronto Direto") {
    confrontoDiretoManualDynamics.forEach((d) => {
      dynamics.push({
        ...d,
        id: idCounter++,
        area: "1x1 Confronto Direto"
      });
    });
    return;
  }

  // Shuffle themes if they exist
  let themes = area.themes ? [...area.themes] : [];
  if (themes.length > 0) {
    for (let i = themes.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [themes[i], themes[j]] = [themes[j], themes[i]];
    }
  }

  // Generate 52 dynamic drills per area to sum up over +250 goalie exercises overall!
  for (let i = 0; i < 52; i++) {
    const theme = themes.length > 0 ? (themes[i % themes.length] as string) : "técnica geral";
    const concept = activityConcepts[i % activityConcepts.length];
    
    const verb = actionVerbs[(i * 3) % actionVerbs.length] as string;
    const format = formats[(i * 7) % formats.length] as string;
    const difficulty = difficulties[i % difficulties.length] as string;
    const duration = durations[(i * 5) % durations.length] as string;

    const themeName = toTitleCase(theme);
    const pattern = titlePatterns[i % titlePatterns.length];
    const title = pattern(concept.name, themeName, verb);
    
    const focus = `Aprimorar as habilidades biomecânicas de ${theme} através do método de ${concept.name.toLowerCase()}.`;
    const overview = `Este drill foca no fundamento "${concept.name}" para ${verb.toLowerCase()} a prontidão geral e elasticidade do goleiro em lances de ${theme}. ${concept.logic}`;
    const steps = concept.steps(theme, format);
    const tip = tipTemplates[(i * 11) % tipTemplates.length] as string;
    const materials = materialsPool[(i * 13) % materialsPool.length] as string[];

    dynamics.push({
      id: idCounter++,
      area: area.name,
      icon: area.icon,
      difficulty,
      duration,
      title,
      focus,
      materials,
      overview,
      steps,
      tip
    });
  }
});
