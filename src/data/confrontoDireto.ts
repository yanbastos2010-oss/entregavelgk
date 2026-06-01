import { Dynamic } from './dynamics';

export const confrontoDiretoManualDynamics: Omit<Dynamic, 'id' | 'area'>[] = [
  {
    title: "1x1 Frontal Básico — Entender o Confronto",
    icon: "🔥", difficulty: "Iniciante", duration: "12 min",
    focus: "Ponto de parada ideal e postura tática no 1x1",
    materials: ["Bola", "1 atacante", "cones marcando zona de saída"],
    overview: "Introduzir o goleiro ao confronto 1x1 de forma progressiva e educativa, sem pressão de resultado. O 1x1 frontal é a situação mais comum e também a mais temida — um goleiro que não treinou esse confronto sistematicamente vai sempre tomar decisões instintivas erradas. O objetivo é aprender a lógica do confronto.",
    steps: [
      "O atacante parte de 25 metros com a bola, em velocidade moderada, em linha reta para o gol.",
      "O goleiro sai do gol assim que o atacante cruzar a marca de 20 metros — não espera chegar perto.",
      "O goleiro avança em direção ao atacante mantendo o corpo baixo, braços abertos e olhos fixos na bola — nunca no rosto do atacante.",
      "O goleiro para quando estiver a 4 a 5 metros do atacante. Esse é o 'ponto de parada' — nem mais perto nem mais longe.",
      "No ponto de parada, o goleiro congela: joelhos dobrados, pés à largura dos ombros, peso levemente à frente. Aguarda a decisão do atacante.",
      "Se o atacante chutar, o goleiro reage ao chute. Se o atacante tentar driblar, o goleiro acompanha o movimento da bola.",
      "Faça 10 repetições. Pause 1 minuto. Repita 3 séries. Analise cada repetição com o goleiro."
    ],
    attention: "O goleiro não pode continuar avançando após o ponto de parada. Avançar demais é o erro mais comum — o atacante toca a bola por cima e o gol fica aberto.",
    coachTip: "O ponto de parada a 4-5 metros é a distância em que o goleiro cobre o ângulo ao máximo sem ficar vulnerável ao lob (bola por cima). Essa referência deve virar instintiva.",
    variation: "O atacante parte de diferentes ângulos (centro, diagonal esquerda, diagonal direita). O goleiro ajusta a trajetória de saída conforme o ângulo de aproximação."
  },
  {
    title: "1x1 com Controle de Saída — Nem Cedo Nem Tarde",
    icon: "⏱️", difficulty: "Intermediário", duration: "12 min",
    focus: "Reconhecimento visual do gatilho de saída correta",
    materials: ["Bola", "1 atacante", "fita no chão marcando ponto de saída"],
    overview: "Treinar o timing correto da saída no 1x1 — o momento exato em que o goleiro deve sair do gol. Sair cedo demais dá tempo para o atacante encobrir. Sair tarde demais não fecha o ângulo. Existe uma janela de tempo ideal e este exercício treina o goleiro a reconhecê-la.",
    steps: [
      "Cole uma fita no chão marcando a 'linha de saída' a 18 metros do gol.",
      "O atacante conduz a bola em velocidade variada. O goleiro deve iniciar a saída EXATAMENTE quando o atacante cruzar a fita.",
      "Se o goleiro sair antes da fita: saiu cedo — o atacante tem tempo de cavar por cima.",
      "Se o goleiro sair depois da fita: saiu tarde — não fechará o ângulo a tempo.",
      "O treinador avalia: 'Cedo', 'Certo' ou 'Tarde' após cada repetição.",
      "Faça 12 repetições. Repita 3 séries. Registre quantos 'Certos' por série."
    ],
    attention: "A linha de saída a 18 metros é uma referência inicial para atacante em velocidade moderada. Para atacantes rápidos, sobe para 20m; para lentos, desce para 15m.",
    coachTip: "O timing correto vira instintivo com repetição. No início, use a fita como referência visual. Após 3 semanas, retire a fita e teste se mantém o tempo correto de memória.",
    variation: "O atacante varia a velocidade na mesma corrida — começa rápido, desacelera, acelera novamente. O goleiro ajusta o timing conforme a velocidade do momento."
  },
  {
    title: "1x1 com Chute Imediato — Sem Driblar",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Saída antecipada para passes profundos para chutes de primeira",
    materials: ["Bola", "1 finalizador", "marcação a 12 metros"],
    overview: "Treinar a defesa no 1x1 quando o atacante chuta imediatamente ao receber a bola, sem tentar o drible. Essa situação exige que o goleiro esteja bem posicionado antes do chute — não há tempo para ajuste. O posicionamento precede tudo. É o 1x1 mais comum em passes de profundidade de zagueiro.",
    steps: [
      "O finalizador recebe a bola a 12 metros do gol e chuta imediatamente — sem conduzir.",
      "O goleiro já deve estar em posição de saída (4-5 metros fora do gol, centralizado) antes de a bola chegar ao atacante.",
      "Ao ver o chute, o goleiro reage — mergulha, avança ou espera conforme a trajetória.",
      "O treinador recebe o feedback: o goleiro estava posicionado na linha certa antes da finalização?",
      "Faça 12 finalizações de diferentes posições. Repita 3 séries."
    ],
    attention: "Se o goleiro não saiu antes do passe ao finalizador, estará na posição errada para o chute de primeira. A saída antecipada é a chave do sucesso.",
    coachTip: "Ensine o goleiro a ler o passe em profundidade: quando a bola sai do pé do passador em direção ao atacante, o goleiro já inicia a saída. Essa leitura antecipada é ouro.",
    variation: "O finalizador pode conduzir 1 ou 2 toques antes de chutar. O goleiro não sabe se o chute será imediato ou com condução — precisa ler e adaptar."
  },
  {
    title: "1x1 com Drible para a Esquerda",
    icon: "⬅️", difficulty: "Intermediário", duration: "10 min",
    focus: "Deslocamento lateral em shuffle mantendo-se de frente",
    materials: ["Bola", "1 atacante habilidoso"],
    overview: "Treinar especificamente a defesa quando o atacante dribla para a esquerda do goleiro no confronto 1x1. Quando o drible acontece, o goleiro precisa acompanhar o movimento lateral da bola sem se comprometer ou se jogar antes da hora.",
    steps: [
      "O atacante conduz para o gol e, no ponto de confronto (4-5 metros), dribla para a esquerda do goleiro.",
      "O goleiro, ao ver o drible, não se joga — acompanha o movimento da bola com passos laterais rápidos para a sua direita.",
      "O goleiro mantém o corpo de frente para o atacante durante o acompanhamento — nunca vira de costas e nem cruza os pés.",
      "Ao ver o chute após o drible, o goleiro reage com o mergulho ou extensão para o lado da bola.",
      "Faça 10 dribles para a esquerda. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O erro mais perigoso é o goleiro se jogar para o lado errado durante o drible — o atacante passa pelo outro lado com gol aberto. Nunca se comprometer antes do chute.",
    coachTip: "Ensine o conceito de 'esperar o segundo movimento': o primeiro movimento do atacante (o drible) não determina a queda do goleiro. O segundo movimento (o chute) é o que importa.",
    variation: "O atacante combina dribles: vai para a esquerda e corta para a direita (double cut). O goleiro precisa acompanhar os dois movimentos sem perder o equilíbrio."
  },
  {
    title: "1x1 com Drible para a Direita",
    icon: "➡️", difficulty: "Intermediário", duration: "10 min",
    focus: "Mecânica de acompanhamento e transferência de peso para a esquerda",
    materials: ["Bola", "1 atacante habilidoso"],
    overview: "Treinar a defesa contra drible para o lado direito do goleiro. Assim como para a esquerda, o drible para a direita exige passos de shuffle rápidos e transferência de peso correta. Treinar ambos os lados desenvolve a simetria de defesa de 1x1.",
    steps: [
      "O atacante conduz para o gol e, no ponto de confronto, tenta o drible para a direita do goleiro.",
      "O goleiro acompanha o drible com passos laterais rápidos para a sua esquerda, mantendo os joelhos dobrados e o tronco de frente.",
      "O peso do corpo deve se transferir para a perna mais próxima do lado do drible durante o deslocamento.",
      "Ao ver o movimento de chute, o goleiro reage esticando-se ou mergulhando ao chão.",
      "Faça 10 dribles para a direita. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Muitos goleiros têm um lado mais lento no shuffle lateral. Identifique se o goleiro é menos eficiente no shuffle para a esquerda ou direita e dedique atenção extra.",
    coachTip: "O passo lateral correto durante o drible do atacante: pé do lado do drible abre primeiro, depois o outro fecha — sem crossover de pernas para manter o equilíbrio tático.",
    variation: "Alterne aleatoriamente: drible para a esquerda ou direita. O goleiro reage ao lado real do drible, simulando a incerteza do jogo real."
  },
  {
    title: "1x1 com Lob — Quando o Atacante Toca por Cima",
    icon: "🎈", difficulty: "Avançado", duration: "12 min",
    focus: "Giro rápido do centro de gravidade e recuo reverso",
    materials: ["Bola", "1 atacante com habilidade de lob"],
    overview: "Treinar a reação do goleiro quando o atacante tenta a cobertura (lob) no 1x1. O lob acontece se o goleiro se adiantar demais. Este exercício ensina a frear o corpo, girar e recuar em sprint para defender a bola aérea.",
    steps: [
      "O atacante conduz para o gol e, no ponto de confronto, chuta por cima do goleiro em um lob suave.",
      "O goleiro que se posiciona na distância correta (4-5 metros) deve ser capaz de frear, girar e correr em direção à linha do gol.",
      "Ao recuar, o goleiro tenta desviar a bola pela linha de fundo com a ponta dos dedos se não conseguir agarrar.",
      "O treinador avalia se a distância de parada de 4m foi respeitada e se o giro de corpo foi veloz.",
      "Faça 8 repetições. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Goleiro que se joga ou avança a menos de 3 metros do atacante fica totalmente vulnerável ao lob — a distância correta de 4 metros é a sua segurança.",
    coachTip: "Ensine a ler o pé do atacante: se o pé vai fundo por baixo da bola com movimento desacelerado para cima, é lob. Se o movimento é rápido e firme de trás para frente, é chute forte.",
    variation: "O atacante decide aleatoriamente no último instante entre chutar forte por baixo ou lobar. O goleiro deve ler o gesto técnico e agir de acordo."
  },
  {
    title: "1x1 em Diagonal — Atacante Vindo pelo Lado",
    icon: "↗️", difficulty: "Intermediário", duration: "12 min",
    focus: "Câmbio de ângulo em saída lateral e cobertura de primeiro poste",
    materials: ["Bola", "1 atacante", "cones marcando a diagonal"],
    overview: "Treinar o confronto 1x1 quando o atacante conduz a bola pela diagonal (ângulo de 45°). A diagonal muda o ângulo de cruzamento da bola, a trajetória da saída do goleiro e o modo de cobrir as traves, exigindo um treino focado.",
    steps: [
      "O atacante conduz a bola a partir de 30 metros pela diagonal direita em direção ao gol.",
      "O goleiro sai fechando o ângulo lateral: desloca-se ligeiramente na direção da bola ao invés de em linha reta central.",
      "O ponto de parada em diagonal na bissetriz deve ser mais próximo do primeiro poste — não no centro do gol.",
      "No ponto de parada, o goleiro cobre o canto de perto com o corpo e tem os braços esticados e prontos para o chute cruzado.",
      "Faça 8 repetições pela diagonal direita e 8 pela diagonal esquerda. Repita 3 séries."
    ],
    attention: "O erro comum na diagonal é o goleiro sair em linha reta para frente do centro do gol — isso deixa a trave de perto totalmente desprotegida.",
    coachTip: "Sempre se mova na bissetriz: a linha imaginária que vai da bola até o centro da meta. Na diagonal, essa linha passa pelo lado do goleiro e não pelo meio do gol.",
    variation: "O atacante conduz pela diagonal mas, antes de chutar, corta para o centro em velocidade. O goleiro deve fazer o shuffle veloz para se reajustar."
  },
  {
    title: "1x1 com Velocidade Máxima — Atacante em Sprint",
    icon: "🏃", difficulty: "Avançado", duration: "15 min",
    focus: "Saída antecipada agressiva para compensar inércia",
    materials: ["Bola", "1 atacante veloz"],
    overview: "Treinar o confronto no pior cenário: o atacante em velocidade máxima. O sprint do atacante exige uma reação extremamente veloz do goleiro para encurtar o tempo e o espaço de ação do chutador, aproveitando a inércia do drible.",
    steps: [
      "O atacante arranca em sprint de 35 metros com a bola dominada em direção ao gol.",
      "O goleiro inicia a saída mais cedo — quando o atacante ainda está a 25 metros do gol.",
      "O ponto de parada deve ser levemente mais recuado — 5 a 6 metros do atacante — para não ser driblado na velocidade de aproximação.",
      "Se o atacante tentar o drible, o goleiro deve ir agressivamente ao chão se a bola se afastar dos pés do velocista.",
      "Faça 10 repetições. Pausa de 1 minuto e 30 segundos. Repita 3 séries."
    ],
    attention: "Se o goleiro demorar um segundo para iniciar a saída contra atacantes em sprint, perderá o fechamento de ângulo por completo.",
    coachTip: "A velocidade do sprint reduz a capacidade do atacante de fazer fintas e cortes elaborados. Use isso taticamente: espere um chute direto e prepare a explosão de braços.",
    variation: "O atacante diminui o ritmo no meio do caminho para induzir o goleiro a sair cedo demais, voltando a correr. O goleiro treina a adaptação de tempo visual real."
  },
  {
    title: "1x1 com Dribble de Elastico — Finta Dupla",
    icon: "💫", difficulty: "Avançado", duration: "12 min",
    focus: "Estabilização ocular na bola e anulação de passes de corpo",
    materials: ["Bola", "1 atacante habilidoso"],
    overview: "Treinar a defesa contra fintas corporais e elásticos aplicados pelo atacante no 1x1. O elástico busca enganar os olhos do goleiro, movendo o quadril e o tronco para um lado e a bola para o outro.",
    steps: [
      "O atacante conduz e, no momento de confronto, tenta uma finta ou drible de elástico sobre o goleiro.",
      "O goleiro foca inteiramente na bola — ignora os ombros, o balanço de tronco do atacante e os pés.",
      "Durante o balanço do elástico, o goleiro se mantém firme na posição de prontidão sem cair na primeira finta.",
      "Apenas quando a bola se move e indica a rota de saída real, o goleiro se atira para agarrá-la.",
      "Faça 10 fintas por série. Repita 3 séries."
    ],
    attention: "Goleiro que segue os ombros ou o quadril do driblador se joga para o lado errado instantaneamente. Disciplina de olhar na bola é fundamental.",
    coachTip: "Use a instrução tática 'BOLA!': sempre grite isso para condicionar os goleiros a fixar seu foco óptico apenas na circunferência de jogo.",
    variation: "O atacante varia: realiza de fato a finta ou apenas chuta diretamente, testando se o goleiro está firme na leitura ocular neutra."
  },
  {
    title: "1x1 Sem Drible — Atacante Só Pode Chutar",
    icon: "🎯", difficulty: "Iniciante", duration: "10 min",
    focus: "Isolamento técnico da leitura do pé chutador",
    materials: ["Bola", "1 atacante", "cones"],
    overview: "Isolar a defesa do chute direto no 1x1, removendo a variável do drible. Isso permite que o goleiro trabalhe focado puramente na sua posição de parada, na leitura do pé de apoio e no tempo de reação do chute.",
    steps: [
      "O atacante conduz a bola até a marca de 8 metros e deve chutar diretamente ao gol — não é permitido o drible.",
      "O goleiro faz a saída tática controlada e para na bissetriz de ângulo.",
      "O goleiro lê a rotação de quadril, o pé e se posiciona para defender o chute rasteiro ou flutuado.",
      "O treinador analisa a mecânica do salto e se a base de prontidão estava equilibrada.",
      "Faça 12 chutes por goleiro. Repita 3 séries."
    ],
    attention: "Mesmo sem drible, o goleiro deve manter a postura agachada e atenta na linha de parada de 4 metros — evite relaxar porque sabe que virá um chute em vez de finta.",
    coachTip: "Sem a distração do drible lateral, o goleiro aprende a decifrar a trajetória da bola pelo ângulo em que o atacante finca o seu pé de apoio no solo.",
    variation: "Após 3 séries com chute isolado, libere o drible. O goleiro sentirá que a leitura mecânica do chute melhorou significativamente pelo treino isolado."
  },
  {
    title: "1x1 com Ataque Pelo Lado Cego",
    icon: "🙈", difficulty: "Intermediário", duration: "12 min",
    focus: "Tempo de reação acelerado e visão periférica tática",
    materials: ["Bola", "1 atacante", "obstáculo visual (cone ou goleiro oposto)"],
    overview: "Treinar o confronto quando o atacante surge pelo quadrante de menor visão do goleiro (atrás de um defensor ou lado oposto à circulação de bola), exigindo uma transição de foco extremamente ágil.",
    steps: [
      "O goleiro se posiciona voltado para a direita. Um cone alto é posto à esquerda para simular a obstrução de visão de um zagueiro.",
      "O atacante parte pelo lado esquerdo e corre por trás do cone.",
      "O treinador faz o passe para o atacante, que surge de trás do obstáculo e inicia o 1x1.",
      "O goleiro deve reagir imediatamente ao corte visual, saindo em sprint agressivo para encurtar a meta.",
      "Faça 8 repetições de cada lado. Repita 3 séries."
    ],
    attention: "O atraso visual é real. Sair de forma agressiva e firme é melhor do que recuar sob o desespero de ter perdido a visão inicial.",
    coachTip: "Pratique a rotação rápida do pescoço (varredura visual) para manter as referências do lado cego ativas antes da bola entrar em jogo.",
    variation: "Retire o cone. O atacante se aproxima de forma furtiva pelo ponto cego corporal. O goleiro deve monitorar e sair com base puramente na visão de periferia."
  },
  {
    title: "1x1 Após Cobrança de Falta Errada",
    icon: "⚠️", difficulty: "Intermediário", duration: "12 min",
    focus: "Reajuste imediato da postura tática após perda de posse",
    materials: ["Bola", "1 atacante", "posições de falta"],
    overview: "Simular o contra-ataque rápido rasteiro de 1x1 vindo de um rebote ou barreira que afasta um cruzamento em falta. O goleiro precisa resetar sua posição do escanteio/falta e correr para enfrentar o atacante que ficou cara a cara.",
    steps: [
      "O batedor bate a falta contra a barreira. A bola rebate e cai diretamente com o atacante de 1x1.",
      "O goleiro estava deslocado para a falta e precisa correr imediatamente ao centro do gol enquanto inicia a saída.",
      "O confronto acontece de forma improvisada, de modo que o goleiro se reposiciona em movimento e avança.",
      "O atacante tenta o drible ou chute e o goleiro faz o bloqueio de emergência.",
      "Faça 8 repetições com revezamento. Repita 3 séries."
    ],
    attention: "O goleiro não pode ficar parado lamentando o rebote — a leitura do rebote deve ser veloz e reflexa, com movimento imediato para encurtar o gol.",
    coachTip: "O reset mental é a chave. Ensine o goleiro a esquecer de onde a bola vinha e a focar no presente absoluto do segundo atacante livre.",
    variation: "O rebote vai para atacantes em lados diferentes a cada rodada. O goleiro precisa ler o movimento de ricochete do balão real."
  },
  {
    title: "1x1 com Segundo Atacante Chegando",
    icon: "👥", difficulty: "Avançado", duration: "15 min",
    focus: "Distribuição tática de ângulos e saída pela metade",
    materials: ["Bola", "2 atacantes em linha"],
    overview: "Treinar o confronto rasteiro ríspido quando um segundo atacante entra em cena como suporte paralelo. O goleiro enfrenta o atacante com a bola mas precisa se posicionar de forma a tapar o chute e interceptar possíveis passes.",
    steps: [
      "O atacante 1 conduz a bola centralizada, enquanto o atacante 2 avança lateralmente paralelo a 5 metros.",
      "O goleiro sai para enfrentar o atacante 1, usando uma pose de corpo angulada que cubra e dificulte o passe para o companheiro.",
      "Se o portador chutar, defende. Se o portador passar, o goleiro se joga em shuffle veloz na direção do segundo chutador.",
      "Faça 10 repetições. Pausa de 1 minuto e 30 segundos. Repita 3 séries."
    ],
    attention: "Evite ignorar o segundo atacante por completo, mas evite focar tanto no passe que abra um rombo na trave do portador principal.",
    coachTip: "Use a técnica 'saída pela metade': saia deslocando-se ligeiramente na direção do centro entre os dois jogadores, dividindo as probabilidades de gol com precisão.",
    variation: "Adicione um terceiro atacante (3x1). O goleiro aceita a desvantagem numérica extrema e foca em abafar o portador direto mais rápido."
  },
  {
    title: "1x1 com Bola Perdida pelo Zagueiro — Saída de Emergência",
    icon: "🚨", difficulty: "Avançado", duration: "12 min",
    focus: "Sprint máximo explosivo e tomada de tempo de emergência",
    materials: ["Bola", "1 zagueiro", "1 atacante"],
    overview: "Simular o erro defensivo onde o zagueiro perde a bola sob pressão na área pequena. O goleiro, que estava tranquilo no posicionamento normal de apoio, precisa iniciar uma saída em sprint furioso para salvar a jogada.",
    steps: [
      "O zagueiro conduz lento a 20 metros. O atacante se aproxima de costas e rouba a bola de forma limpa.",
      "No instante exato do roubo, o goleiro arranca em sprint máximo para a bola, sem hesitar.",
      "O confronto se estabelece em altíssima velocidade e o goleiro abafa a bola rasteira com os braços e peito.",
      "Faça 8 treinos rápidos de emergência. Repita 3 séries."
    ],
    attention: "Hesitar por um único milissegundo ou esperar a bola rolar dará tempo ao atacante para tirar do alcance do goleiro.",
    coachTip: "Saber ler a postura corporal do zagueiro (se ele está equilibrado ou pressionado) prevê o roubo de bola e ganha metros preciosos de vantagem rasteira.",
    variation: "O zagueiro pode manter a posse sob pressão ou perder. O goleiro exercita o discernimento visual rápido para decidir se sai ou se mantém na linha."
  },
  {
    title: "1x1 com Passes Antes do Confronto",
    icon: "🔄", difficulty: "Intermediário", duration: "12 min",
    focus: "Transição neural ágil do modo 'posição' para o modo 'confronto'",
    materials: ["Bola", "3 zagueiros/jogadores de apoio", "1 atacante"],
    overview: "Treinar a transição cognitiva do goleiro que vem acompanhando a circulação de passes na área e, de repente, depara-se com um passe de infiltração que coloca o atacante na cara do gol.",
    steps: [
      "Três apoiadores trocam passes na intermediária enquanto o goleiro ajusta seus passos laterais leves no gol.",
      "Sem aviso, o portador enfia a bola rasteira para o atacante, que arranca livre dentro da área.",
      "O goleiro transita mentalmente de imediato e dispara para o abafamento na zona de 1x1.",
      "Faça 10 repetições. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Se o goleiro estiver admirando os passes della intermediária, reagirá atrasado quando a bola de infiltração rasgar a zaga.",
    coachTip: "Treine a transição automática do sistema neural: no instante do passe de profundidade, o corpo estica e decola no abafamento lateral sem pensar.",
    variation: "O passe de infiltração pode não vir e a posse terminar em recuo. O goleiro se mantém sob constante alerta sem descarregar a energia de saída à toa."
  },
  {
    title: "1x1 Após Recuo Mal Executado",
    icon: "⚠️", difficulty: "Intermediário", duration: "12 min",
    focus: "Saída de reflexo rápida e abafamento tático imediato",
    materials: ["Bola", "1 zagueiro", "1 atacante"],
    overview: "Treinar a reação do goleiro para intervir rapidamente quando um recuo falha. O zagueiro erra o passe rasteiro entregando a posse livre a 12m do gol, forçando o goleiro a decolar.",
    steps: [
      "O zagueiro simula o passe de recuo em ritmo travado, mas erra deixando a bola curta.",
      "O atacante inimigo antecipa de costas, intercepta e tenta chutar ou driblar o goleiro.",
      "O goleiro arranca em sprint total agressivo no momento que detecta a interceptação do passe.",
      "Abafe de forma corporal firme sem adotar o tempo clássico de parada em 1x1.",
      "Execute 8 repetições de urgência. Repita 3 séries."
    ],
    attention: "Ficar recuado na linha de gol esperando o chute rasteiro dá tempo e ângulo de sobra ao atacante para escolher qual trave estufar.",
    coachTip: "Cada milésimo que você retira do atacante na área pequena dobra as suas taxas físicas de defesa rasteira pós-bloqueio.",
    variation: "O recuo pode vir reto ou ligeiramente diagonal para aumentar as trajetórias mentais de cálculo de saída."
  },
  {
    title: "1x1 com Mudança de Lado — Atacante Cruza do Meio",
    icon: "🔄", difficulty: "Intermediário", duration: "12 min",
    focus: "Velocidade lateral de shuffle e balanceamento corporal de quadril",
    materials: ["Bolas", "1 atacante vindo de diagonal"],
    overview: "Treinar drible lateral em que o atacante conduz cruzando da ponta esquerda rumo à ponta direita do goleiro, forçando reposicionamento dinâmico em movimento.",
    steps: [
      "O atacante avança na intermediária (diagonal esquerda) correndo rumo à direita.",
      "O goleiro acompanha o trajeto lateral executando passos de shuffle rápidos e paralelos.",
      "Não cruze as pernas em hipótese alguma. Mantenha os joelhos flexionados ladeando na bissetriz.",
      "Quando o atacante arriscar a batida centralizada, reaja usando a queda lateral elástica de pernas.",
      "Faça 8 passagens de cada lado do campo. Repita 3 séries."
    ],
    attention: "Não se comprometa a cair antes da batida real do batedor. Atacantes inteligentes observam se o goleiro desbalanceia o quadril cedo.",
    coachTip: "Sua meta principal é resistir firme na base baixa até o momento em que a bola é descolada dos dentes do batedor inimigo.",
    variation: "O atacante simula o corte reto central mas finge o chute e dribla mais uma vez para a direita testando a resiliência física."
  },
  {
    title: "1x1 com Chute de Primeira — Sem Domínio",
    icon: "⚽", difficulty: "Avançado", duration: "12 min",
    focus: "Mapeamento tático do batedor e tempo de reação antecipada",
    materials: ["Bola", "passador lateral", "atacante definidor"],
    overview: "Refinar a saída antecipada do gol antes de passes horizontais velozes. O definidor recebe o cruzamento rasteiro e bate na hora sem dominar a bola.",
    steps: [
      "O passador lateral conduz de fundo e cruza rasteiro em alta velocidade horizontal.",
      "O atacante principal corre frontal visando bater de primeira a 10 metros do gol.",
      "O goleiro inicia a saída do gol no milésimo em que o passe sai do pé do assistente.",
      "Trave erguido no ponto de bissetriz antes do atacante golpear a esfera.",
      "Defenda o chute rasteiro firme ou lateral de rebote rápido.",
      "Execute 12 chutes rápidos. Repita 3 séries."
    ],
    attention: "Se você esperar o atacante tocar na bola para decidir a sua saída de meta, estará fatalmente atrasado no bloqueio.",
    coachTip: "O passe horizontal é o seu sinal verde definitivo de arranque. Decole sem pensar no instante rasteiro do toque lateral.",
    variation: "O atacante pode escolher por conta própria dominar ou bater direto, testando a calibração de frenagem do goleiro."
  },
  {
    title: "1x1 com Finta de Corpo Antes do Chute",
    icon: "💫", difficulty: "Avançado", duration: "12 min",
    focus: "Estabilização óptica ocular e resiliência de base de prontidão",
    materials: ["Bolas", "atacante habilidoso fazendo fintas"],
    overview: "Treinar a resistência visual do goleiro no 1x1, anulando falsos balanços de ombros ou quadril executados pelo atacante antes do disparo.",
    steps: [
      "O atacante avança na zona de 1x1 e realiza uma finta brusca de peito-ombros.",
      "O goleiro fixa o foco ocular rigorosamente na bola ignorando os trejeitos corporais.",
      "Mantenha a base biomecânica firme e estática na prontidão tática sem oscilar lados.",
      "No instante do contato do pé batedor com a bola, execute o bloqueio ativo corporal.",
      "Efetue 10 lances por bateria de treino. Repita 3 séries."
    ],
    attention: "Seguir os passos corporais ou o rosto do adversário induz a erros mecânicos reflexos graves de queda em lados vazios.",
    coachTip: "A bola é o único elemento que adentra as teias. Concentre toda a sua energia nas costuras e na rotação do balão real.",
    variation: "Configure lances em que o atacante bate sem qualquer tipo de finta para consolidar a precisão visual neutra de guarda."
  },
  {
    title: "1x1 com Finalização Fraca — Bola Lenta",
    icon: "⚽", difficulty: "Intermediário", duration: "10 min",
    focus: "Calibração precisa de queda temporal e equilíbrio lateral",
    materials: ["Bola", "finalizador focado em miras de traves"],
    overview: "Exercitar chutes colocados rasteiros ou lentos que forçam o goleiro a retardar sua queda, assegurando precisão de quadris sem ser batido de contrapé.",
    steps: [
      "O finalizador conduz e desfere chute suave e rasteiro direcionado ao canto das traves.",
      "O goleiro realiza a saída, estabiliza no ponto de parada e aguarda a bola se aproximar.",
      "Controle a tentação reflexa de lançar-se rapidamente à grama. Calcule o trajeto preciso.",
      "Deite lateralmente no tempo certo e segure firme em formato de concha de luva.",
      "Repita 10 descidas por rodada de treino. Repita 3 de forma contínua."
    ],
    attention: "Cair na velocidade de chute forte contra lances lentos te jogará ao solo antes da hora, deixando a bola rolar por cima do corpo.",
    coachTip: "A bola lenta oferece o privilégio de escolher o método de recepção. Use a mente para desfrutar da calma biomecânica.",
    variation: "Misture na mesma bateria finalizações explosivas de peito de pé com lances sutilmente colocados de calcanhar."
  },
  {
    title: "1x1 com Pressão Psicológica — Atacante Ameaça e Engana",
    icon: "🧠", difficulty: "Intermediário", duration: "12 min",
    focus: "Concentração mental sob fustigamento verbal e psicológico",
    materials: ["Bola", "atacante vocal de provocação"],
    overview: "Blindar o foco cinestésico do goleiro contra ruídos externos e pressões verbais exercidas pelo cobrador rasteiro em aproximação.",
    steps: [
      "O atacante inicia avançando de 25 metros soltando alertas verbais táticos ('VOU CHUTAR NA DIREITA!', 'CAI ANTES!').",
      "O goleiro não responde e foca as pupilas unicamente na bola rasteira.",
      "Avance até a marca e congele a meta de prontidão estruturando o bloqueio corporal completo.",
      "Suporte as fintas mentais e desvie o chute quando desferido.",
      "Realize 10 lances por bateria de meta. Repita 3 séries."
    ],
    attention: "Não divida a atenção verbal conversando ou retrucando as ofensas da linha defensiva inimiga. Isso fragiliza o córtex de reação motora.",
    coachTip: "Consolide o estado psicológico de 'túnel' tático: capte os estímulos espaciais de bola ignorando as vaias das linhas secundárias.",
    variation: "O próprio treinador coloca ruídos adicionais buzinando ou jogando coletes paralelos no solo de grande área."
  },
  {
    title: "1x1 de Costas — Atacante Vira e Chuta",
    icon: "🔄", difficulty: "Intermediário", duration: "10 min",
    focus: "Encurtamento posicional durante pausa rotativa de pivô",
    materials: ["Bola", "pivô de costas a 12 metros"],
    overview: "Treinar o goleiro a reconhecer o tempo morto de giro do pivô adversário de costas para o gol e aproveitar os milissegundos para encurtar a meta.",
    steps: [
      "O pivô recebe o passe rasteiro a 12 metros do gol, posicionado de costas totais para as traves.",
      "O goleiro corre em sprint de encurtamento rápido para frente no intervalo em que o pivô controla e gira o corpo.",
      "No instante em que o pivô conclui a rotação e fica de frente, o goleiro freia, estabiliza e arma a prontidão.",
      "O pivô chuta e o goleiro defende rasteiro ou alto.",
      "Faça 10 lances por bateria. Repita 3 séries."
    ],
    attention: "Não permaneça estático nas redes assistindo à rotação do pivô de costas. A pausa giratória é a sua deixa tática fundamental de avanço.",
    coachTip: "Siga a regra: 'Enquanto o pivô gira o tronco, eu arranco. Quando ele me encara de frente, eu congelo a meta'.",
    variation: "O pivô simula o giro, mas dá passe de chaleira para trás para o voleador frontal livre."
  },
  {
    title: "1x1 em Contra-Ataque — Bola Longa pela Defesa",
    icon: "🏃", difficulty: "Intermediário", duration: "12 min",
    focus: "Análise cinestésica tridimensional e arranque de cobertura",
    materials: ["Bolas", "lançador e velocista"],
    overview: "Resolver lances onde a pelota é enfiada alta por cima das costas do zagueiro central, forçando o goleiro a sair correndo para despachar de sola.",
    steps: [
      "O lançador de meio-campo cruza longo e rasteiro visando as costas da retaguarda de jogo.",
      "O atacante e o goleiro correm em alta intensidade em rota de colisão de pelota.",
      "O goleiro calcula a altura física do balão e despacha de sola lateral ou sola frontal se notar vantagem real.",
      "Se notar desvantagem rasteira, freie a corrida a 5 metros e prepare o bloqueio tático.",
      "Faça 10 lançamentos disputados. Repita 3 séries."
    ],
    attention: "Evite saídas hesitantes em meio-termo de frestas. Parar de correr no meio do caminho facilita gols de chapéu do atacante.",
    coachTip: "Se a bola quicar alta a mais de 3 metros de distância do batedor, o arranque explosivo do goleiro ganhará o perigo lateral de soco.",
    variation: "Use bolas de diferentes tamanhos ou pesos para desafiar a leitura de quiques do goleiro em campos secos."
  },
  {
    title: "1x1 com Dois Toques — Domínio e Chute",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Sincronização de saída temporal e aceleração pós-domínio",
    materials: ["Bola", "finalizador veloz"],
    overview: "Treinar a reação e saída de gol do goleiro sincronizada com o domínio de pé do atacante (primeiro toque) para abafar o chute subsequente (segundo toque).",
    steps: [
      "O atacante recebe passe profundo no semicírculo, controla a bola (toque 1) e bate cruzado (toque 2).",
      "O goleiro arranca agressivamente no primeiro contato de domínio do atacante.",
      "Ao esticar as passadas de avanço, freie na guarda baixa bem no momento do balanço de chute de perna.",
      "Defenda o disparo rasteiro ou tape no corpo físico.",
      "Efetue 12 repetições consecutivas. Repita 3 séries."
    ],
    attention: "Não assista passivamente ao domínio rasteiro. O primeiro controle é o sinal tático mudo de arranque de meta de grande área.",
    coachTip: "Ao acelerar focado no domínio, você diminui de forma decisiva a margem física de gol do segundo chute corporal.",
    variation: "O passador tenta lançar curto e o atacante tenta bater de primeira de bico mudando os dados mecânicos temporais."
  },
  {
    title: "1x1 em Espaço Reduzido — Campo Pequeno",
    icon: "🥅", difficulty: "Intermediário", duration: "10 min",
    focus: "Abafamento curto dinâmico sob controle total de solo",
    materials: ["Gols pequenos e cones de frestas"],
    overview: "Duelo de micro-campo focado na tomada super rápida de decisão de pés do goleiro em um quadrado de 8x12 metros sob fustigamento severo de chutes.",
    steps: [
      "Instale goleiras pequenas a 10 metros de distância em quadrado de fita.",
      "O batedor recebe a bola livre e tenta furar o goleiro curto com chutes rápidos rasantes.",
      "O goleiro avança de forma agressiva (o perigo de lob é ínfimo no espaço curto).",
      "Abafe usando a perna em diagonal cobrindo as laterais baixas de traves.",
      "Faça rodadas contínuas de 3 minutos de duração. Alterne os goleiros participantes."
    ],
    attention: "Não dê espaços frontais de passes nas dobras. A postura corporal compacta de handebol é a ideal para a segurança deste microssistema.",
    coachTip: "Os confrontos de micro-área são as melhores ferramentas para consolidar a segurança de bloqueio corporal do goleiro iniciante.",
    variation: "Adicione mais um atacante tático paralelo obrigando a tabelas rápidas rasteiras de solo na área."
  },
  {
    title: "1x1 com Chegada em Queda — Goleiro se Joga aos Pés",
    icon: " Gloves", difficulty: "Avançado", duration: "15 min",
    focus: "Técnica de mergulho lateral rasteiro e proteção crônica",
    materials: ["Bola de treino", "protetores de quadril nos goleiros"],
    overview: "Treinar o mergulho rasteiro seguro do goleiro direto nos pés do atacante que perde o controle rasteiro da bola por um milissegundo.",
    steps: [
      "O atacante avança conduzindo e adianta sensivelmente a bola a cerca de 1,2 metros do peito de pé.",
      "O goleiro decola num mergulho de linha horizontal lateral caindo como uma barreira nos pés do chutador.",
      "Sua queda deve ser lateral protegendo a face com os antebraços e segurando firme a bola de encontro ao peito.",
      "Retenha com segurança absoluta bloqueando chutes adicionais.",
      "Execute 8 quedas nos pés por canto lateral. Repita 3 séries."
    ],
    attention: "Nunca mergulhe de cabeça ou de peito direto contra a sola de chute do adversário. A queda em Chute Lateral protege o pescoço e coluna de colisões graves.",
    coachTip: "O timing horizontal é decisivo. Se for muito cedo, será driblado por drible de calcanhar; se for tarde, cometerá infração penal de área.",
    variation: "O atacante conduz com coletes frouxos que o goleiro pode prender ao solo rasteiro se notar hesitação."
  },
  {
    title: "1x1 em Alta Velocidade Ambos — Corrida para a Bola",
    icon: "⚡", difficulty: "Avançado", duration: "15 min",
    focus: "Mecânica explosiva de corrida e mergulho de barreira neutra",
    materials: ["Bolas de jogo", "cones marcando linha neutra"],
    overview: "Treinar a disputa simultânea onde bola neutra é jogada a 15 metros do gol e o goleiro e atacante disparam em sprints rumo à posse.",
    steps: [
      "O treinador dispara a bola rasteira em zona neutra central na cal da área.",
      "O goleiro e atacante partem no apito de fôlego em sprint furioso horizontal.",
      "O goleiro salta de Chute Lateral rasteiro com o corpo esticado ladeando a bola 1 metro antes.",
      "Prenda a bola nas luvas protegendo com a perna superior flexionada visando barrar colisões.",
      "Faça 8 saídas completas sob alta velocidade. Repita 3 séries."
    ],
    attention: "Evite carrinhos frontais violentos de sola de pé. A integridade corporal de ambos em campos reduzidos de treino é prioridade de segurança técnica.",
    coachTip: "Assegurar o contato manual com o balão 100 milissegundos antes do pé do atacante desmancha legalmente a jogada de gol oposta.",
    variation: "Dê 1 metro de vantagem de sola ao atacante para forçar a agilidade mecânica e impulsão horizontal de queda do goleiro."
  },
  {
    title: "1x1 com Recuperação Rápida — Dois Atacantes em Sequência",
    icon: "🥶", difficulty: "Avançado", duration: "15 min",
    focus: "Resistência anaeróbia e agilidade pós-queda de solo",
    materials: ["Múltiplas bolas", "dois atacantes alinhados a 5m"],
    overview: "Treinar a resiliência física do goleiro contra ataques rápidos duplicados em ondas de frestas. Defenda o ataque 1 e restabeleça a prontidão veloz contra rebotes.",
    steps: [
      "O atacante 1 avança e desfere o 1x1 rasteiro. O goleiro cai e rebate para as margens.",
      "Ignore a queda e levante usando as mãos bases em menos de 1,8 segundos cronometrados.",
      "O atacante 2 infiltra de imediato de costas com nova bola central.",
      "Gire o tronco e arme a guarda baixa de abafamento contra a segunda finalização.",
      "Execute 6 pares seguidos sem tréguas físicas. Repita 3 séries completa."
    ],
    attention: "Não permaneça descansando nas redes pós-desvio 1. A passividade corporal é o gatilho clássico para sofrer tentos fáceis de área pequena.",
    coachTip: "Seu levantamento rápido constitui sua maior virtude tática em momentos de pressões dobradas de intermediárias.",
    variation: "O atacante 2 pode desferir balão flutuado de cobertura dependendo se notar o goleiro caído rasteiro na pequena área."
  },
  {
    title: "1x1 com Bola Longa e Goleiro Avançado",
    icon: "🏹", difficulty: "Avançado", duration: "12 min",
    focus: "Mapeamento reverso posicional e frenagem tática de queda",
    materials: ["Bola", "lançador e definidor lateral"],
    overview: "Resolver lances onde o goleiro posicionado como líbero é pego adiantado por um passe longo rasteiro, precisando correr de costas e encarar o choque.",
    steps: [
      "O goleiro inicia adiantado na cal de grande área a 10 metros da linha de gol.",
      "O lançador bate de trivela por cima do goleiro cobrindo as frestas centrais.",
      "O goleiro corre rápido de costas mantendo as pupilas focadas na direção da bola.",
      "Se notar que o atacante vencerá a bola rasteira de solo, freie a corrida e arme a base de 1x1.",
      "Abafe o chute rasteiro subsequente esticando o corpo em queda.",
      "Execute 8 lances com revezamento de zaga. Repita 3 séries."
    ],
    attention: "Girar no sentido oposto perdendo o trajeto da bola cega a sua capacidade de antecipar o chute ou o drible na trave curta.",
    coachTip: "Passos de recuo diagonais em shuffle neutralizam o risco de tropeções rurais nos seus próprios dentes das canelas.",
    variation: "O lançador pode desferir chute direto ao gol desguarnecido testando a impulsão de dedos do goleiro em recuo."
  },
  {
    title: "1x1 com Comunicação — Zagueiro Fica ou Sai?",
    icon: "🗣️", difficulty: "Intermediário", duration: "12 min",
    focus: "Vocalização assertiva de comando e sincronização tática",
    materials: ["1 zagueiro", "1 atacante com bola"],
    overview: "Treinar a liderança vocal do goleiro na grande área coordenando as ações do zagueiro para evitar colisões e lacunas táticas de gol contra.",
    steps: [
      "O atacante corre frontal pressionado levemente pelo zagueiro de campo.",
      "O goleiro analisa a posse e grita de forma categórica: 'MEU!' (zagueiro abre espaço e goleiro abafa) ou 'SEU!' (zagueiro aperta e goleiro recua).",
      "Sincronize a corrida de abafamento rasteiro de acordo com o comando emitido.",
      "Efetue 10 situações dinâmicas de área. Repita 3 séries completas."
    ],
    attention: "O silêncio em disputas de área gera gols de colisão amadoras de zaga contra o próprio goleiro. A voz de comando inicia com você.",
    coachTip: "Se a bola entrar na cal da área pequena, seu comando deve ser invariavelmente 'MEU!', despachando de soco ou luvas.",
    variation: "Acrescente outro atacante lateral paralelo forçando comandos verbais adicionais de marcação nas pontas da intermediária."
  },
  {
    title: "1x1 com Análise de Vídeo — Ver e Aprender",
    icon: "📺", difficulty: "Intermediário", duration: "12 min",
    focus: "Mapeamento cinético reflexivo e correção de posturas de solo",
    materials: ["Fichas táticas", "computador/smartphones de lances gravados"],
    overview: "Sessão reflexiva de campo focada na verificação de tomadas de decisão de saídas do goleiro com correções mecânicas de perfil rasteiro.",
    steps: [
      "Colete 10 lances em vídeo de 1x1 do goleiro gravados na sessão anterior.",
      "O goleiro observa os passos laterais e aponta visualmente as falhas de tempo de saída.",
      "O treinador corrige o posicionamento do tronco e o ângulo dos quadros baixos.",
      "Retorne ao solo de grande área e execute 10 confrontos corrigindo as falhas do vídeo.",
      "Repita o teste em 2 semanas com comparações de dados de gols.",
      "Foco quinzenal de desenvolvimento tático profundo de 12 minutos."
    ],
    attention: "Não utilize a sessão de vídeo para criticar o desempenho físico pessoal. Concentre-se nos dados técnicos objetivos e na geometria de bissetriz.",
    coachTip: "Assistir aos próprios erros mecânicos nas lentes consolida a correção cerebral com o dobro de velocidade de treinos convencionais.",
    variation: "Mostre lances clássicos de grandes arqueiros de seleções mundiais no 1x1 contra batedores internacionais."
  },
  {
    title: "1x1 com Atacante Ambidestro — Incerteza Total",
    icon: "🔥", difficulty: "Avançado", duration: "12 min",
    focus: "Neutralidade corporal absoluta de base e leitura de pés",
    materials: ["Bola de treino", "atacante habilidoso nos dois pés"],
    overview: "Treinar a neutralidade posicional do goleiro contra atacantes eficientes com ambas as pernas, eliminando vícios táticos de queda antecipada.",
    steps: [
      "O atacante ambidestro avança e alterna dribles rasteiros usando a perna esquerda e direita.",
      "O goleiro mantém a base de pernas perfeitamente neutra e centralizada sem tender a lados.",
      "Não faça as passadas laterais de shuffle pendendo para o seu próprio lado de braço bom.",
      "Reaja no instante da batida guiando-se estritamente pela trajetória central da pelota.",
      "Faça 10 lances cruzados. Repita 3 séries."
    ],
    attention: "Pender o corpo ou dar pistas de queda contra batedor de duas canelas facilitará dribles fáceis de contrapé nas traves vazias.",
    coachTip: "Sua única salvação tática frente a ambidestros é a rigidez de centralização na bissetriz geométrica do triângulo de gol.",
    variation: "O batedor anuncia o pé com o qual golpeará a bola em rodadas lúdicas educativas para acalmar a ansiedade de queda do goleiro."
  },
  {
    title: "1x1 Noturno ou com Luz Baixa",
    icon: "🌃", difficulty: "Intermediário", duration: "10 min",
    focus: "Mapeamento sensorial auditivo e focalização útil ocular",
    materials: ["Bola reflexiva", "holofotes rústicos de campo"],
    overview: "Treinar a agilidade de reação e o senso de espaço sob iluminações limitadas, exigindo foco máximo nos movimentos rasteiros da bola.",
    steps: [
      "Realize a atividade no período do crepúsculo ou com holofotes secundários curtos.",
      "O atacante conduz rasteiro efetuando dribles rápidos em diagonal.",
      "O goleiro monitora a rota combinando a silhueta corporal com o ruído de solo da bola.",
      "Desloque-se na bissetriz e abafe o chute baixo de queda firme.",
      "Faça 8 confrontos de solo por série de treino. Repita 3 séries."
    ],
    attention: "Assegure-se de que o gramado de área pequena está livre de buracos ou imperfeições físicas para previr lesões sob luz baixa.",
    coachTip: "A escassez de luz desenvolve a sensibilidade tátil de sola e a audição direcional de rebotes de bola na área pequena.",
    variation: "Adicione luzes estroboscópicas lúdicas para testar a adaptabilidade ocular das pupilas dos arqueiros de alto nível."
  },
  {
    title: "1x1 com Cronômetro — Registro de Evolução",
    icon: "⏱️", difficulty: "Intermediário", duration: "12 min",
    focus: "Velocidade explosiva neuromuscular de arranque rasteiro",
    materials: ["Bola de treino", "cronômetro digital de alta precisão"],
    overview: "Registrar quantitativamente as velocidades de arranque de saída de gol do goleiro, buscando taxas de tempo ideais para encurtar o ataque.",
    steps: [
      "O atacante toca na bola a 25 metros disparando as passadas de sprint frontal.",
      "O treinador aciona o cronômetro no primeiro Toque de drible de aproximação.",
      "O goleiro arranca e deve estabilizar no ponto de parada em menos de 1,8 segundos.",
      "Defenda o chute subsequente e anote o desfecho junto ao tempo na pasta técnica.",
      "Faça 10 registros por semana e monte gráficos visuais simples de agilidade."
    ],
    attention: "A pressa temporal não deve corromper a mecânica correta de pouso de pernas e nem a postura ampla de prontidão de braços.",
    coachTip: "Reduzir o tempo de parada de 2,2 segundos para 1,7 segundos dobra a sua cobertura espacial de corpo dentro da baliza de metas.",
    variation: "Insira pequenos obstáculos de cones baixos para forçar corridas sinuosas de recuo sob cronometragem severa."
  },
  {
    title: "1x1 com Falta Simulada — Reagir ao Chute ou ao Corpo",
    icon: "⚠️", difficulty: "Intermediário", duration: "12 min",
    focus: "Firmeza ortostática de base e controle imunológico de pânico",
    materials: ["Bolas de jogo", "atacante simulador de área"],
    overview: "Blindar o goleiro contra lances de quedas simuladas ou encenações do atacante na área que visam arrancar cartões ou induzir gols de malícia.",
    steps: [
      "O atacante avança na intermediária conduzindo lento e simula tropeço atirando as pernas.",
      "O goleiro mantém-se firme na base de guarda estática sem recuar as mãos ou se mexer.",
      "Concentre a atenção unicamente se a pelota continuará rolando ou se parará rasteira.",
      "Bloqueie o perigo se o lance de simulação falhar e o atacante chutar direto.",
      "Execute 10 simulações de solo. Repita 3 séries completas."
    ],
    attention: "Nunca lance as solas de chute diretamente na canela do adversário. Mantenha os joelhos flexionados cobrindo os cantos das metas.",
    coachTip: "Se o seu corpo estiver estabelecido de forma estática imóvel na base neutra, qualquer choque rústico do atacante constituirá infração dele.",
    variation: "O adversário pode simular dores em lances de tabelas rápidas rasteiras testando o desprendimento do foco de meta do goleiro."
  },
  {
    title: "1x1 após Desvio na Barreira — Bola Livre",
    icon: "🧱", difficulty: "Intermediário", duration: "12 min",
    focus: "Transição neural ultra veloz e sprint de abafamento curto",
    materials: ["Falta na intermediária", "barreira e atacante de rebote"],
    overview: "Resolver lances rasteiros onde cobrança de falta quica na barreira de campo e sobra livre aos pés de batedor ríspido a 12 metros do gol.",
    steps: [
      "O batedor principal cobra o livre direto contra a barreira curta de treino.",
      "A bola bate, desvia na barreira e cai livre e solta com o atacante de rebote de área.",
      "O goleiro descola do posicionamento da falta e arranca em sprint rasteiro para esmagar o espaço.",
      "Abafe a meta de queda horizontal esticando as canelas laterais.",
      "Efetue 8 recuperações por sessão de meta. Repita 3 séries completas."
    ],
    attention: "Ficar estático lamentando o desvio balístico é falha grave. Reaja no milésimo em que ouvir o estalo do choque da bola nas barreiras.",
    coachTip: "O desvio de barreira constitui seu sinal verde definitivo de arranque. Decole focado nas laterais cambaleantes da pelota.",
    variation: "A bola pode cruzar as barreiras limpas em rodadas mistas invisíveis para calibração de tempo de guarda das traves."
  },
  {
    title: "1x1 com Atacante que Para e Espera",
    icon: "🧘", difficulty: "Avançado", duration: "12 min",
    focus: "Autocontrole cortical e persistência de base baixa",
    materials: ["Bola de treino", "atacante habilidoso nos duelos de paciência"],
    overview: "Treinar a paciência tática do goleiro contra batedores perigosos que freiam a condução e aguardam estáticos para dar o golpe no reequilíbrio do goleiro.",
    steps: [
      "O atacante avança na intermediária e para a bola estático a 10 metros.",
      "O goleiro estanca imediatamente na marca e adota a base baixa de prontidão imóvel.",
      "Suporte o duelo estático de olhos por 5 segundos sem fazer lances de queda precoce.",
      "Quando o atacante der o toque rasteiro de finalização, execute o desvio de luva de solo.",
      "Faça 10 baterias de paciência. Repita 3 séries completas de meta."
    ],
    attention: "Não recue os calcanhares após o atacante parar estático. Recuar reconverte o gol ao ângulo ideal de mira do chute oposto.",
    coachTip: "Sua imobilidade na guarda constitui um fator terrível de intimidação psicológica contra o batedor livre na área.",
    variation: "O atacante executa pedaladas estáticas falsas ou balanço de braço sem tocar real na circunferência da bola."
  },
  {
    title: "1x1 em Jogo Real com Regra Especial",
    icon: "🌐", difficulty: "Avançado", duration: "25 min",
    focus: "Mapeamento competitivo dinâmico profundo e tomada de decisões",
    materials: ["Colegas em jogo 5x5", "regras dirigidas de tentos"],
    overview: "Treino em alta intensidade competitiva coletiva onde passes rasteiros de infiltração na grande área ativam duelos obrigatórios de 1x1 cara a cara.",
    steps: [
      "Monte partida coletiva 5x5 com gol normal e calas de impedimento de futebol.",
      "Regra Especial: passes rasteiros profundos que vencem a retaguarda geram disputa de 1x1 dupla de pontos.",
      "O goleiro intervém aplicando os fundamentos consolidados de ponto de parada e bloqueios.",
      "O treinador analisa e anota estatísticas de decisões das séries de meta.",
      "Jogue 3 tempos completos de 6 minutos de duração. Alterne arqueiros."
    ],
    attention: "Aplique a técnica de forma fluida e sem interrupções severas no meio da jogada ativa. Faça anotações para debates pos-lance.",
    coachTip: "Seu índice recomendado de acertos táticos em jogos reais de abafamento deve superar a taxa líquida de 70% de eficácia de área.",
    variation: "Gols sofridos por falha de ponto de parada deduzem pontos do time correspondente incentivando a comunicação do goleiro."
  },
  {
    title: "1x1 com Atacante que Hesita — Aprender a Esperar",
    icon: "⏱️", difficulty: "Intermediário", duration: "12 min",
    focus: "Frieza tática de base e resistência a fintas temporais",
    materials: ["Bola de treino", "atacante instável com corridas picadas"],
    overview: "Treinar a capacidade de frenagem e estabilidade do goleiro que enfrenta atacantes de corridas picantes e hesitantes que quebram o tempo das pernas.",
    steps: [
      "O atacante avança com corridas de acelerações picadas e hesitações rasteiras.",
      "O goleiro acompanha os passos laterais e mantém seu ponto de parada a 4 metros firmly.",
      "Não faça lances de impulsões ansiosas diante de passinhos falsos de quadril.",
      "Abafe quando a bola rasteira e o drible final se definirem nas frestas de solo.",
      "Execute 10 finalizações por bateria. Repita 3 séries de meta."
    ],
    attention: "Ceder ao recuo ansioso ou dar pulinhos bobos na grama desintegra sua base biomecânica estável de salto pós-chute.",
    coachTip: "O batedor que hesita na sua frente está revelando medo ou dúvida. Use a sua imobilidade de guarda para sacramentar a posse de bola.",
    variation: "O treinador emite ordens verbais falsas nas traves para testar a fidelidade visual do goleiro à bola."
  },
  {
    title: "1x1 com Lesão Simulada — Jogar com Limitação",
    icon: "🩹", difficulty: "Intermediário", duration: "10 min",
    focus: "Adaptabilidade neuromuscular de solo e mecanismos compensatórios",
    materials: ["Gargantilhas/joelheiras leves de limitação de movimento"],
    overview: "Atividade de campo focada em testar a flexibilidade adaptativa de pernas e quadril dos goleiros jogando com limitações leves fictícias de solo.",
    steps: [
      "Instale joelheira leve flexível no joelho esquerdo do goleiro para limitar os saltos totais.",
      "O atacante infiltra na grande área desferindo o 1x1 clássico em diagonal baixa.",
      "O goleiro adapta a biomecânica de queda usando mais a impulsão de braços e perna contrária.",
      "Retire a fita após 5 lances, sinta o alívio de sola e compare agilidades.",
      "Realize 3 baterias de 5 lances alternadamente por arqueiro de alto nível."
    ],
    attention: "Trata-se de treino lúdico e educativo de frestas. Cesse se registrar dores reais ou fadigas crônicas nas articulações de campo.",
    coachTip: "Limitar mecanicamente um setor corporal força o cérebro a desenhar rotas alternativas neurais de agilidade rasteira.",
    variation: "Joelheiras flexíveis mais pesadas de alta performance de areia podem ser adotadas para saltos explosivos pós-treino."
  },
  {
    title: "1x1 com Goleiro Alternado — Pressão Competitiva",
    icon: "👥", difficulty: "Avançado", duration: "15 min",
    focus: "Resistência de foco sob pressões públicas de resultados",
    materials: ["Bolas de jogo", "Goleiros A e B ladeados na disputa"],
    overview: "Duelo de desempenho onde goleiros alternam de traves a cada 3 confrontos penais rasteiros acumulando pontos públicos de defesas de solo.",
    steps: [
      "Goleiros A e B postam-se nas laterais do gol de treino pronto de metas.",
      "O atacante avança fuzilando em batidas sequenciais de 1x1 na grande área.",
      "Goleiro A atua em 3 lances acumulando gols e defesas na planilha técnica.",
      "Substitua pelo Goleiro B e redefina os batedores na cal da intermediária.",
      "Efetue 4 rodadas totais computando as estatísticas públicas de defesas de solo.",
      "Duração estabelecida de 15 minutos de treino intensivo tático."
    ],
    attention: "Regule a força do chute rasteiro dependendo se houver abismos de níveis táticos entre os participantes do treino de goleiro.",
    coachTip: "A competição estimula a liberação de compostos hormonais que consolidam a resiliência mental em cenários reais de grandes decisões.",
    variation: "O goleiro vencedor da rodada acumulada dita as novas regras ou o tipo de chute da sessão de frestas seguinte."
  },
  {
    title: "1x1 Desafio Final — 10 Confrontos Seguidos",
    icon: "🔥", difficulty: "Avançado", duration: "15 min",
    focus: "Consolidação biomecânica completa e resistência cardiovascular",
    materials: ["10 pelotas", "assistentes e atacante veloz"],
    overview: "Série estressante sem descansos táticos acumulando 10 confrontos de 1x1 mistos (lob, drible, frontal), testando a fadiga máxima do goleiro.",
    steps: [
      "Perfilando 10 bolas de futebol na cal e semicírculo da intermediária.",
      "O atacante avança em lances contínuos desferindo chutes rápidos variados.",
      "O goleiro cai, desvia de luva, levanta veloz e se reposiciona contra o lance seguinte.",
      "A rodada deve transcorrer sem pausas de orientes verbais do treinador de área.",
      "Anote o percentual final líquido de metas (Excelente = 7/10 defesas de solo).",
      "Realize 1 vez por semana como teste físico-tático final de goleiro."
    ],
    attention: "Este é treino de alto impacto físico. Aplique apenas em goleiros maduros de nível tático perfeitamente consolidado na área pequena.",
    coachTip: "A fadiga de fim de lance revela os piores defeitos biomecânicos ocultados no início. Corrija-os com anotações pontuais de frestas.",
    variation: "Insira penalidade de cansaço extremo (ex: flexão de braço) ao final do 10º abafamento rasteiro do arqueiro."
  },
  {
    title: "1x1 com Protocolo Completo — Saída, Confronto, Distribuição",
    icon: "⚽", difficulty: "Avançado", duration: "15 min",
    focus: "Mapeamento tático global moderno e transições rápidas",
    materials: ["Bolas de jogo", "atacante e receptores nas pontas defensivas"],
    overview: "Conectar o abafamento bem-sucedido de 1x1 com recomposição de pé rápida e lançamento preciso de contra-ataque para as margens horizontais.",
    steps: [
      "O atacante entra e dispara no 1x1 cara a cara. O goleiro realiza o bloqueio seguro.",
      "Mantenha a posse estável segurando firme de duas mãos em concha contra o peito.",
      "Gire e levante em menos de 1,8 segundos acionando mentalmente o contra-ataque.",
      "Arremesse de gancho ou fite de pé passe longo nas laterais de campo para os corredores.",
      "Execute 10 conexões completas. Repita 3 séries de meta de futebol.",
      "Tempo estipulado de 15 minutos de treino global moderno."
    ],
    attention: "Não fique parado na grande área celebrando a defesa bem-sucedida. O futebol moderno cobra transições balísticas ultra rápidas de jogo.",
    coachTip: "Sua agilidade em recolher e distribuir a bola constitui um fator fulminante de ataques de surpresa contra defesas adversárias desordenadas.",
    variation: "O batedor corre ativamente tentando atrapalhar o lançamento de braço do goleiro pós-defesa."
  },
  {
    title: "1x1 Mental — Visualização antes do Treino",
    icon: "🧠", difficulty: "Iniciante", duration: "10 min",
    focus: "Treino de visualização profunda cognitiva e sinergias neurais",
    materials: ["Colchonetes confortáveis e scripts guiados"],
    overview: "Método clínico cognitivo onde goleiros deitam-se confortavelmente e visualizam lances perfeitos de 1x1, gerando preparos mentais de sucesso.",
    steps: [
      "O goleiro deita-se confortável de olhos fechados por 5 minutos antes das lides de campo.",
      "O treinador narra um script detalhado cinestésico de abafamento perfeito na bissetriz.",
      "Aponte elementos sensoriais: o ruído de gramado, as costuras de bola, as batidas de luvas.",
      "Visualizar a perna esticando firme no rebote desviando para escanteios limpos.",
      "Gire o pescoço de leve e levante-se para as práticas reais com o cérebro carregado.",
      "Sessão preparatória curta recomendada de 10 minutos totais."
    ],
    attention: "Garanta de que as imagens mentais criadas focam rigorosamente em soluções corretas, evitando reprisar falhas táticas dolorosas de areia.",
    coachTip: "Praticar mentalmente ativa os mesmos caminhos de neurônios de solo acionados na atividade física acelerando o aprendizado com zero fadigas.",
    variation: "O próprio goleiro sussurra quais movimentos de queda executaria respondendo a cenários propostos de forma espontânea."
  },
  {
    title: "1x1 Avaliação Mensal — Teste de Evolução",
    icon: "📋", difficulty: "Avançado", duration: "15 min",
    focus: "Mapeamento quantitativo absoluto e controle de evolução desportiva",
    materials: ["Fichas numéricas", "mesmo atacante de calibragem constante"],
    overview: "Protocolo mensal rígido de aferição de índices de acertos do goleiro no 1x1, permitindo comparar gráficos e traçar objetivos claros de metas.",
    steps: [
      "Configure 10 lances rigorosamente idênticos de 1x1 desferidos pelo mesmo batedor piloto.",
      "O goleiro atua sem instrução prévia do banco técnico de frestas de treino.",
      "Filme toda a bateria de lentes de trás do gol e calcule a taxa quantitativa líquida.",
      "Nível excelente = igual ou superior a 7 defesas táticas rasteiras de solo em 10 lances.",
      "Consolide os dados no dashboard evolutivo da planilha técnica do goleiro.",
      "Bateria aferível recomendada mensal de 15 minutos em dias ensolarados."
    ],
    attention: "assegure-se de que a luminosidade de campo e a grama de área pequena estão nas mesmas marcas e condições do mês anterior.",
    coachTip: "Gráficos evolutivos constituem o principal e maior combustível de motivação esportiva para atletas de alta performance de gol.",
    variation: "Alterne os calçados do batedor de linha para calibrar mudanças mínimas do atrito de giro rasteiro de chutes de metas."
  }
];
