import { Dynamic } from './dynamics';

export const posicionamentoManualDynamics: Omit<Dynamic, 'id' | 'area'>[] = [
  {
    title: "Centro do Gol — Encontrar o Meio sem Olhar",
    icon: "🥅", difficulty: "Iniciante", duration: "10 min",
    focus: "Propriocepção espacial e referencial espacial sem olhar para trás",
    materials: ["Fita adesiva marcando o centro", "gol"],
    overview: "Ensinar ao goleiro a encontrar o centro exato do gol sem precisar olhar para os postes o tempo todo. Saber onde está o centro é a base de todo posicionamento — um goleiro que perde a referência do centro está sempre mal posicionado sem saber. O objetivo é que essa percepção se torne automática e inconsciente.",
    steps: [
      "Cole uma fita adesiva no chão marcando exatamente o centro do gol.",
      "O goleiro posiciona-se no centro, sente a referência com os pés e olha para o campo.",
      "O treinador pede que o goleiro se desloque para diferentes posições dentro do gol (poste direito, poste esquerdo, 1 metro à frente).",
      "Após cada deslocamento, o treinador diz 'CENTRO!' e o goleiro retorna ao que acredita ser o centro — sem olhar para os postes.",
      "O treinador avalia: o goleiro chegou ao centro ou está deslocado?",
      "Repita 10 vezes por série. Pause e mostre o erro ao goleiro. Faça 3 séries."
    ],
    attention: "Goleiros que olham constantemente para os postes para se localizar perdem frações de segundo preciosos. O objetivo é eliminar essa dependência visual dos postes.",
    coachTip: "Ensine o goleiro a usar os pés como âncora: quando tocar a fita do centro, gravar a sensação. Depois, o retorno ao centro usa essa memória tátil dos pés, não a visão.",
    variation: "Retire a fita após a 2ª série. O goleiro continua o exercício sem a referência física — agora conta apenas a memória espacial."
  },
  {
    title: "Linha do Ângulo — Posição Ideal para Cada Ponto da Bola",
    icon: "📐", difficulty: "Iniciante", duration: "12 min",
    focus: "Cálculo mental da bissetriz de ângulo no campo",
    materials: ["Cones em 5 posições diferentes no campo", "fita no chão marcando linhas de ângulo"],
    overview: "Ensinar o goleiro a entender e aplicar o conceito de fechamento de ângulo — para cada posição da bola no campo, existe uma posição ideal do goleiro que minimiza o espaço disponível para o chute. Esse é o conceito tático mais importante do posicionamento de goleiro e fundamenta todos os outros.",
    steps: [
      "Posicione 5 cones em diferentes posições no campo: centro a 20m, diagonal esquerda, diagonal direita, lateral esquerda, lateral direita.",
      "Com fita adesiva ou giz, marque no chão a linha de ângulo bissetriz para cada cone — a linha que corta ao meio o ângulo formado entre a bola e os dois postes.",
      "O goleiro se posiciona sobre cada linha de ângulo para cada cone. O treinador avalia: o goleiro está na linha certa?",
      "Explique o conceito: estar na linha bissetriz significa que a bola tem a mesma distância para cada poste — o goleiro cobre igualmente os dois lados.",
      "Repita 5 posicionamentos por série (um por cone). Pause para corrigir. Faça 3 séries."
    ],
    attention: "Muitos goleiros se posicionam instintivamente mais para um lado (geralmente para o lado do braço bom). Identifique esse desvio e corrija com as marcações no chão.",
    coachTip: "Uma forma simples de ensinar: 'Posicione-se no ponto onde, se você caísse para a direita ou para a esquerda, alcançaria os dois postes na mesma distância.' Isso é a bissetriz na prática.",
    variation: "Retire as marcações do chão após a 2ª série. O goleiro posiciona-se de memória. O treinador avalia se internalizou o conceito sem as referências visuais."
  },
  {
    title: "Posição de Prontidão — Corpo Correto antes de Cada Chute",
    icon: "🧘", difficulty: "Iniciante", duration: "10 min",
    focus: "Mecânica corporal de prontidão com estabilidade",
    materials: ["Bola", "finalizador"],
    overview: "Treinar o goleiro a assumir a posição de prontidão correta antes de cada finalização. A posição de prontidão não é apenas ficar em pé — é uma posição específica que permite reagir ao máximo para qualquer direção. Um goleiro mal posicionado antes do chute já está em desvantagem antes de a bola sair do pé.",
    steps: [
      "Antes de cada finalização, o treinador grita 'POSIÇÃO!' e o goleiro assume a posição correta: joelhos dobrados (120°), pés à largura dos ombros, peso levemente à frente, braços abertos na altura dos quadris, olhos na bola.",
      "O treinador observa e corrige cada elemento: joelhos, peso, braços, olhos.",
      "Somente após confirmar a posição correta ('BOA!'), o finalizador chuta.",
      "O objetivo é que a posição correta vire um reflexo — o goleiro assume automaticamente antes de cada chute.",
      "Faça 12 repetições. Pause 30 s entre cada uma. Repita 3 séries."
    ],
    attention: "Goleiros com joelhos retos ou peso para trás têm tempo de reação muito maior. O joelho dobrado é o elemento mais crítico — sem ele, o goleiro não consegue explodir lateralmente.",
    coachTip: "Teste com o próprio goleiro: peça que fique com joelhos retos e tente alcançar o canto. Depois, com joelhos dobrados. A diferença de alcance e velocidade é imediatamente perceptível.",
    variation: "O treinador não avisa mais 'POSIÇÃO'. O goleiro deve assumir a postura correta sozinho, sempre que o finalizador estiver se preparando para chutar."
  },
  {
    title: "Avanço do Gol — Quanto Sair da Linha",
    icon: "🟢", difficulty: "Iniciante", duration: "12 min",
    focus: "Calibração de fechamento angular proporcional à distância",
    materials: ["Fitas coloridas no chão a 1m, 2m e 3m à frente da linha do gol"],
    overview: "Ensinar o goleiro a calibrar o quanto deve avançar da linha do gol conforme a posição da bola. Ficar na linha é um erro para bolas longe; avançar demais é um erro para bolas próximas. Existe uma posição ideal para cada situação e este exercício desenvolve essa percepção.",
    steps: [
      "Cole fitas coloridas no chão marcando três linhas à frente do gol: linha verde (1 metro), linha amarela (2 metros), linha vermelha (3 metros).",
      "O treinador posiciona-se em diferentes pontos do campo com a bola (longe = 30m, médio = 20m, perto = 12m).",
      "Para cada posição della bola, o goleiro deve estar sobre a fita correta: bola a 30m = fita vermelha; bola a 20m = fita amarela; bola a 12m = fita verde.",
      "O treinador avalia se o goleiro está na fita correta para cada distância da bola.",
      "Faça 15 posicionamentos variando a distância da bola. Repita 3 séries."
    ],
    attention: "Quanto mais longe a bola, mais o goleiro deve avançar. Parece contra-intuitivo, mas avançar fecha os ângulos. Explique esse conceito antes do exercício.",
    coachTip: "A regra prática: goleiro deve avançar até o ponto onde, se o atacante chutar, a bola chega em menos de 0,7 segundo. Além disso, o goleiro não tem tempo de reagir ao canto.",
    variation: "O treinador avança em direção ao gol com a bola. O goleiro deve recuar progressivamente conforme o atacante se aproxima — calibrando a distância em tempo real."
  },
  {
    title: "Posicionamento para Chute Lateral — Fechar o Canto Próximo",
    icon: "📐", difficulty: "Iniciante", duration: "10 min",
    focus: "Proteção física e posicionamento na trave principal",
    materials: ["Cones marcando posições laterais", "bola"],
    overview: "Treinar o posicionamento do goleiro para finalizações de ângulo lateral, onde o atacante está na lateral del campo. Nessa situação, o goleiro deve fechar o canto próximo (o que está do lado do atacante) com o próprio corpo, sem precisar fazer grande deslocamento. O posicionamento correto aqui elimina metade do gol.",
    steps: [
      "Posicione cones marcando posições laterais: 45° à direita, 45° à esquerda, linha lateral direita, linha lateral esquerda.",
      "O treinador posiciona-se em cada cone com a bola.",
      "Para cada posição, o goleiro deve se deslocar para o lado correspondente, posicionando o corpo entre a bola e os poste mais próximo.",
      "A referência: o goleiro deve cobrir o canto próximo com o corpo — não apenas com os braços.",
      "O treinador avalia: se o atacante chutar para o canto próximo, o corpo do goleiro está no caminho?",
      "Faça 5 posicionamentos por série (um por cone). Repita 3 séries."
    ],
    attention: "Ao fechar o canto próximo, o goleiro abre o canto longe — mas esse é o preço tático. O canto longe exige um chute muito mais preciso e difícil do atacante.",
    coachTip: "Explique a lógica: 'O atacante em ângulo lateral tem 80% de chance de chutar para o canto próximo. Ao fechar esse canto com o corpo, o goleiro elimina 80% do perigo sem nem fazer esforço.'",
    variation: "O atacante chuta de diferentes posições laterais sem aviso. O goleiro deve ajustar o posicionamento conforme a posição do atacante antes do chute."
  },
  {
    title: "Sombra do Atacante — Acompanhar o Movimento sem a Bola",
    icon: "👤", difficulty: "Intermediário", duration: "12 min",
    focus: "Ajuste preventivo contínuo e leitura corporal preventiva",
    materials: ["Bola", "1 atacante sem a bola"],
    overview: "Treinar o goleiro a ajustar continuamente o posicionamento conforme o movimento do atacante, mesmo quando o atacante não tem a bola. O goleiro precisa sempre estar posicionado para o pior cenário: e se a bola chegar agora para esse jogador? Esse hábito de posicionamento preventivo é o que separa goleiros táticos dos demais.",
    steps: [
      "Um atacante movimenta-se dentro da área sem a bola — faz corridas, muda de direção, se desloca.",
      "O goleiro acompanha o movimento do atacante, ajustando continuamente a posição para fechar o ângulo — como se a bola pudesse chegar ao atacante a qualquer momento.",
      "O treinador observa: o goleiro está sempre na posição ideal para o atacante receber a bola onde está?",
      "Após 30 segundos de movimentação, o treinador arremessa a bola para o atacante. O goleiro deve já estar bem posicionado.",
      "Faça 6 situações de 30 s de movimentação + finalização. Repita 3 séries."
    ],
    attention: "O goleiro não pode ficar parado esperando a bola chegar ao atacante — deve se mover constantemente, antecipando o posicionamento ideal.",
    coachTip: "Ensine o conceito de 'linha imaginária bola-goleiro-gol': independente de onde estiver a bola, o goleiro deve estar sempre sobre essa linha. O posicionamento é dinâmico, não estático.",
    variation: "Dois atacantes movimentam-se simultaneamente. O goleiro precisa calcular o posicionamento médio que cubra os dois — situação ainda mais próxima do jogo real."
  },
  {
    title: "Marcação no Chão — Posição para Cada Cenário",
    icon: "📍", difficulty: "Iniciante", duration: "10 min",
    focus: "Mapeamento tático visual sob referências concretas",
    materials: ["Fita colorida marcando 6 pontos no chão do gol", "bola"],
    overview: "Criar referências visuais concretas no chão para que o goleiro aprenda os posicionamentos corretos para os cenários mais comuns de jogo. As marcações no chão funcionam como um 'mapa tátil' que o goleiro internaliza com o tempo e reproduz mesmo sem as marcações.",
    steps: [
      "Cole 6 marcações coloridas no chão do gol, cada uma correspondendo a um cenário: centro frontal (bola no centro a 20m), canto direito frontal, canto esquerdo frontal, lateral direita, lateral esquerda, dentro da área.",
      "Para cada cor, explique e demonstre o posicionamento correto do goleiro.",
      "O treinador grita uma cor e o goleiro vai imediatamente para a marcação correspondente.",
      "Após estar na posição, o treinador finaliza da posição correspondente. O goleiro defende a partir do posicionamento correto.",
      "Faça 12 posicionamentos + defesa. Repita 3 séries."
    ],
    attention: "As marcações são um ponto de partida, não regras absolutas. Após aprender, o goleiro deve adaptar conforme a situação real — as marcas ensinam, não limitam.",
    coachTip: "Após 4 semanas com as marcações, retire-as e avalie se o goleiro reproduz os posicionamentos corretos de memória. Se sim, internalizou. Se não, recoloque por mais 2 semanas.",
    variation: "O treinador não grita mais a cor — finaliza diretamente. O goleiro precisa se posicionar correto por conta própria, sem a dica verbal."
  },
  {
    title: "Ajuste de Posição em Circulação de Bola",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Mobilidade lateral fluida e passos de shuffle curtos",
    materials: ["Bola", "4 jogadores circulando a bola ao redor da área"],
    overview: "Treinar o ajuste contínuo de posição enquanto a bola circula entre jogadores. A cada toque na bola, a posição ideal do goleiro muda levemente. Um goleiro que não acompanha essa circulação fica mal posicionado quando o chute vem. Este exercício desenvolve o hábito de movimento contínuo.",
    steps: [
      "Quatro jogadores posicionam-se ao redor da área e circulam a bola entre si com passes.",
      "O goleiro acompanha cada passe, ajustando levemente a posição para fechar o ângulo do jogador que recebeu.",
      "O treinador observa: o goleiro está sempre voltado para quem tem a bola? Está na posição correta para cada jogador?",
      "A qualquer momento, o jogador com a bola pode finalizar — o goleiro já deve estar posicionado.",
      "Faça 4 minutos de circulação contínua. Pause 1 minuto. Repita 3 vezes."
    ],
    attention: "O goleiro não pode ficar parado no centro do gol enquanto a bola circula. Cada passe exige um pequeno ajuste de posição — mesmo que seja apenas um passo lateral.",
    coachTip: "Ensine o goleiro a 'dançar com a bola': cada passe dos adversários é um movimento do goleiro. Esse hábito é automático em goleiros de alto nível e precisa ser treinado nos iniciantes.",
    variation: "Aumentar para 6 jogadores que circulam mais rapidamente. O goleiro precisa de ajustes mais rápidos e frequentes."
  },
  {
    title: "Posição de Jogo no Escanteio — Antes da Cobrança",
    icon: "🚩", difficulty: "Intermediário", duration: "10 min",
    focus: "Mapeamento posicional tático de bolas paradas",
    materials: ["Bola", "cobrador no escanteio", "3 jogadores de campo"],
    overview: "Ensinar o posicionamento correto do goleiro durante cobranças de escanteio. A posição de partida define tudo: muito perto do primeiro poste = vulnerável no segundo; muito central = não alcança o primeiro poste; muito atrás = não sai para cruzamentos. Existe uma posição de equilíbrio que permite cobrir todas as situações.",
    steps: [
      "O cobrador posiciona-se no escanteio. Os jogadores entram na área.",
      "Antes de cobrar, o treinador para e avalia o posicionamento do goleiro: está no lugar certo?",
      "A posição correta: 1 a 1,5 metro à frente da linha do gol, levemente deslocado para o lado do segundo poste (lado oposto ao escanteio), com visão de todo o campo.",
      "O treinador corrige até o goleiro estar na posição certa. Só então o escanteio é cobrado.",
      "Faça 10 escanteios de cada lado. Repita 3 séries."
    ],
    attention: "A posição muda conforme o lado do escanteio — não é a mesma posição para escanteios à direita e à esquerda. O goleiro precisa aprender as duas posições de partida.",
    coachTip: "Use fita no chão marcando a posição ideal de partida para cada lado de escanteio. Após algumas semanas, retire a fita e verifique se o goleiro vai para a posição certa automaticamente.",
    variation: "Combine escanteios com cobranças de falta lateral na mesma série. O goleiro precisa ajustar a posição inicial conforme o tipo de bola parada."
  },
  {
    title: "Posição para o Pênalti — Linha, Altura e Distância Lateral",
    icon: "🎯", difficulty: "Iniciante", duration: "10 min",
    focus: "Centralização e altura neutra de prontidão sem dar pista",
    materials: ["Bola", "marcação do ponto de pênalti"],
    overview: "Ensinar o posicionamento correto do goleiro para a cobrança de pênalti. Existe uma posição ideal que maximiza as chances de defesa: distância da linha, altura do corpo, lateralidade. Muitos goleiros ficam em posições erradas por hábito, sem saber que estão se prejudicando.",
    steps: [
      "O goleiro posiciona-se para o pênalti. O treinador avalia cada elemento:",
      "POSIÇÃO NA LINHA: o goleiro deve estar exatamente na linha do gol — nem atrás, nem à frente. Verifique com uma régua ou fita.",
      "ALTURA DO CORPO: joelhos dobrados, peso levemente à frente — não de pé reto nem agachado demais.",
      "LATERALIDADE: exatamente no centro — não deslocado para nenhum lado. Use o centro marcado.",
      "BRAÇOS: abertos na altura dos quadris, não acima da cabeça (exagerado) nem fechados.",
      "O cobrador cobra apenas após o treinador confirmar que tudo está correto.",
      "Faça 10 cobranças com correção antes de cada uma. Repita 3 séries."
    ],
    attention: "Goleiros que se posicionam levemente para um lado antes do pênalti (dando pista) estão cometendo um erro grave. O cobrador treinado vai para o lado descoberto.",
    coachTip: "Filme o goleiro de frente para mostrar se está realmente no centro. Muitos goleiros ficam surpresos ao ver que estavam deslocados para o lado que julgavam 'instintivamente'.",
    variation: "O treinador diz um número (1 a 10) e o goleiro inclina 10% do peso para um lado de acordo com o número (1 = muito para a esquerda, 10 = muito para a direita). Treina o equilíbrio e a neutralidade."
  },
  {
    title: "Posicionamento na Falta — Cobrir o Canto Certo",
    icon: "🧱", difficulty: "Intermediário", duration: "12 min",
    focus: "Distribuição equitativa de cobertura com base na barreira",
    materials: ["Bola", "cobrador de falta", "3 ou 4 jogadores para barreira"],
    overview: "Treinar o posicionamento do goleiro em relação à barreira durante cobranças de falta. O goleiro precisa cobrir o espaço que a barreira não cobre, mas sem se afastar tanto que fique vulnerável ao chute pelo lado da barreira. O equilíbrio entre esses dois extremos é o posicionamento correto.",
    steps: [
      "Monte uma barreira com 3 ou 4 jogadores. O cobrador posiciona-se para a falta.",
      "O goleiro se posiciona: deve cobrir o lado que a barreira deixa descoberto, mas sem se afastar demais.",
      "O treinador avalia: se a bola for pelo lado coberto pela barreira e passar por baixo da barreira, o goleiro consegue defender?",
      "O treinador avalia: se a bola for pelo lado descoberto, o goleiro está bem posicionado para esse lado?",
      "Somente após os dois lados estarem cobertos de forma equilibrada, o cobrador bate.",
      "Faça 10 cobranças de diferentes posições de falta. Repita 3 séries."
    ],
    attention: "O erro mais comum é o goleiro se afastar demais para cobrir o lado descoberto — isso abre o lado coberto pela barreira caso a bola passe por baixo ou pelo lado da barreira.",
    coachTip: "Ensine a referência: o goleiro deve estar 1 a 1,5 metro do lado da barreira que não protege, não mais. Mais do que isso, deixa o outro lado descoberto.",
    variation: "O cobrador bate para diferentes lados: às vezes pelo lado coberto pela barreira (pelo lado/por baixo), às vezes pelo lado descoberto. O goleiro aprende se sua posição estava correta pela consequência."
  },
  {
    title: "Posicionamento em Profundidade — Linha Alta vs Linha Baixa",
    icon: "↕️", difficulty: "Intermediário", duration: "12 min",
    focus: "Recuo preventivo automático proporcional à aproximação",
    materials: ["Cones marcando linhas de defesa", "bola"],
    overview: "Ensinar o goleiro a entender a diferença entre jogar com linha alta e linha baixa e como cada uma afeta seu posicionamento. Goleiro com linha alta fica adiantado e intercepta mais bolas, mas fica vulnerável ao lob. Goleiro com linha baixa fica seguro contra o lob, mas dá mais ângulo ao atacante.",
    steps: [
      "Marque duas linhas: linha A (3 metros à frente do gol) = linha alta; linha B (1 metro à frente) = linha baixa.",
      "O treinador simula dois cenários: atacante a 30m (bola longe) e atacante a 12m (bola perto).",
      "Para o atacante a 30m, o goleiro posiciona-se na linha A (alta). Para o atacante a 12m, recua para a linha B.",
      "O treinador finaliza de cada posição. O goleiro deve estar na linha correta para cada situação.",
      "Faça 12 situações alternadas. Repita 3 séries."
    ],
    attention: "O goleiro não pode ficar sempre na linha alta ou sempre na linha baixa — o posicionamento deve ser dinâmico conforme a posição da bola.",
    coachTip: "A regra prática: quanto mais longe a bola, mais adiantado o goleiro pode ficar para fechar o ângulo. Quanto mais perto a bola, mais o goleiro recua para não ser encobridor (lobado).",
    variation: "O treinador avança lentamente com a bola. O goleiro recua progressivamente conforme o atacante se aproxima — simulando o ajuste em tempo real."
  },
  {
    title: "Posição para Cruzamento — Lado do Poste Correto",
    icon: "🔀", difficulty: "Intermediário", duration: "10 min",
    focus: "Ajuste posicional preventivo baseado no lado da jogada",
    materials: ["Bola", "cruzador", "cones marcando posições"],
    overview: "Treinar o posicionamento do goleiro antes de cruzamentos, ajustando a posição conforme o lado de onde vem a bola. Para cruzamentos da direita, o goleiro se desloca levemente para a direita; para cruzamentos da esquerda, para a esquerda. Esse pequeno ajuste reduz significativamente a distância a percorrer.",
    steps: [
      "O cruzador posiciona-se na lateral direita. O goleiro ajusta a posição: levemente deslocado para o lado direito do gol, 1 a 1,5 metro à frente da linha.",
      "O cruzador envia o cruzamento. O goleiro sai ou fica conforme a trajetória.",
      "O treinador avalia: o goleiro estava na posição certa antes do cruzamento? O ajuste lateral foi correto?",
      "Repita para cruzamentos da esquerda: o goleiro deve estar levemente deslocado para a esquerda.",
      "Faça 6 cruzamentos de cada lado. Repita 3 séries."
    ],
    attention: "O deslocamento lateral antes do cruzamento deve ser discreto — 30 a 50 centímetros apenas. Um deslocamento exagerado abre o outro canto.",
    coachTip: "Ensine que o deslocamento antes do cruzamento não é para fechar o poste próximo, mas para encurtar o caminho até o ponto de interceptação da bola no ar.",
    variation: "O cruzador varia: ora cruza da direita, ora da esquerda, sem padrão. O goleiro ajusta o posicionamento conforme vê a postura do cruzador."
  },
  {
    title: "Posição dos Pés — Base Correta na Prontidão",
    icon: "👟", difficulty: "Iniciante", duration: "10 min",
    focus: "Alinhamento e distribuição simétrica de peso nos pés",
    materials: ["Fita marcando a largura ideal dos pés no chão"],
    overview: "Treinar a posição correta dos pés na posição de prontidão. A base dos pés é a fundação de toda a movimentação — pés muito juntos limitam a explosão lateral; pés muito abertos dificultam o avanço e o recuo. A largura ideal é a dos ombros, com o peso distribuído nos dois pés igualmente.",
    steps: [
      "Cole duas fitas no chão marcando a posição ideal dos pés: à largura exata dos ombros do goleiro.",
      "O goleiro posiciona os pés sobre as fitas e assume a posição de prontidão.",
      "O treinador verifica: os pés estão paralelos? O peso está distribuído igualmente? Os joelhos estão sobre os pés?",
      "O treinador finaliza e observa: a explosão de queda foi simétrica nos dois lados?",
      "Faça 10 finalizações com a referência das fitas. Repita 3 séries."
    ],
    attention: "Pés em ângulo (um virado para frente e outro para o lado) criam assimetria na prontidão. Ambos os pés devem apontar ligeiramente para frente, paralelos.",
    coachTip: "Muitos goleiros ficam na ponta dos pés — isso não é errado e ajuda a explodir, mas para iniciantes, o apoio completo na planta do pé é mais estável e seguro.",
    variation: "Retire as fitas. O goleiro assume a posição por memória. O treinador mede a largura dos pés com a própria distância dos ombros do goleiro."
  },
  {
    title: "Acompanhar a Bola com o Corpo — Rotação dos Ombros",
    icon: "🔄", difficulty: "Intermediário", duration: "12 min",
    focus: "Mecanismo cinético olho-ombro-quadril unificado",
    materials: ["Bola", "4 jogadores circulando"],
    overview: "Treinar o goleiro a sempre ter o corpo voltado para a bola — não apenas a cabeça. Quando a bola muda de lado, o corpo inteiro do goleiro deve girar para acompanhar. Um goleiro que olha para a bola mas está com o corpo voltado para outro lado tem reação mais lenta e menor alcance de defesa.",
    steps: [
      "Quatro jogadores circulam a bola ao redor da área.",
      "O goleiro acompanha cada passe com o corpo todo — não apenas vira a cabeça, mas gira os ombros e os quadris para ficar de frente para quem está com a bola.",
      "O treinador observa: quando a bola foi para a direita, o corpo do goleiro virou para a direita? Os ombros estão sempre alinhados com a bola?",
      "A qualquer momento, o jogador com a bola finaliza. O goleiro já deve estar de frente para ele.",
      "Faça 4 minutos de circulação. Pause 1 minuto. Repita 3 vezes."
    ],
    attention: "Virar apenas a cabeça cria um atraso motor gigantesco — o corpo fica em posição errada e a primeira reação é reajustar os ombros antes de ir na bola.",
    coachTip: "Ensine o conceito de 'olho-ombro-quadril na mesma direção da bola'. Quando os três estão alinhados, a reação motora é instantânea e direta.",
    variation: "Adicione uma bola de escanteio ao final de cada sequência. O goleiro, que estava girando para a circulação, agora precisa se reposicionar e reagir ao escanteio."
  },
  {
    title: "Posição de Recuo — Como Ficar ao Ser Pressionado",
    icon: "🔙", difficulty: "Intermediário", duration: "10 min",
    focus: "Mecanismo ágil de passos de shuffle e posicionamento preventivo de recuo",
    materials: ["Bola", "cones marcando obstáculo de campo"],
    overview: "Treinar o goleiro a recuar rapidamente mantendo a frente voltada para o campo e os olhos fixos na bola. O recuo rápido em situação de pressão é essencial para prevenir o gol de cobertura e manter a segurança quando a linha de zaga é vencida.",
    steps: [
      "Inicie o goleiro adiantado a 4 metros da linha do gol.",
      "Ao sinal, um batedor avança fingindo o chute de longe e o goleiro recua rapidamente usando passos de shuffle sem cruzar as pernas.",
      "O goleiro deve manter o equilíbrio, o tronco virado totalmente de frente e as mãos atentas na altura da cintura.",
      "Ao alcançar a marca final recomendada (1 metro da linha), prepare-se imediatamente na base de prontidão.",
      "A finalização é executada logo em seguida para testar a estabilidade pós-recuo.",
      "Execute 8 repetições por série. Faça 3 séries completas."
    ],
    attention: "Nunca vire as costas para correr para trás. Girar de costas retira o foco visual da bola e abre espaço para chutes surpresas sem qualquer tipo de defesa.",
    coachTip: "Seus pés devem 'deslizar' pelo solo durante o shuffle reverso. Erguer demais os calcanhares no recuo gera perda de velocidade e desequilíbrio corporal.",
    variation: "O batedor pode realizar a finalização no meio da corrida de recuo do goleiro, obrigando-o a interromper as passadas e se lançar na bola no susto."
  },
  {
    title: "Posição no 1x1 — Ponto de Parada Ideal",
    icon: "🎯", difficulty: "Intermediário", duration: "12 min",
    focus: "Fechamento angular calculado e parada ativa",
    materials: ["Bola", "cones marcando 3m, 5m e 8m"],
    overview: "Ensinar o goleiro a identificar o ponto preciso de abafamento e congelamento tático no confronto 1x1. Parar na distância ideal reduz o gol ao mínimo de espaço visual sem expor o goleiro a dribles de velocidade curta.",
    steps: [
      "Coloque cones na linha central na marca de 3m, 5m e 8m do gol.",
      "O atacante avança em velocidade moderada conduzindo a bola.",
      "O goleiro dispara na saída rápida de gol e deve 'congelar' (parar) exatamente na marca do cone de 5 metros.",
      "No ponto de parada, assuma a base ultra baixa com os braços abertos para os lados.",
      "Ao ver o chute, execute o bloqueio ativo ou acompanhe o drible com o corpo de frente.",
      "Faça 10 repetições alternadas. Repita 3 séries."
    ],
    attention: "Se você parar no cone de 8m (muito longe), facilitará lobs e finalizações precisas nas traves. Se for ao cone de 3m (perto demais), o atacante driblará com toques curtos.",
    coachTip: "O 'ponto de congelamento' ideal é a distância equivalente a um passo largo do perigo — onde você consegue tocar a bola se o adversário adiantá-la um pouco.",
    variation: "O atacante varia livremente a velocidade de arrancada, obrigando o goleiro a calcular mentalmente o tempo certo da parada sem focar em cones fixos."
  },
  {
    title: "Posicionamento nos Escanteios — Primeiro e Segundo Poste",
    icon: "📐", difficulty: "Intermediário", duration: "10 min",
    focus: "Mapeamento posicional e equilíbrio defensivo lateral",
    materials: ["Bolas", "cobrador", "jogadores para cruzamentos"],
    overview: "Afinar o posicionamento para antecipação de cruzamentos curtos e fechados na trave próxima, versus trajetórias flutuadas e longas na trave oposta (segundo poste).",
    steps: [
      "O cobrador prepara o escanteio. O treinador grita 'PRIMEIRO!' ou 'SEGUNDO!'.",
      "Se gritar 'PRIMEIRO', o goleiro ajusta-se 1 passo à frente e inclina o corpo na direção da trave próxima de partida.",
      "Se gritar 'SEGUNDO', o goleiro recua levemente e vira os ombros em direção à trave mais distante da bola.",
      "O cruzador bate na direção anunciada pelo treinador.",
      "O goleiro toma a iniciativa no ar e intercepta a bola de soco ou agarre seguro.",
      "Faça 10 cobranças táticas dirigidas. Repita 3 séries."
    ],
    attention: "Não salte de qualquer maneira ou sem rumo definido. O posicionamento inicial correto dita onde você estará quando a trajetória aérea se consolidar.",
    coachTip: "Use a corrida inicial do cobrador para ajustar seus pés. Nunca faça o reajuste posicional principal com a bola já viajando no ar.",
    variation: "O batedor não recebe avisos do treinador, cabendo inteiramente à análise tática do goleiro identificar a curva da bola no pé do batedor."
  },
  {
    title: "Posição no Contra-Ataque — Retorno e Reposicionamento",
    icon: "🏃", difficulty: "Avançado", duration: "15 min",
    focus: "Retorno de alta velocidade em sprint e reorientação ocular",
    materials: ["Bola", "batedor de longe"],
    overview: "Treinar o retorno rápido ao campo de defesa quando o time perde a posse de bola no ataque. O goleiro precisa correr de costas ou na transversal veloz para cobrir o gol desprotegido.",
    steps: [
      "Inicie o goleiro adiantado a 8-10 metros do gol (posição ativa de posse).",
      "O treinador grita 'CONTRA-ATAQUE!' e arremessa a bola para o batedor posicionado a 25 metros.",
      "O goleiro corre veloz na transversal de retorno voltando o foco ocular constantemente para a bola.",
      "Ao chegar na marcação de 1,5 metro da linha da meta, freie bruscamente, gire os quadris e arme a guarda.",
      "O batedor finaliza e o goleiro tenta a defesa de reflexo pós-sprint.",
      "Realize 8 repetições com intervalo para fôlego. Repita 3 séries."
    ],
    attention: "Girar e correr olhando apenas para as próprias redes cega o goleiro sobre a batida surpresa da intermediária.",
    coachTip: "Sua corrida deve ser diagonal-lateral (passadas abertas de futebol de areia) para manter os olhos 100% focados na bola durante todo o trajeto de volta.",
    variation: "Coloque mais batedores na intermediária nas pontas. O goleiro precisa identificar qual receberá o passe e ajustar o ponto final da frenagem."
  },
  {
    title: "Posição para Chutes de Fora da Área — Adiantar Corretamente",
    icon: "🎯", difficulty: "Intermediário", duration: "10 min",
    focus: "Cobertura de gol ampliada e reação rápida",
    materials: ["Bolas", "finalizador na marca de 20-25 metros"],
    overview: "Construir a confiança do goleiro em jogar ligeiramente adiantado para disparos de longa distância. O adiantamento correto reduz ângulos sem oferecer risco de cobertura fácil.",
    steps: [
      "O finalizador posiciona a bola a 22 metros do gol.",
      "O goleiro avança fixando-se exatamente de 1,5 a 2 metros à frente da linha alinhando-se com a bola.",
      "Mantenha a base de prontidão flexível com os joelhos em torno de 110 graus de flexão.",
      "O batedor chuta forte visando as traves.",
      "O goleiro lê a trajetória e executa a queda lateral firme ou encaixe central.",
      "Faça 10 finalizações por rodada. Repita 3 séries."
    ],
    attention: "Não passe da marca de 2,5 metros. Avançar excessivamente para chutes de longe aumenta de forma crítica a sua vulnerabilidade a lobs de precisão.",
    coachTip: "Use uma fita adesiva amarela colocada no campo para fixar a marca limite de 1,8m nos treinos das primeiras semanas do mês.",
    variation: "O batedor alterna chutes rápidos rasantes de força com tentativas suaves de cobertura. O goleiro decide se avança com a meta ou se recua."
  },
  {
    title: "Triângulo de Posicionamento — Bola, Gol e Goleiro",
    icon: "📐", difficulty: "Iniciante", duration: "15 min",
    focus: "Visualização geométrica tática e posicionamento de bissetriz",
    materials: ["Barbantes longos (15 metros)", "cones e bola"],
    overview: "Método educativo visual que utiliza fios de barbante amarrados nas traves para desenhar no campo o triângulo geométrico de gol e demonstrar na prática o ponto ideal de defesa.",
    steps: [
      "Amarre duas passagens de barbante: uma em cada poste do gol, esticando até encontrar a bola em qualquer parte da intermediária.",
      "Esse triângulo delimita a única área de gol de que a bola dispõe para entrar.",
      "O goleiro se move até o exato meio do triângulo (linha de bissetriz de ângulo).",
      "Mostre visualmente de trás como o corpo do goleiro agora cobre a maior parcela dessas bordas simuladas.",
      "Mova a bola de cone e mude os fios. O goleiro reajusta-se.",
      "Realize 10 demonstrações cinéticas estáticas. Duração de 15 minutos."
    ],
    attention: "Esse exercício é estático-educativo. O objetivo principal é consolidar a consciência posicional do atleta, não testar agilidade física extrema.",
    coachTip: "Peça para o goleiro desenhar o triângulo no quadro tático após o treino para confirmar se a lógica visual foi internalizada.",
    variation: "Retire os fios de barbante e peça para o goleiro apontar com os braços onde estariam as cordas imaginárias, desafiando a sua capacidade cognitiva."
  },
  {
    title: "Posição de Dois Passos — Ajuste Rápido sem Crossover",
    icon: "👟", difficulty: "Iniciante", duration: "10 min",
    focus: "Mecânica lateral fluida de pés e reajuste sem desequilíbrio",
    materials: ["Bola e cones de movimentação lateral"],
    overview: "Treinar o deslocamento lateral curto e seguro utilizando passadas de shuffle paralelas (dois passos curtos) sem cruzar os pés, garantindo a prontidão para o chute.",
    steps: [
      "O goleiro inicia no centro do gol. O treinador rola a bola lentamente para a lateral (1 a 1,5 metros lateral).",
      "O goleiro desloca-se de lado fazendo dois passos coordenados paralelos (shuffle) sem cruzar o calcanhar.",
      "O pé do lado do movimento inicia abrindo a base; o pé oposto fecha sem colidir.",
      "Finalize assim que o goleiro firmar o pé de apoio lateral com o corpo bem voltado para a frente.",
      "Faça 10 repetições de cada lado. Repita 3 séries."
    ],
    attention: "Cruzar as pernas (crossover) em distâncias inferiores a 2 metros te deixará sem apoio de solo e desequilibrado se o adversário chutar na trave oposta.",
    coachTip: "O calcanhar nunca deve bater no outro pé. Mantenha a distância mínima de segurança para garantir a estabilidade horizontal de pernas.",
    variation: "Se o treinador rolar a bola a mais de 3 metros, o goleiro está liberado para usar a corrida convencional seguida da passada de frenagem paralela."
  },
  {
    title: "Posição para Bola Parada Lateral — Falta Coberta",
    icon: "🧱", difficulty: "Intermediário", duration: "12 min",
    focus: "Priorização espacial defensiva e balanceamento de gols",
    materials: ["Bolas", "barreira curta", "batedor lateral"],
    overview: "Calibrar o posicionamento para tiros livres indiretos e diretos batidos das margens do campo que podem se converter em chutes diretos ou cruzamentos.",
    steps: [
      "Posicione a falta a 20 metros da lateral com ângulo agudo para o gol.",
      "Monte uma mini barreira com 2 jogadores cobrindo a trave próxima.",
      "O goleiro posiciona-se em torno de 1,2 metros fora da linha do no central-segundo poste.",
      "A postura corporal do goleiro deve estar voltada 45 graus para o cobrador para abranger zagueiros e gol.",
      "A batida é executada rasante ou flutuando.",
      "Execute 10 batidas por canto. Repita 3 séries."
    ],
    attention: "Não foque apenas em um cenário. Um goleiro muito focado no cruzamento aberto se tornará presa fácil de chutes diretos rasteiros de curvas rasas.",
    coachTip: "Se a falta for muito próxima (menos de 18m), sua prioridade é o chute direto. Acima de 18m, prepare ligeiramente o salto para interceptar de soco a bola cruzada.",
    variation: "O cobrador varia livremente entre bola cruzada no bolo da área e batidas diretas surpresa com o peito do pé."
  },
  {
    title: "Leitura de Posição do Companheiro — Onde Está a Defesa",
    icon: "🗣️", difficulty: "Avançado", duration: "12 min",
    focus: "Compensação de vazios táticos e entrosamento verbal",
    materials: ["3 defensores", "2 atacantes com bola"],
    overview: "Treinar a capacidade do goleiro de ler a posição dos seus zagueiros de linha e ajustar o seu posicionamento compensando a área que a defesa não conseguiu estancar.",
    steps: [
      "Configure uma situação de ataque-defesa. Os atacantes tocam e tentam furar a linha rasteira.",
      "Se o zagueiro de linha fecha a trave esquerda, o goleiro desloca-se ligeiramente para cobrir a trave direita.",
      "Se o zagueiro for vencido em drible rasteiro, o goleiro inicia a saída imediata de cobertura e grita o nome do companheiro.",
      "O goleiro monitora o espaço livre e comunica instruções claras ('FECHA O CENTRO!', 'COBRE A ESQUERDA!').",
      "Execute 5 minutos de ação defensiva fluida. Faça 3 turnos inteiros."
    ],
    attention: "Evite apenas gritar sem se mover de forma coordenada. O ajuste do posicionamento deve acontecer paralelamente às correções verbais da zaga.",
    coachTip: "Entenda onde o buraco defensivo está abrindo antes do atacante receber a bola. A compensação proativa previne 90% das falhas críticas.",
    variation: "Um defensor é instruído pelo treinador a abandonar a marcação de propósito para testar a agilidade de leitura e cobertura tática do goleiro."
  },
  {
    title: "Posição Inicial de Jogo — Ajustar Conforme o Cenário",
    icon: "🌐", difficulty: "Intermediário", duration: "10 min",
    focus: "Mudança dinâmica posicional baseada na posse de bola",
    materials: ["Colegas de linha e bola de jogo"],
    overview: "Treinar os posicionamentos de apoio do goleiro moderno durante a transição de fases do jogo: quando o seu time ataca alto, quando defende ou reconstrói.",
    steps: [
      "O treinador grita comandos como 'POSSE ALTA', 'MÉDIA' ou 'DEFENDE'.",
      "Se gritar 'POSSE ALTA', o goleiro sai da grande área e se posta a 10-12 metros como suporte de zaga.",
      "Se gritar 'DEFENDE', o goleiro recua de forma fluida à linha de 1,5 metro da meta e arma a prontidão.",
      "O treinador joga um balão longo surpresa para testar se o goleiro cumpre os limites de segurança posicional.",
      "Faça 12 movimentações de cenários de jogo. Repita 3 séries."
    ],
    attention: "Não permaneça preguiçosamente parado embaixo das traves o jogo todo. A apatia tática isola você das coberturas da zaga moderna.",
    coachTip: "Sua função tática hoje é ser o 11º jogador de campo na construção. Mantenha os seus pés sempre sincronizados com a altura de posse do seu time.",
    variation: "O treinador aponta posições com bandeiras mudando o rumo da jogada a cada 10 segundos para testar a resistência pós-deslocamento."
  },
  {
    title: "Posição de Recepção do Recuo — Como Receber o Passe do Zagueiro",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Abertura de ângulo de passe e domínio lateral do pé",
    materials: ["Zagueiro batedor", "bola"],
    overview: "Ensinar o goleiro a posicionar seu corpo e pés fora da direção do gol ao receber passes recuados dos zagueiros, mitigando riscos de gols contra por falha de domínio.",
    steps: [
      "O zagueiro de linha prepara o recuo de bola a 20 metros de distância.",
      "O goleiro desloca-se para a diagonal (fora da linha das traves no gol) ampliando o campo de passe para o zagueiro.",
      "Receba de lado para o campo com o corpo semi-aberto (olhando para a grande área e o zagueiro simultaneamente).",
      "Controle a bola com o pé mais distante da pressão e faça a distribuição segura para as laterais em até 3 segundos.",
      "Execute 10 recuos por série de treino. Repita 3 séries."
    ],
    attention: "Nunca espere pelo recuo de bola parado exatamente no meio do seu próprio gol de frente direta. Qualquer falha mecânica rasteira enviará a bola às suas redes.",
    coachTip: "Abra sempre na diagonal lateral do gol de modo a disponibilizar suporte e manter a bola longe da boca do gol em caso de surpresas.",
    variation: "O batedor aumenta gradualmente a força do passe rasteiro de recuo e um atacante corre ativamente simulando pressão para encurtar o tempo do goleiro."
  },
  {
    title: "Posição Durante o Pênalti do Adversário — Antes da Cobrança",
    icon: "🧠", difficulty: "Intermediário", duration: "10 min",
    focus: "Estabilização emocional, rotina tátil e envergadura visual",
    materials: ["Bola na marca penal", "cobrador ativo"],
    overview: "Exercitar a imposição tática e corporal do goleiro antes da cobrança penal, alinhando a rotina de traves com a postura neutra de quadril.",
    steps: [
      "O cobrador ajeita a bola. O goleiro realiza sua rotina: toca na trave esquerda, corre e toca na direita, estabelecendo seu espaço.",
      "Posicione-se exatamente no meio do gol mantendo as pontas dos pés tocando a cal da linha de meta.",
      "Abra os braços estendidos e execute 3 batidas fortes de luvas para aumentar a sua envergadura visual percebida.",
      "Fixe os olhos nos quadris e no pé de apoio do batedor inimigo com o corpo semi-flexionado.",
      "Mantenha a imobilidade completa até a batida real.",
      "Dobre o foco com 10 sequências por treino tático de goleiro."
    ],
    attention: "Evite fazer movimentos bruscos ou pular para os cantos cedo demais. Goleiros ansiosos dão pistas fáceis de batidas no córner oposto.",
    coachTip: "Sua rotina deve durar de 3 a 5 segundos de foco absoluto. Tocar os postes cria segurança sinestésica da sua meta sem precisar desviar os olhos da marca.",
    variation: "O batedor tenta simular as batidas em câmera lenta antes de cobrar para avaliar se a postura neutra do goleiro resiste aos truques mentais."
  },
  {
    title: "Posicionamento em Jogo Reduzido — Aplicação Real",
    icon: "⚽", difficulty: "Avançado", duration: "25 min",
    focus: "Mapeamento competitivo dinâmico e tomada de decisão tática",
    materials: ["Colegas em jogo 3x3", "gols normais"],
    overview: "Integrar todos os fundamentos de adiantamento, recuo e bissetriz em situação real competitiva reduzida com alta circulação física na boca da área.",
    steps: [
      "Monte um treino coletivo de 3x3 em quadrante de área (campo médio-curto).",
      "O goleiro joga livre de forma autônoma sem pausas de orientação do treinador.",
      "O treinador analisa o posicionamento com uma ficha de estatística (erros de bissetriz, lobs sofridos, saídas corretas).",
      "Em cada parada natural, faça rodadas de 30 segundos de feedback dinâmico focado no posicionamento defensivo.",
      "Jogue 3 rodadas de 7 minutos cada. Alterne goleiros."
    ],
    attention: "O erro em jogos simulados curtos é normal. Foque em corrigir as tomadas de decisões e o aprendizado progressivo de onde pisar no cal.",
    coachTip: "Preste atenção no zagueiro central. Quando ele focar na batida, seu corpo deve estar imediatamente assentado no ângulo da bissetriz de chute.",
    variation: "Se o treinador notar erro de posicionamento grave no lance ativo, ele apita, congela a jogada de todos e corrige o posicionamento do goleiro na hora."
  },
  {
    title: "Posição para Chute Dentro da Área Pequena",
    icon: "🥅", difficulty: "Avançado", duration: "12 min",
    focus: "Abafamento hiper-rápido de espaço sob perigo curto",
    materials: ["Bola", "finalizador posicionado a 5 metros do gol"],
    overview: "Calibrar o corpo e as passadas curtas quando o atacante recebe livre no quadrado pequeno (área pequena), exigindo ação drástica de abafamento e redução extrema de ângulos.",
    steps: [
      "O finalizador posiciona-se a 5 metros da meta com a bola dominada.",
      "O goleiro avança de 1 a 1,5 metros agressivamente diminuindo a área visível do gol.",
      "Adote a postura de 'bloqueio corporal' (pé firme de apoio, joelho de solo curvado, tronco amplo e mãos abertas na altura dos quadris).",
      "A batida é desferida cruzada ou reta de chute curto.",
      "O goleiro estica-se retendo ou desviando com toque reflexo.",
      "Faça 10 finalizações ultra rápidas. Repita 3 séries."
    ],
    attention: "Não salte ou mergulhe cedo demais no solo rasteiro. O chute curto exige estabilidade ortostática até a fração final de centésimo do pé do batedor.",
    coachTip: "A proximidade física reduz as chances de mira do chute. Ofereça a maior quantidade possível de corpo físico no abafamento encurtando a meta.",
    variation: "O finalizador recebe passes rasteiros adicionais de um pivô na linha de fundo, forçando deslocamento lateral rápido antes do bloqueio curto."
  },
  {
    title: "Posição na Lateral — Ajuste para Cruzamento Fechado",
    icon: "📐", difficulty: "Intermediário", duration: "10 min",
    focus: "Mapeamento de poste de partida de fundo e cobertura rasteira",
    materials: ["Cruzador na linha de fundo", "bola"],
    overview: "Treinar o ajuste do goleiro quando a bola está com o ponta na linha de fundo lateral na margem, onde o cruzamento rasteiro ou o chute direto curto de curva são iminentes.",
    steps: [
      "O atacante posiciona-se na linha de fundo na intersecção da grande área.",
      "O goleiro recua e posiciona-se quase encostado no poste da bola (trave próxima).",
      "Sua base clássica deve estar virada lateralmente para o atacante, mas com o braço contrário cobrindo a lacuna aérea central.",
      "Ao ver o passe rasteiro ou o cruzamento rasante fechado, intercepte diretamente de sola ou joelho baixo.",
      "Execute 8 repetições de cada poste. Repita 3 séries completas."
    ],
    attention: "Não abandone a trave próxima abrindo as canelas antes do toque do atacante. Goleiros que caem antes abrem frestas de gol fáceis rente ao poste.",
    coachTip: "Mantenha o calcanhar a cerca de 15 centímetros do poste de partida. Isso garante cobertura física total e impede que a bola cruze a trave diretamente.",
    variation: "O cruzador alterna batidas de calcanhar diretas em curva no gol com passes em diagonal para o pivô central finalizador."
  },
  {
    title: "Espelho de Posição — Goleiro Avalia Colega",
    icon: "👥", difficulty: "Intermediário", duration: "12 min",
    focus: "Aprendizado visual vicário baseado em feedback analítico",
    materials: ["Dois goleiros", "finalizador com bola"],
    overview: "Exercício focado na observação mútua onde o goleiro descansando atua como analista técnico anotando os erros de posicionamento do companheiro no gol.",
    steps: [
      "Goleiro A assume o gol sob chutes diversos. Goleiro B posiciona-se atrás do gol com pasta de anotações.",
      "Após cada chute, o Goleiro B anota se o colega fechou o ângulo corretamente na bissetriz.",
      "Ao final de 10 chutes, faça uma mesa-redonda tática de 1 minuto dirigida pelo treinador.",
      "Alterne as funções: Goleiro B vai para o gol; Goleiro A avalia de fora.",
      "Realize duas rodadas inteiras por goleiro em 12 minutos totais."
    ],
    attention: "O feedback deve ser educativamente analítico e específico ('deslocou 20cm a mais no poste direito'), evitando comentários vagos ou meras piadas de linha.",
    coachTip: "Avaliar o erro alheio é uma das maneiras mais eficientes de fixar a teoria física de bissetriz de canais no seu próprio mapa de cérebro.",
    variation: "Adicione um terceiro goleiro nas laterais do gol marcando os mesmos lances de ângulos de vista cruzados diferentes."
  },
  {
    title: "Posição em Escanteio Aberto — Cobrança que Curva para Dentro",
    icon: "🚩", difficulty: "Avançado", duration: "12 min",
    focus: "Mapeamento tático aéreo e cálculo de trajetórias com curvas",
    materials: ["Fitas adesivas", "cobrador com efeito de rosca"],
    overview: "Treinar o posicionamento para escanteios abertos com rotação interna em curva para dentro do gol, onde o tempo de aproximação exige recuo e firmeza no salto.",
    steps: [
      "O batedor cobra o escanteio gerando curva interna em direção ao gol.",
      "O goleiro inicia o posicionamento a 1,5 metro da linha da meta, levemente inclinado para o segundo poste.",
      "Ao identificar que a rotação da bola converge para o centro, dê passos reversos de reajuste curto para enquadrar a trave.",
      "Salte no tempo certo com o joelho erguido para a proteção e segure firme a bola no ponto mais alto da trajetória.",
      "Efetue 10 escanteios fechados por bateria. Repita 3 séries."
    ],
    attention: "Não inicie adiantado demais contra cobranças com curva para dentro; a bola pode encobri-lo ou forçar quedas desequilibradas em cima da linha.",
    coachTip: "Partir ligeiramente recuado permite que você corra de frente para pegar a bola, garantindo muito mais estabilidade e impulsão vertical.",
    variation: "Adicione atacantes correndo ativamente na pequena área simulando bloqueios físicos e dificultando o posicionamento do salto."
  },
  {
    title: "Posição ao Receber Falta — Comunicar e Organizar",
    icon: "🧱", difficulty: "Avançado", duration: "15 min",
    focus: "Liderança de posicionamento de barreira de zaga",
    materials: ["Bola na intermediária", "colegas para a barreira de jogo"],
    overview: "Exercitar a tomada de decisão em tempo real do goleiro na estruturação das barreiras em faltas perigosas rasteiras ou aéreas na intermediária de campo.",
    steps: [
      "O treinador apita falta perigosa e ativa o cronômetro de 20 segundos.",
      "O goleiro corre ativamente para o primeiro poste, estica o braço ladeando e direciona o zagueiro piloto da barreira.",
      "Aponte precisamente onde colocar a perna de sustentação do bloco de barreira de modo a cobrir a trave curta.",
      "Após finalizar o fechamento, reposicione-se com velocidade no seu lado descoberto das traves.",
      "O batedor finaliza logo ao expirar dos segundos do treinador.",
      "Realize 8 montagens e batidas por treino de jogo livre."
    ],
    attention: "Não fique calado delegando as decisões aos colegas de campo. A barreira é sua ferramenta principal de proteção tática e a voz de comando inicia com você.",
    coachTip: "Sua meta deve estar estruturada em 15 segundos. Isso deixa 5 segundos vitais para acalmar a mente e focar na batida de bola que está por vir.",
    variation: "Reduza o tempo disponível para organizar e fechar a barreira para apenas 12 segundos estimulando as tomadas rápidas de decisões na intermediária."
  },
  {
    title: "Visão Periférica — Ler o Campo sem Virar a Cabeça",
    icon: "👁️", difficulty: "Intermediário", duration: "10 min",
    focus: "Mapeamento visual amplo e acompanhamento furtivo de atacantes",
    materials: ["Placas coloridas nas margens laterais da grande área"],
    overview: "Treinar a capacidade de manter o foco visual primário na bola frontal, enquanto monitora atacantes adicionais nas pontas através da visão útil de periferia.",
    steps: [
      "O batedor posicionado frontal conduz a bola a 18 metros do gol.",
      "O treinador ergue placas coloridas alternadas nas laterais de campo a 45 graus do goleiro.",
      "O goleiro fixa os olhos na bola frontal, mas anuncia verbalmente a cor erguida nas laterais ('VERDE!', 'AZUL!').",
      "Imediatamente ao gritar, o batedor chuta frontal e o goleiro deve defender mantendo o equilíbrio.",
      "Faça 10 disparos coordenados com placas em cores. Repita 3 séries."
    ],
    attention: "Não vire o pescoço ou o tronco para ler as placas. O objetivo do treino é justamente expandir os limites da visão ocular útil marginal de apoio.",
    coachTip: "Saber onde os atacantes de ponta estão furtivamente posicionados na intermediária sem desviar as pupilas da bola previne as piores surpresas rasas de passe.",
    variation: "Em vez de placas, um colega faz movimentos furtivos de infiltração nas pontas para testar se o goleiro lê o traçado defensivo em tempo real."
  },
  {
    title: "Posição no Lateral — Tiro de Meta e Reposição",
    icon: "⚽", difficulty: "Iniciante", duration: "10 min",
    focus: "Reposicionamento rápido pós-chute e reativação de postura",
    materials: ["Bolas de jogo", "marcas e colega receptor"],
    overview: "Treinar o goleiro a reposicionar-se taticamente logo após cobrar o tiro de meta rasteiro ou longo, mantendo a prontidão para contra-ataques rápidos.",
    steps: [
      "O goleiro ajeita a bola e faz a cobrança lateral ou tiro de meta longo para o meio campo.",
      "Não fique olhando o trajeto da bola. Corra de imediato para a marcação de 1,5 metro central.",
      "Gire o tronco de frente ao campo e arme as mãos de prontidão de guarda de gol.",
      "O treinador capta uma bola simulada de rebote aéreo e chuta direto no arco para testar o reajuste.",
      "Efetue 10 chutes pós-cobrança rasteira. Repita 3 séries."
    ],
    attention: "Não adote posturas relaxadas ou desleixadas pós-tiro de meta. Perdas rápidas de posse no centro geram gols rápidos de cobertura por goleiro displicente.",
    coachTip: "O lema fundamental: 'A batida termina apenas quando o meu corpo pousar ereto e pronto na linha bissetriz central de defesa'.",
    variation: "Um defensor inimigo intercepta propositalmente a reposição e dispara contra o goleiro tentando finalizar rasteiro antes do acerto de traves."
  },
  {
    title: "Posição de Jogo com Bola nos Pés — Goleiro como 11º",
    icon: "👟", difficulty: "Intermediário", duration: "12 min",
    focus: "Mapeamento tático ativo e construção de jogadas curtas",
    materials: ["Bola de treino", "mini cones e batedores"],
    overview: "Treinar o goleiro a jogar com segurança fora da grande área fornecendo opção aberta de apoio ao zagueiro sob pressão, agindo na posse ativa como líbero.",
    steps: [
      "Inicie a zaga trocando passes lentos na linha defensiva intermediária.",
      "O goleiro posiciona-se fora da grande área a 14-16 metros de distância do gol fornecendo suporte tático rasteiro.",
      "Receba o passe de primeira, troque de perna e faça passes precisos para as pontas.",
      "Se notar o roubo de bola no meio campo, recue nas transversais rápidas com passos de shuffle.",
      "A batida é cobrada rasteira para calibrar as posições pós-passe.",
      "Revezar o jogo 10 vezes consecutivas de passes. Repita 3 séries."
    ],
    attention: "Não recue para debaixo do travessão ao receber a bola. Permanecer estático nas redes limita as opções de passe e atrai a marcação adversária.",
    coachTip: "Mantenha o posicionamento limite seguro de 15 metros. Ficar muito à frente do semicírculo de área exige velocidade extrema de retorno em gols contra de lob.",
    variation: "Adicione atacantes que correm ativamente pressionando o domínio de pé do goleiro para exigir velocidade de raciocínio de passe."
  },
  {
    title: "Posição para Chute Cruzado — Fechar o Canto Longe",
    icon: "🥅", difficulty: "Intermediário", duration: "10 min",
    focus: "Balanceamento corporal e cobertura estendida de canto inferior",
    materials: ["Bola", "cones a 45 graus à direita"],
    overview: "Treinar o goleiro a posicionar seu tronco levemente deslocado de forma a otimizar a cobertura de disparos diagonais cruzados que miram a trave oposta rasteira.",
    steps: [
      "O finalizador posiciona a bola na diagonal da área direita a 14 metros do gol.",
      "O goleiro avança na bissetriz ajustando o corpo ligeiramente para cobrir a trave próxima com as pernas bases.",
      "Mantenha o braço e a perna do lado contrário prontos para saltos estendidos de alcance à trave oposta longe.",
      "O batedor bate chapado mirando com curva o canto esquerdo rasteiro do gol.",
      "O goleiro salta de impulsão horizontal executando o toque de desvio de linha.",
      "Faça 8 disparos de cada diagonal. Repita 3 séries."
    ],
    attention: "Não deite no chão ou caia para a trave próxima por puro pânico antecipado. Confie no seu posicionamento inicial clássico para estancar a diagonal.",
    coachTip: "Manter as mãos levemente mais espalhadas e baixas ajuda nas quedas cruzadas rápidas de sola que exigem extensão física máxima do quadril.",
    variation: "O batedor alterna finalizações rápidas cruzadas baixas com chutes retos rente à trave próxima do goleiro cobrindo ambos os cantos."
  },
  {
    title: "Posicionamento com Pressão — Atacante Perseguindo",
    icon: "🥵", difficulty: "Avançado", duration: "15 min",
    focus: "Concentração mental sob fadiga mecânica e estabilidade",
    materials: ["Bolas e atacante perseguindo"],
    overview: "Treino em alta intensidade focado no goleiro que recebe recuo de bola rasteiro sob corrida ativa de atacante, simulando o perigo de posse de gol moderno.",
    steps: [
      "O goleiro segura um passe aéreo frontal curto sob o gol.",
      "Imediatamente rola de gancho para o pivô zagueiro, que devolve rasteiro ríspido aos seus pés.",
      "Um atacante com colete corre em sprint em sua direção tentando interceptar a posse de pé.",
      "O goleiro move-se de lado, domina rápido fora da boca do gol e limpa em passe longo de pé esquerdo.",
      "Efetue 8 saídas completas por bloco de treino de goleiro.",
      "Faça 3 séries com intervalo para repouso muscular."
    ],
    attention: "Não recue para dentro da sua própria meta carregando a bola de costas. Mantenha os quadris firmes lateralizados e afaste se notar perigo real.",
    coachTip: "Sua estabilidade de pé é o seu porto seguro. Domine a bola com calma mantendo-a a cerca de 30 centímetros dos seus dentes de chute.",
    variation: "Se notar que o atacante fechará o passe rasteiro, o goleiro dá um toque de calcanhar sutil fugindo do carrinho e recomeça o jogo central."
  },
  {
    title: "Posição de Guarda para Chute Iminente",
    icon: "🧘", difficulty: "Avançado", duration: "12 min",
    focus: "Mecânica ideal de joelhos e ativação de panturrilhas",
    materials: ["Bola de treino e finalizador de área"],
    overview: "Afinar os ângulos de flexão muscular de joelhos e quadril na posição final de prontidão logo antes do chute do adversário, reduzindo o tempo de impulsão lateral.",
    steps: [
      "O batedor ameaça chutar de forma estática com o pé para trás a 12 metros.",
      "O treinador corrige a postura visual da base do goleiro: joelhos de 95 a 105 graus, peito levemente inclinado a 15 graus para frente.",
      "As mãos devem estar logo abaixo da linha dos quadris com as palmas abertas viradas de frente à bola.",
      "Ao apito, o batedor executa o chute real rasteiro lateralmente.",
      "O goleiro decola usando a impulsão de panturrilhas e sola das traves.",
      "Execute 12 repetições com correções de perfil. Repita 3 séries."
    ],
    attention: "Não dobre excessivamente as costas para baixo ou erga as mãos na altura dos olhos de forma defensiva inútil. Isso drena a sua velocidade lateral.",
    coachTip: "A flexão ideal de joelhos e sola absorve o impacto do solo e redistribui a energia elástica cinética nos saltos de queda de alto rendimento.",
    variation: "Assuma a guarda sem avisos do treinador após passadas rápidas laterais em zigue-zague ao redor de cones centrais."
  },
  {
    title: "Posição após a Defesa — Nunca Ficar Deitado",
    icon: "⚡", difficulty: "Avançado", duration: "15 min",
    focus: "Reativação imediata cinestésica e resistência muscular",
    materials: ["Bolas e assistentes rebatedores"],
    overview: "Formar a disciplina mental e motora do goleiro em reerguer-se imediatamente pós-queda e assumir nova prontidão tática contra possíveis rebotes de área.",
    steps: [
      "O goleiro executa uma queda lateral firme em Chute 1 e desvia a bola para o campo.",
      "Grite a contagem de tempo: 'UM, DOIS!' — o goleiro deve levantar de sola em menos de 1,8 segundos.",
      "Assuma imediatamente a nova posição de prontidão de frente ao reboteiro rasteiro.",
      "O assistente 2 chuta a segunda de forma ríspida visando as traves opostas.",
      "O goleiro tenta nova defesa de queda central ou lateral segura.",
      "Faça 8 pares de chutes por rodada. Repita 4 séries inteiras."
    ],
    attention: "Não fique parado no chão lamentando a queda ou relaxando com o corpo estendido. Gols simples de rebote são fáceis de converter se você for passivo.",
    coachTip: "Utilize o impulso rotativo das pernas e o apoio firme com a mão de trave de solo para decolar do chão rapidamente no levantamento de solo.",
    variation: "O treinador não avisa quando o chute do rebote virá — chuta na hora que notar que o goleiro tocou as canelas no chão pós-lance 1."
  },
  {
    title: "Posição nos Pés — Aberto, Fechado ou Diagonal",
    icon: "👟", difficulty: "Iniciante", duration: "10 min",
    focus: "Diferenciação de bases de pernas baseadas nas situações",
    materials: ["Cones coloridos e bola para chute de marcas"],
    overview: "Ensinar o goleiro a adotar bases de pés diferenciadas dependendo do lance: base aberta frontal, base fechada de handebol no 1x1 ou base em diagonal.",
    steps: [
      "Demonstre as 3 bases principais dos pés de acordo com o cenário tático de jogo.",
      "Base Aberta: pés paralelos amplos para disputas clássicas a média distância.",
      "Base Fechada: pés alinhados de calcanhar com joelhos juntos para abafamento curto.",
      "Base Diagonal: um pé ligeiramente recuado para transições rápidas de cruzamentos.",
      "O treinador grita o cenário e o goleiro adota a base correspondente com velocidade de pé.",
      "Execute 15 repetições mistas por rodada. Repita 3 séries."
    ],
    attention: "Não adote a mesma e única base universal de pés para todos os momentos de jogo. Cada cenário exige uma distribuição biomecânica específica.",
    coachTip: "A base diagonal facilita as corridas de costas em cruzamentos flutuados longos eliminando o risco de tropeçar no calcanhar próprio.",
    variation: "O goleiro escolhe a base por conta própria sem dica verbal. O treinador analisa a sua escolha após a conclusão da jogada rasteira."
  },
  {
    title: "Posicionamento Defensivo em Jogo Coletivo — Avaliação Final",
    icon: "📋", difficulty: "Avançado", duration: "25 min",
    focus: "Mapeamento competitivo tático completo em ambiente real",
    materials: ["Colegas em jogo 5x5", "ficha técnica de posições"],
    overview: "Teste final de campo onde todas as dinâmicas de posicionamento de bissetriz, recuo e bases são testadas em situação real coletiva com anotações pontuais de gráfico.",
    steps: [
      "Monte um jogo 5x5 em campo médio-reduzido respeitando todas as regras de cal de impedimento.",
      "O treinador fica posicionado logo atrás das traves do goleiro colhendo dados de eficiência tática.",
      "Avalie quantitativamente em cada lance se as posições e o recuo preventivo foram corretos.",
      "Forneça feedbacks específicos durante as pausas de reposição física das séries.",
      "Jogue 3 tempos completos de 8 minutos de duração. Alterne os goleiros."
    ],
    attention: "Não tente fazer correções pesadas sobre as canelas no meio da jogada fluida. Anote e use os intervalos táticos para instrução focada.",
    coachTip: "Sua análise comparativa mensal deve indicar evolução líquida no percentual de gols sofridos por falha de bissetriz de metas.",
    variation: "Grave toda a atividade de trás do gol e faça uma sessão posterior tática com o goleiro analisando os trechos difíceis no notebook."
  },
  {
    title: "Posição de Pressão Alta — Quando o Time Pressiona Longe",
    icon: "🏹", difficulty: "Avançado", duration: "12 min",
    focus: "Líbero posicional avançado de suporte de intermediária",
    materials: ["Bola de jogo de intermediária", "atacante veloz"],
    overview: "Treinar o goleiro a subir suas posições até a intermediária quando o time está abafando o ataque adversário em campo contrário, agindo como cobertura de passes longos.",
    steps: [
      "O time do batedor inicia o abafamento tático no limite do campo oposto.",
      "O goleiro avança de 25 a 30 metros ladeando a cal da grande área central de meta.",
      "Monitore os lançamentos de contra-ataques inimigos com a postura voltada para as frestas.",
      "Se notar o chute de cobertura direto do meio-campo, corra em sprint lateral paralelo cobrindo as traves.",
      "Execute 6 aproximações e recuos por bateria de jogo tático.",
      "Repita 3 séries com foco em velocidade vertical."
    ],
    attention: "Não suba de forma descuidada sem confirmar se o seu time realmente tem a estabilidade do passe de intermediária de jogo.",
    coachTip: "O círculo central do seu campo defensivo é o limite seguro recomendado para suporte como goleiro livre de frestas.",
    variation: "O adversário tenta de propósito o chute longo direto de cobertura do meio-campo assim que nota o adiantamento do goleiro."
  },
  {
    title: "Posição para Lançamento Longo — Sair ou Ficar",
    icon: "🚀", difficulty: "Avançado", duration: "12 min",
    focus: "Discernimento tático ágil e tomada de decisões em velocidade",
    materials: ["Bola", "cruzador de linha de meio-campo", "atacante de sprint"],
    overview: "Aprimorar a capacidade de análise do goleiro em decidir se sai para recolher balões longos enfiados nas costas do zagueiro ou se recua para o 1x1.",
    steps: [
      "O cruzador posiciona-se no círculo de meio-campo e lança longo e alto por trás da barreira defensiva.",
      "Um atacante arranca veloz visando dominar a bola e ficar de frente.",
      "O goleiro realiza a leitura tática do quique da bola e decide em 1 segundo: 'SOU MEU!' (sai correndo e chuta longe) ou 'FICO!' (recua ao ponto de parada).",
      "O treinador avalia se a escolha posicional foi a mais segura para o lance ativo.",
      "Efetue 10 tentativas alternadas por bloco de treino de goleiro. Repita 3 séries."
    ],
    attention: "Evite saídas hesitantes pela metade. Se der as passadas de saída, vá firme até colar o peito na bola. Se parar no caminho ficará desprotegido.",
    coachTip: "Se a bola quicar antes de o atacante tocá-la, a preferência física da jogada é sempre do goleiro em velocidade curta de saída.",
    variation: "Coloque dois atacantes em rota de cruzamento paralelos disputando o balão de ar para simular o caos dinâmico de jogo de areia."
  },
  {
    title: "Posição e Comunicação — Liderar a Defesa em Campo",
    icon: "🗣️", difficulty: "Avançado", duration: "15 min",
    focus: "Vocalização tática e instruções posicionais de metas",
    materials: ["Colegas defensores de linha", "bola de jogo"],
    overview: "Treino de goleiro focado em liderança verbal simultânea ao acerto posicional nas traves, instruindo os zagueiros sobre rombos abertos na linha de cobertura.",
    steps: [
      "Configure jogadas variadas onde o goleiro deve gritar comandos curtos e claros ('FECHA!', 'SAI!', 'COBRE A TRAVE!').",
      "Mantenha o foco ocular voltado à bola na intermediária ajustando seus shuffle paralelos laterais sem cessar os avisos.",
      "Os zagueiros devem obedecer estritamente às ordens verbais de cobertura do goleiro no lance.",
      "Avalie em rodadas de 5 minutos se o posicionamento geral da defesa melhorou com o comando vocal.",
      "Faça 3 rodadas com análises técnicas focadas pós-lance."
    ],
    attention: "Não fale bobagens ou de forma confusa. Suas instruções verbais ao time de linha de fundo devem ser precisas, curtas e categóricas.",
    coachTip: "Sua perspectiva visual ampla do jogo a partir da trave de fundo é privilegiada. Use a sua voz para antecipar desastres táticos na zaga central.",
    variation: "Somente o goleiro está autorizado a falar durante toda a sessão competitiva rasteira, cobrando ativamente o comportamento dos zagueiros."
  },
  {
    title: "Avaliar o Próprio Posicionamento — Autoconhecimento",
    icon: "📊", difficulty: "Avançado", duration: "15 min",
    focus: "Mapeamento de desenvolvimento e autoanálise de dados",
    materials: ["Registros anteriores", "notebook para análise técnica de vídeos"],
    overview: "Sessão analítica de campo dedicada a educar o goleiro a analisar seu próprio mapa de posicionamento, construindo autoconhecimento preventivo.",
    steps: [
      "Colha dados de imagem de trás do gol do treino anterior de posicionamento.",
      "O goleiro senta ao lado do treinador e aponta as suas próprias falhas de distância e bissetriz nos lances do vídeo.",
      "Trace planos de metas de correção física de canelas para o planejamento da próxima semana.",
      "Grave 10 novos lances com foco nessas falhas específicas pós-sessão.",
      "Compare a taxa líquida de acertos táticos das séries de ontem.",
      "Série analítica quinzenal recomendada de 15 minutos."
    ],
    attention: "Evite converter a autoanálise em pura autocrítica pessoal nociva. Foque na biomecânica das pernas e nos dados físicos de bissetriz de traves.",
    coachTip: "O progresso real de um goleiro moderno é construído na mente. Ver-se errando no vídeo acelera a maturação cerebral do atleta de metas.",
    variation: "O goleiro traz apontamentos escritos detalhados anotados em casa do seu próprio desempenho de metas de fim de semana."
  }
];
