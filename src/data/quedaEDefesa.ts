import { Dynamic } from './dynamics';

export const quedaEDefesaManualDynamics: Omit<Dynamic, 'id' | 'area'>[] = [
  {
    title: "Queda Básica Lateral — Técnica do Rolamento",
    icon: "🧤", difficulty: "Iniciante", duration: "10 min",
    focus: "Técnica correta de queda e contato seguro com o chão",
    materials: ["Colchonete ou grama macia"],
    overview: "Ensinar ao goleiro a técnica correta da queda lateral, que é o movimento mais executado em toda a carreira de um goleiro. Uma queda técnica protege o corpo, mantém o controle da bola e permite a recuperação rápida. Uma queda errada machuca, solta a bola e impede a recuperação.",
    steps: [
      "O goleiro fica em pé sobre o colchonete, com os joelhos levemente dobrados e braços abertos na frente do corpo.",
      "O treinador instrui: 'Vou cair para a direita'. O goleiro dobra os joelhos, inclina o corpo para a direita e deixa o quadril ir para o chão primeiro — não o ombro nem a mão.",
      "A sequência correta de contato com o chão é: QUADRIL → COSTELA → OMBRO. Nunca cair primeiro com a mão estendida — isso machuca o punho.",
      "Ao cair, o goleiro estende o braço de baixo paralelo ao chão, com a mão aberta para receber a bola imaginária.",
      "O braço de cima acompanha o movimento e fica sobre o corpo, como se estivesse abraçando a bola.",
      "Após a queda, o goleiro levanta imediatamente usando o impulso do braço de baixo para se empurrar do chão.",
      "Faça 5 quedas para cada lado, pausando para corrigir a técnica. Repita 3 séries."
    ],
    attention: "NUNCA cair com o braço reto e a mão no chão — é a causa número 1 de lesão de pulso em goleiros. Ensine a absorção pelo quadril desde o primeiro dia.",
    coachTip: "No colchonete é mais fácil porque amortece. Após dominar a técnica no colchonete, passe para a grama. Só depois para o cimento (com proteção de joelho e cotovelo).",
    variation: "Treine com os olhos fechados — o goleiro aprende a cair por propriocepção, sem ver o chão. Isso é o que acontece de verdade em uma defesa em velocidade."
  },
  {
    title: "Queda com Bola no Peito — Segurar Antes de Cair",
    icon: "⚽", difficulty: "Iniciante", duration: "10 min",
    focus: "Agarrar e firmar a bola com segurança antes do contato com o chão",
    materials: ["Bola", "colchonete"],
    overview: "Treinar o goleiro a agarrar a bola ANTES de bater no chão, e não depois. Goleiros iniciantes tendem a pegar a bola e depois 'deixar escorregar' ao caírem. A bola deve estar firme contra o peito durante toda a queda — segura com os dois braços como se fosse um bebê. Esse hábito evita rebotes perigosos.",
    steps: [
      "O treinador posiciona-se a 3 metros do goleiro e rola a bola lentamente para um dos lados.",
      "O goleiro se abaixa, pega a bola com as duas mãos e a puxa contra o peito antes de qualquer movimento de queda.",
      "Somente após a bola estar firme no peito, o goleiro realiza a queda lateral — bola no peito, queda controlada.",
      "Durante toda a queda, os dois braços abraçam a bola firmemente contra o corpo.",
      "Ao chegar no chão, a bola permanece no peito — não solta, não bate no chão separada.",
      "Faça 8 repetições para cada lado. Pausa de 30 segundos. Repita 3 séries."
    ],
    attention: "Se a bola bater no chão durante a queda, a repetição não conta. O goleiro deve recomeçar e focar em segurar a bola com os dois braços antes de cair.",
    coachTip: "Use o comando mental 'APERTA, DEPOIS CAI' — o goleiro faz força nos braços ao pegar e só depois se permite cair. Essa ordem de ações é o que separa a queda segura da queda com rebote.",
    variation: "Aumente a velocidade do rolamento para que a pega seja mais difícil. Bolas mais rápidas exigem pega mais firme e menos tempo para ajustar antes da queda."
  },
  {
    title: "Queda de Joelhos — Defesa Rasteira Básica",
    icon: "🛡️", difficulty: "Iniciante", duration: "12 min",
    focus: "Proteção contra falhas com segunda barreira de joelho",
    materials: ["Bola", "joelheira (opcional para iniciantes)"],
    overview: "Treinar a defesa de bolas rasteiras com o joelho no chão, técnica usada para bolas que vêm pelo chão no centro do gol. O joelho baixado fecha o espaço entre as pernas e o chão, criando uma segunda barreira caso a bola escape das mãos. É a técnica mais segura para bolas rasteiras lentas ou médias.",
    steps: [
      "O goleiro posiciona-se no centro do gol em prontidão.",
      "O treinador rola a bola pelo chão em direção ao centro do goleiro.",
      "O goleiro abaixa o joelho do lado da bola ao chão, de forma que o joelho fique atrás das mãos como um bloqueio secundário.",
      "As mãos ficam à frente, com os dedos apontados para baixo e as palmas abertas para receber a bola.",
      "A bola entra nas mãos e é puxada contra o peito em seguida.",
      "O joelho no chão garante que mesmo que a bola escape das mãos, bata no joelho ou no corpo.",
      "Faça 10 repetições alternando qual joelho baixa. Pausa de 30 segundos. Repita 3 séries."
    ],
    attention: "O joelho não deve bater forte no chão — o movimento é controlado e suave. Joelheiras protegem no início mas o goleiro deve aprender a pousar o joelho com controle.",
    coachTip: "A posição do joelho baixado é chamada de 'posição de barreira': o corpo inteiro forma uma barreira ao redor da bola. Ensine o conceito — barreira é mais importante que a pega técnica.",
    variation: "O treinador varia a potência da bola: ora lenta (joelho tem tempo de baixar), ora média (joelho e mãos quase simultâneos), ora rápida (mãos primeiro, joelho como recurso)."
  },
  {
    title: "Mergulho Lateral — Defesa de Canto Baixo",
    icon: "🧤", difficulty: "Intermediário", duration: "12 min",
    focus: "Explosão lateral pura usando o pé de impulso oposto",
    materials: ["Bola", "colchonete (fase inicial)"],
    overview: "Treinar o mergulho lateral para defesas no canto baixo do gol — uma das situações mais comuns em chutes colocados e chutes de média distância. O mergulho exige explosão lateral, extensão máxima do corpo e aterrisagem controlada para não rebater a bola. É o movimento símbolo do goleiro.",
    steps: [
      "O goleiro fica em posição de prontidão no centro do gol: joelhos dobrados, peso levemente à frente, mãos na altura dos quadris.",
      "O treinador finaliza para o canto baixo, a 10 metros de distância.",
      "Ao ver a trajetória da bola, o goleiro empurra o chão com o pé do lado oposto (se vai para a direita, empurra com o pé esquerdo) para gerar explosão lateral.",
      "O corpo voa na horizontal, braços estendidos na direção da bola, mãos abertas e firmes.",
      "A bola é pega com as duas mãos (ou defendida com uma mão se não der para as duas).",
      "A aterrisagem é feita pelo quadril primeiro, depois costela, depois ombro — nunca pelo cotovelo.",
      "Após a aterrisagem, o goleiro abraça a bola contra o peito imediatamente.",
      "Faça 6 mergulhos para cada lado. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "O goleiro não pode recuar ao mergulhar — o movimento é lateral, não diagonal para trás. Recuar fecha o ângulo de visão e reduz o alcance da defesa.",
    coachTip: "O pé de impulso é a chave do mergulho eficiente. Goleiros que não empurram com o pé oposto chegam mais devagar. Treine o impulso separadamente: apenas o empurrão, sem a queda.",
    variation: "Faça o mergulho saindo de uma posição mais baixa (semi-agachado). Isso simula a posição de prontidão em chutes de perto e treina a explosão de baixo para o lado."
  },
  {
    title: "Mergulho Alto — Defesa de Canto Superior",
    icon: "🚀", difficulty: "Intermediário", duration: "15 min",
    focus: "Propulsão vertical-lateral e rolamento amortecido pelos ombros",
    materials: ["Bola", "assistente"],
    overview: "Treinar o mergulho para o canto superior do gol, que exige salto vertical combinado com extensão lateral. É a defesa mais espetacular e tecnicamente mais exigente. O goleiro precisa combinar impulsão vertical com deslocamento lateral e extensão máxima dos braços ao mesmo tempo.",
    steps: [
      "O goleiro fica em prontidão no centro do gol.",
      "O treinador finaliza para o canto superior — com altura suficiente para exigir salto, a 10 a 12 metros.",
      "O goleiro empurra com os dois pés (ou com o pé oposto) para gerar altura e lateralidade simultaneamente.",
      "No ar, o corpo fica reto e estendido, com o braço da frente totalmente estendido em direção à bola.",
      "A pega ideal é com as duas mãos. Se não alcançar, usa uma mão para desviar a bola para fora do gol.",
      "A aterrisagem começa pelo ombro (de lado), depois costela, depois quadril — como um rolamento.",
      "Faça 6 defesas para cada lado. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Goleiros iniciantes tendem a bater no chão com o cotovelo estendido ao mergulhar alto — isso machuca muito. O ombro deve ir primeiro, com o cotovelo dobrado.",
    coachTip: "Para o canto superior, a posição inicial do goleiro deve ser levemente mais à frente da linha do gol — isso cria o espaço de salto necessário para alcançar o ângulo alto.",
    variation: "O assistente varia entre canto alto e baixo do mesmo lado. O goleiro não sabe qual altura vem e precisa ler a trajetória da bola para decidir se salta alto ou mergulha baixo."
  },
  {
    title: "Levantamento Rápido Após Queda",
    icon: "⚡", difficulty: "Intermediário", duration: "10 min",
    focus: "Mecânica do braço de apoio para retorno imediato ao bípede",
    materials: ["Colchonete", "bola"],
    overview: "Treinar a velocidade de levantamento do chão após uma queda e a reação imediata a uma segunda bola. O goleiro que fica no chão após uma defesa está vulnerável. Levantar rápido é uma habilidade técnica específica que precisa de treino — não é apenas uma questão de força física.",
    steps: [
      "O goleiro deita de lado no colchonete, simulando que acabou de fazer uma defesa.",
      "Ao sinal do treinador ('LEVANTA!'), o goleiro usa o impulso do braço de baixo para empurrar o chão e se levantar.",
      "O movimento correto: braço de baixo empurra o chão, perna de baixo dobra, quadril sobe, pés ficam no chão, corpo levanta.",
      "Assim que os dois pés estiverem no chão e o goleiro estiver em pé, o treinador joga ou chuta a bola imediatamente.",
      "O goleiro defende a bola mesmo ainda em processo de levantamento.",
      "Cronometre o tempo do sinal ao goleiro estar em pé. Objetivo: menos de 1 segundo.",
      "Faça 8 levantamentos de cada lado. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "O goleiro não pode usar as duas mãos no chão para se levantar — perde muito tempo. Apenas o braço de baixo empurra. Corrija isso desde o início.",
    coachTip: "Treine o levantamento sem bola por 2 semanas antes de adicionar a defesa em seguida. O movimento precisa ser automático para que a defesa posterior seja eficaz.",
    variation: "Após levantar, o goleiro ainda dá um passo lateral antes de defender — isso simula que a segunda bola vem para o lado oposto da queda anterior."
  },
  {
    title: "Defesa de Chute Colocado — Leitura de Trajetória",
    icon: "🧭", difficulty: "Intermediário", duration: "12 min",
    focus: "Leitura visual do spin do pé de apoio e paciência",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a defesa de chutes colocados, que têm trajetória curva e velocidade menor mas são difíceis de prever pela mudança de direção. Esses chutes exigem paciência do goleiro — jogar antes da bola parar de curvar resulta em erro. A leitura da rotação da bola é a habilidade central deste exercício.",
    steps: [
      "O finalizador posiciona-se a 18 metros e chuta com efeito, alternando entre bolas que curvam para a direita e para a esquerda.",
      "O goleiro fica em prontidão e observa a rotação da bola ao sair do pé do finalizador.",
      "Se a bola girar para o lado externo (efeito para fora), vai curvar para longe do gol — esperar antes de se jogar.",
      "Se a bola girar para dentro, vai curvar em direção ao gol — jogar mais cedo.",
      "O goleiro treina o timing: não jogar muito cedo (antes da curva) nem muito tarde (depois da curva).",
      "Faça 10 chutes com efeito. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O erro mais comum é o goleiro se jogar na direção inicial da bola, antes dela curvar. Ensine a esperar a curva acontecer antes de comprometer o corpo.",
    coachTip: "Mostre em câmera lenta a diferença entre a trajetória inicial e a trajetória final de um chute com efeito. A visualização ajuda o goleiro a entender o que está lendo.",
    variation: "Misture chutes com efeito e chutes diretos (sem efeito). O goleiro precisa identificar qual é qual nos primeiros metros da trajetória."
  },
  {
    title: "Defesa de Bola Meia Altura — Mergulho Médio",
    icon: "🧤", difficulty: "Intermediário", duration: "12 min",
    focus: "Tomada de decisão rápida entre agarre de pé e mergulho",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a defesa de bolas em meia altura — entre o joelho e o ombro — que são tecnicamente as mais difíceis de defender. Bolas nessa altura exigem uma decisão: mergulhar, agachar ou pegar no ar? Não há uma resposta única — depende da velocidade e da distância. Esse exercício desenvolve a leitura correta dessa situação.",
    steps: [
      "O finalizador chuta de 14 metros para a altura da cintura ou do quadril do goleiro — meia altura.",
      "O goleiro observa a trajetória e decide: se a bola vier forte, não há tempo de agachar — mergulha; se vier média, agacha e pega; se vier lenta, organiza o corpo.",
      "Para mergulhar: o goleiro se joga lateralmente, com as mãos descendo para a bola em trajetória diagonal.",
      "Para agachar: dobra os joelhos, mãos descem na frente do corpo.",
      "Após a defesa, bola no peito, levanta.",
      "Faça 10 chutes de meia altura (5 para cada lado). Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Bolas de meia altura que 'escorregam' entre as mãos e o corpo acontecem quando o goleiro não decide. Ensine: decida e execute. Qualquer dos dois movimentos é melhor que hesitar.",
    coachTip: "A maioria dos goleiros tem preferência por um lado ou pelo mergulho em vez do agachamento. Identifique as fraquezas do goleiro e dê atenção extra a elas.",
    variation: "O finalizador varia a altura em sequência: uma bola baixa, uma média, uma alta. O goleiro não sabe a ordem e precisa ler cada uma."
  },
  {
    title: "Sequência de Quedas — Esquerda, Direita, Esquerda",
    icon: "🥊", difficulty: "Avançado", duration: "15 min",
    focus: "Resistência cardiovascular e repetibilidade técnica sob fadiga",
    materials: ["3 bolas", "3 assistentes posicionados a 45 graus de cada lado"],
    overview: "Treinar a resistência das quedas em sequência rápida e a capacidade de se levantar e cair novamente sem perda de técnica. No jogo, uma sequência de defesas pode exigir quedas consecutivas. O goleiro que fica no chão após a primeira defesa está completamente exposto para as seguintes.",
    steps: [
      "Três bolas são preparadas. O primeiro assistente está à esquerda, o segundo à direita, o terceiro à esquerda novamente.",
      "O primeiro assistente finaliza para o canto baixo esquerdo — o goleiro cai para a esquerda.",
      "Imediatamente (sem esperar o goleiro se levantar completamente), o segundo assistente finaliza para a direita.",
      "O goleiro levanta em movimento e tenta a defesa da segunda bola.",
      "O terceiro assistente já finaliza novamente para a esquerda.",
      "Faça a sequência de 3 quedas. Pausa de 1 minuto e 30 segundos. Repita 4 séries."
    ],
    attention: "A segunda e a terceira finalizações devem ser feitas com o goleiro ainda se recuperando da queda anterior. Se esperar demais, o exercício perde a essência.",
    coachTip: "Observe qual queda fica mais difícil — geralmente a segunda e a terceira têm qualidade inferior à primeira. Isso é normal, mas deve melhorar com o treino.",
    variation: "Aumente para 4 ou 5 bolas em sequência, alternando os lados. Isso torna o exercício fisicamente mais exigente e treina a resistência total."
  },
  {
    title: "Defesa com Uma Mão — Extensão Máxima",
    icon: "🤚", difficulty: "Intermediário", duration: "12 min",
    focus: "Rigidez do punho e direção defensiva do desvio",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a defesa com uma mão nos momentos em que o corpo não alcança a bola com as duas. Bolas nos cantos extremos exigem que o goleiro estique ao máximo e use apenas uma mão para desviar a bola. A técnica de uma mão é diferente da pega com duas — o punho firme e o desvio para fora são os elementos principais.",
    steps: [
      "O finalizador chuta para os cantos mais extremos do gol — propositalmente longe do goleiro, exigindo extensão máxima.",
      "O goleiro mergulha e estende o braço mais próximo ao máximo. A mão deve estar com o punho levemente fechado e os dedos juntos.",
      "Ao tocar a bola, o goleiro empurra para fora (não para o lado e não para trás) — a bola deve sair pela lateral do gol ou pela linha de fundo.",
      "O treinador avalia: a bola saiu para fora? Ou ficou na área perigosamente?",
      "Faça 8 finalizações para cada lado. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Uma mão que empurra a bola para dentro da área é pior do que deixar a bola entrar — cria um rebote perigosíssimo. O desvio SEMPRE deve ser para fora.",
    coachTip: "A posição dos dedos importa: dedos juntos e punho firme deflectem melhor do que dedos abertos e punho frouxo. Treine o posicionamento da mão separadamente antes de adicionar a bola.",
    variation: "Alterne: 3 chutes para o lado direito (goleiro defende com a mão direita), 3 para o esquerdo (mão esquerda). Depois mistura sem aviso qual lado."
  },
  {
    title: "Defesa de Chute Forte — Segurar sem Rebote",
    icon: "🛡️", difficulty: "Intermediário", duration: "12 min",
    focus: "Técnica de braços flexíveis (absorção amortecida)",
    materials: ["Bola", "finalizador com chute potente"],
    overview: "Treinar a absorção de chutes fortes, evitando que a bola rebata perigosamente. Quando um chute forte chega, o instinto é endurecer os braços — mas isso cria o rebote. A técnica correta é ceder levemente, absorvendo o impacto como uma esponja. Este exercício desenvolve a 'mão mole' em chutes fortes.",
    steps: [
      "O finalizador chuta com força de 12 metros, centralizando para facilitar a pega.",
      "O goleiro posiciona as mãos em frente ao corpo, com os cotovelos levemente dobrados — nunca rígidos.",
      "Ao receber a bola, o goleiro 'cede' ligeiramente os cotovelos para trás, absorvendo o impacto em vez de repelir.",
      "Imediatamente após ceder, abraça a bola contra o peito com os dois braços.",
      "Se a bola escorregou das mãos, o treinador avalia: foi o posicionamento das mãos? A dureza do cotovelo? O timing da absorção?",
      "Faça 10 chutes. Pausa de 45 segundos. Repita 3 séries. Aumente a força progressivamente."
    ],
    attention: "Braços rígidos = rebote. Braços que cedem muito = bola passa pelo goleiro. O equilíbrio entre firme e flexível é o que leva tempo para aprender — seja paciente.",
    coachTip: "Use o comando 'CEDE E ABRAÇA' — dois momentos distintos: primeiro cede (absorve), depois abraça (segura). Separar os momentos ajuda o goleiro a executar a sequência correta.",
    variation: "Finalizações variando a parte do corpo que recebe a bola: hora nos braços, hora no peito, hora no abdômen. O goleiro aprende a absorver de qualquer forma."
  },
  {
    title: "Queda Lateral with Bola Jogada pelo Treinador",
    icon: "🤝", difficulty: "Intermediário", duration: "12 min",
    focus: "Reação de contato de curtíssima distância sem antecipação",
    materials: ["Bola", "treinador posicionado ao lado do goleiro"],
    overview: "Treinar a queda lateral em resposta a uma bola jogada pelo lado — situação que acontece em chutes de dentro da área onde não há tempo de reagir. O goleiro precisa cair para o lado sem antecipar, reagindo apenas ao momento em que vê a bola se mover. Isso combina técnica de queda com reação.",
    steps: [
      "O treinador fica ao lado do goleiro, a 1 metro, segurando a bola na altura do quadril do goleiro.",
      "O goleiro fica em prontidão, olhos no treinador.",
      "Sem aviso, o treinador deixa a bola cair ou a empurra levemente para o lado.",
      "O goleiro cai imediatamente para o lado da bola, tenta agarrá-la antes de ela tocar o chão.",
      "A queda deve ser controlada: quadril primeiro, costela, ombro.",
      "Faça 8 quedas para cada lado. Pausa de 30 segundos. Repita 3 séries."
    ],
    attention: "O goleiro não pode antecipar a queda — deve esperar a bola se mover. Se cair antes, o exercício recomeça. A reação é o elemento principal aqui.",
    coachTip: "Comece com a bola muito próxima (50 cm) para que a queda seja quase simultânea ao movimento da bola. Aumente progressivamente a distância para exigir mais deslocamento.",
    variation: "O treinador pode jogar a bola para cima em vez de para o lado — o goleiro deve ler a direção e se adaptar para uma defesa aérea ou de queda conforme a trajetória."
  },
  {
    title: "Defesa Reflexo — Chute de 5 Metros",
    icon: "⚡", difficulty: "Intermediário", duration: "12 min",
    focus: "Agilidade instintiva pura de curta distância",
    materials: ["Bola levemente murchada", "marcação a 5 metros"],
    overview: "Treinar o reflexo puro de defesa em situações de curtíssima distância, onde não há tempo para análise — apenas reflexo. A distância de 5 metros elimina qualquer possibilidade de leitura de trajetória. O goleiro reage ao movimento do corpo do finalizador e ao impacto do chute, não à trajetória da bola.",
    steps: [
      "Marque um cone a 5 metros do gol.",
      "O goleiro assume a posição de prontidão no centro do gol, joelhos bem dobrados, corpo baixo.",
      "O finalizador chuta de 5 metros para qualquer canto — centro, esquerda ou direita, alta ou baixa.",
      "O goleiro reage com o reflexo — não tem tempo de pensar. Braço, perna, corpo — qualquer parte que alcançar a bola.",
      "Após a defesa (ou gol), o goleiro volta ao centro e repete.",
      "Use bola levemente murchada para reduzir o impacto nessa distância.",
      "Faça 8 chutes. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Nunca usar bola dura e chute forte a 5 metros — risco de lesão. A bola deve ser mais mole e o chute moderado, especialmente com goleiros jovens.",
    coachTip: "Esse exercício é sobre criar o hábito de 'encolher' — ficar compacto para cobrir mais espaço em chutes próximos. Goleiro com braços abertos e pernas abertas é mais fácil de vencer de perto.",
    variation: "Aumente para 7 metros com bola normal. O objetivo é a mesma resposta reflexa — sem análise, apenas ação."
  },
  {
    title: "Defesa de Bola na Barreira — Rebote Inesperado",
    icon: "🧱", difficulty: "Intermediário", duration: "15 min",
    focus: "Flexibilidade mental imediata após alteração brusca de ângulo",
    materials: ["Bola", "3 ou 4 jogadores formando barreira"],
    overview: "Treinar a defesa após a bola desviar na barreira, situação muito comum em cobranças de falta. Quando a bola bate na barreira e muda de direção, o goleiro tem frações de segundo para reagir a uma nova trajetória completamente diferente da original.",
    steps: [
      "Monte uma barreira com 3 ou 4 jogadores a 9 metros do gol.",
      "O cobrador bate a falta em direção à barreira propositalmente — para que a bola bata e desvie.",
      "O goleiro observa a bola indo em direção à barreira e aguarda o desvio antes de se mover.",
      "Ao desviar, a bola muda de direção rapidamente — o goleiro precisa reagir ao desvio, não à trajetória original.",
      "Dependendo do desvio, o goleiro cai, mergulha ou apenas se estende.",
      "Faça 10 cobranças (variando para qual parte da barreira a bola vai). Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O erro fatal é o goleiro reagir à trajetória ANTES do desvio. Se ele se jogar antes de a bola bater na barreira, está completamente fora de posição quando o desvio acontecer.",
    coachTip: "Ensine o goleiro a 'congelar' na posição de prontidão até a bola bater na barreira — depois, 100% de explosão para o lado do desvio.",
    variation: "Às vezes a bola não bate na barreira (passa pelo lado ou por baixo). O goleiro que estava esperando o desvio agora precisa defender a trajetória original. Isso treina a flexibilidade da leitura."
  },
  {
    title: "Queda com Rolamento e Nova Defesa",
    icon: "🔄", difficulty: "Intermediário", duration: "12 min",
    focus: "Arremesso do peso corporal sobre os ombros para levantar rápido",
    materials: ["Bola", "2 assistentes"],
    overview: "Treinar a queda com rolamento completo para a recuperação mais rápida possível. O rolamento após a queda é mais rápido do que levantar de qualquer outro jeito — mas precisa ser treinado para não soltar a bola durante o movimento. Esse exercício combina a queda, o rolamento, o levantamento e a defesa seguinte.",
    steps: [
      "O goleiro cai para o lado ao receber a bola do primeiro assistente (bola rolada ou chutada suavemente).",
      "Após a queda, o goleiro realiza um rolamento para trás ou para frente (conforme a orientação do treinador) para se levantar mais rapidamente.",
      "Ao completar o rolamento e ficar em pé, o segundo assistente finaliza imediatamente para o gol.",
      "O goleiro defende a segunda bola ainda em processo de recuperação.",
      "Faça 8 pares (queda + rolamento + defesa). Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O rolamento não pode ser feito com a bola solta — o goleiro a segura contra o peito durante todo o rolamento. Se soltar a bola no rolamento, refaz.",
    coachTip: "O rolamento para frente é mais natural para a maioria. O rolamento para trás é mais difícil mas também mais útil em algumas situações — treine os dois.",
    variation: "Após o rolamento, o goleiro ainda não sabe de que lado vem a segunda bola — os dois assistentes decidem no último momento. Isso acrescenta reação à recuperação."
  },
  {
    title: "Defesa Alta com Dois Braços — Bola Acima da Cabeça",
    icon: "👐", difficulty: "Iniciante", duration: "10 min",
    focus: "Técnica de espalmar verticalmente",
    materials: ["Bola", "assistente"],
    overview: "Treinar a defesa de bolas que passam acima da cabeça do goleiro quando ele não consegue fazer a saída aérea. O goleiro precisa saltar com os dois braços estendidos acima da cabeça e palmar a bola para fora do gol. Essa é a última linha de defesa em cobranças lobadas ou cruzamentos que passaram pela defesa.",
    steps: [
      "O assistente joga a bola para cima, em trajetória que passaria acima da cabeça del goleiro.",
      "O goleiro salta com os dois pés e estende os dois braços acima da cabeça.",
      "Com as palmas abertas e os dedos para cima, o goleiro palma ou desvia a bola para fora — para a linha de fundo ou para o lado.",
      "O desvio deve ser para FORA do gol — para trás ou para os lados — nunca para o centro da área.",
      "Faça 10 defesas. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "Dedos para cima e palmas abertas — dedos para baixo aumentam o risco de a bola entrar. A posição das mãos acima da cabeça precisa ser corrigida no espelho antes do treino.",
    coachTip: "A palmação para fora da barra é mais segura do que tentar pegar — uma tentativa de pega alta que escorrega resulta em gol. Ensine o goleiro: quando alto e difícil, palma.",
    variation: "O assistente varia: bola alta (goleiro palma), bola média (goleiro pega), bola baixa (goleiro cai). O goleiro não sabe a altura e precisa adaptar a defesa."
  },
  {
    title: "Defesa de Cabeceio — Trajetória Desviada",
    icon: "⚽", difficulty: "Avançado", duration: "15 min",
    focus: "Reset visual e foco total na mecânica cervical do cabeceador",
    materials: ["Bola", "1 cruzador", "1 jogador de campo para o cabeceio"],
    overview: "Treinar a defesa de cabeceios — situações em que a bola muda completamente de trajetória no último instante. O cabeceio é imprevisível: pode ir para qualquer canto, pode ser forte ou fraco, pode ir reto ou com efeito. O goleiro precisa resetar toda a leitura da trajetória anterior e reagir à nova.",
    steps: [
      "O cruzador envia um cruzamento. Um jogador de campo cabeceia em direção ao gol.",
      "O goleiro fica parado até o momento do cabeceio — não vai à bola do cruzamento.",
      "No momento do cabeceio, o goleiro reage à nova trajetória: mergulha, salta, ou fica parado conforme o destino da bola.",
      "O foco é no 'reset': esquecer onde estava a bola no cruzamento e focar onde vai a bola do cabeceio.",
      "Faça 10 cruzamentos com cabeceio. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Cabeceios fracos e lentos são frequentemente mais difíceis de defender que cabeceios fortes — a trajetória lenta e amortecida é difícil de ler e o goleiro tende a antecipar errado.",
    coachTip: "Instrua o goleiro a focar no pescoço do jogador que vai cabecear — o pescoço indica a direção do cabeceio com mais precisão do que os pés ou os ombros.",
    variation: "O jogador pode ou não cabecear (50% das vezes deixa a bola passar). O goleiro enfrenta incerteza: terá desvio? Isso exige que ele se mantenha em prontidão durante todo o cruzamento."
  },
  {
    title: "Defesa de Pênalti — Técnica de Queda no Pênalti",
    icon: "🎯", difficulty: "Avançado", duration: "15 min",
    focus: "Extension lateral máxima e decolagem no milissegundo do contato",
    materials: ["Bola", "marcação do ponto de pênalti"],
    overview: "Treinar especificamente a queda e a extensão do corpo no pênalti. A defesa de pênalti exige uma queda diferente das demais — o goleiro se joga mais cedo, a distância é maior e o corpo precisa cobrir o máximo possível.",
    steps: [
      "O goleiro posiciona-se na linha do gol, levemente adiantado (30 cm à frente).",
      "O cobrador posiciona-se no ponto de pênalti e cobra.",
      "O goleiro inicia a queda no momento do contato do pé com a bola — nem antes, nem depois.",
      "A queda é mais longa do que em outros mergulhos: o goleiro se projeta horizontalmente, com o corpo totalmente estendido.",
      "O braço de baixo fica totalmente estendido, paralelo ao chão. O braço de cima acompanha para cobrir a área acima.",
      "Após a defesa (ou gol), analisa: o timing estava certo? A extensão foi máxima? O corpo cobriu o canto corretamente?",
      "Faça 10 cobranças. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "No pênalti, a queda precisa ser longa e horizontal — não apenas para o lado. O goleiro que cai para o lado sem se projetar para frente cobre menos espaço.",
    coachTip: "A extensão máxima no pênalti é o que distingue uma defesa de um quase. Treine o goleiro a 'congelar' no ponto de extensão máxima por um instante — isso é a posição ideal.",
    variation: "O cobrador varia entre cobranças fortes e colocadas. O timing da queda muda: para a bola forte, a queda acontece junto com o chute; para a colocada, um pouco depois."
  },
  {
    title: "Defesa com o Pé — Bloqueio Rasteiro",
    icon: "👟", difficulty: "Intermediário", duration: "12 min",
    focus: "Postura aberta e rígida usando a sola interna do calçado de lado",
    materials: ["Bola", "finalizador"],
    overview: "Treinar o bloqueio com os pés em situações de curta distância onde as mãos não chegam a tempo. O pé bloqueando uma bola rasteira é muitas vezes a única defesa possível em finalizações muito próximas ou em ricochetes inesperados.",
    steps: [
      "O finalizador chuta de 4 a 6 metros, sempre rasteiro e para os lados do goleiro.",
      "O goleiro usa as mãos para o que conseguir alcançar. Para as bolas que chegam pelo lado dos pés (muito rasteiras e laterais), usa o pé para bloquear.",
      "O bloqueio com o pé: o goleiro estende a perna mais próxima da bola e coloca o pé de lado (sola do pé virada para a bola), bloqueando.",
      "Após o bloqueio com o pé, cobre a bola imediatamente com as mãos.",
      "Faça 10 chutes. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "O bloqueio com o pé deve ser com o pé de lado (como uma barreira) — nunca com a ponta do pé, que desviar a bola de forma imprevisível.",
    coachTip: "Goleiros não gostam de trabalhar o bloqueio com os pés — é visto como 'não técnico'. Mas em situações de 1x1 rasteiro próximo, o pé salva mais gols do que qualquer outro gesto.",
    variation: "O finalizador dribla antes de chutar — o goleiro não sabe de que lado vem a bola e precisa usar mãos ou pé conforme onde a bola for."
  },
  {
    title: "Queda de Costas — Defesa de Bola que Passou",
    icon: "🔄", difficulty: "Avançado", duration: "15 min",
    focus: "Reset mental e mergulho reverso desesperado",
    materials: ["Bola", "assistente atrás da linha do gol"],
    overview: "Treinar a defesa de bolas que parecem ter entrado mas ainda estão na linha ou acabaram de cruzar. O goleiro que saiu da posição e a bola voltou pelo lado exige uma queda diferente — mais para trás do que para o lado.",
    steps: [
      "O assistente rola uma bola lentamente pelo chão em direção ao gol, passando pelo goleiro.",
      "O goleiro está levemente desposicionado (simulou uma saída prévia) e percebe a bola indo para o gol atrás dele.",
      "O goleiro se vira rapidamente e cai na direção da bola, tentando alcançá-la antes de ela cruzar completamente a linha.",
      "O toque pode ser com a mão, o pé ou qualquer parte do corpo — apenas impedir que a bola entre.",
      "Faça 8 repetições. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "Em situações reais, o goleiro muitas vezes não sabe se a bola cruzou a linha ou não. Treine a mentalidade de 'sempre tentar até o fim' — nunca desistir.",
    coachTip: "Mesmo que a bola já tenha entrado, o gesto de tentar salvar é fundamental — ele pode tirar a bola após ela ter cruzado a linha se o árbitro não viu. Mentalidade de 'lutar até o fim'.",
    variation: "Aumente a velocidade da bola — o goleiro tem menos tempo para girar e cair. Em algum ponto, a bola será impossível de salvar — mas o goleiro aprende o limite do que é possível."
  },
  {
    title: "Defesa de Voleio — Bola no Ar antes de Chutar",
    icon: "⚽", difficulty: "Avançado", duration: "14 min",
    focus: "Equilíbrio em prontidão e atraso do salto até a definição do contato",
    materials: ["Bola", "1 finalizador"],
    overview: "Treinar a defesa de chutes de voleio, que têm trajetórias imprevisíveis por conta da rotação adquirida no contato. Um voleio pode subir, descer, ir reto ou curvar — e o goleiro precisa ler esse movimento em frações de segundo.",
    steps: [
      "Um assistente joga a bola no ar para o finalizador, que faz o voleio de dentro da área.",
      "O goleiro fica em prontidão, corpo baixo, observando.",
      "O goleiro aguarda o contato do pé com a bola antes de iniciar qualquer movimento de queda.",
      "Após o contato, lê a trajetória rapidamente e decide o tipo de defesa.",
      "Se a bola for muito imprevisível, o goleiro fica parado e reage ao destino final — às vezes esperar é melhor do que ir na direção errada.",
      "Faça 10 voleios. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Voleios podem ir para qualquer direção. O goleiro que se jogar antes de ver o contato vai ser pego do lado errado frequentemente. Paciência é a palavra-chave.",
    coachTip: "Mostre ao goleiro que esperar 0,1 segundo a mais pode ser a diferença entre defender e ir para o lado errado. No voleio, essa fração de segundo de espera é sempre válida.",
    variation: "O finalizador alterna entre voleio e domínio + chute. O goleiro não sabe qual será — observa o movimento e reage ao tipo de chute que está vindo."
  },
  {
    title: "Defesa de Bicicleta — Trajetória Invertida",
    icon: "🤸", difficulty: "Avançado", duration: "15 min",
    focus: "Mapeamento tático de chutes descendentes inclinados",
    materials: ["Bola", "1 jogador que faz bicicleta", "1 cruzador"],
    overview: "Treinar a defesa de bicicletas — chutes em que a bola vem numa trajetória descendente inesperada e com rotação imprevisível. Bicicletas são difíceis de defender porque a trajetória inicial é descendente e exigem que o goleiro ajuste a leitura.",
    steps: [
      "O cruzador faz um cruzamento para dentro da área. O jogador de campo tenta a bicicleta.",
      "O goleiro observa o movimento do jogador que vai fazer a bicicleta e aguarda o contato.",
      "Ao ver o contato, lê a trajetória: se a bola for descendente e para o canto, precisa de queda rápida; se for alta, salto.",
      "A defesa é executada conforme a trajetória lida.",
      "O treinador analisa: o goleiro esperou o contato? Leu corretamente a trajetória?",
      "Faça 8 tentativas de bicicleta por série. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Muitos goleiros se assustam com o movimento do jogador fazendo bicicleta e se jogam antes do chute. Ensine a focar na bola, não no movimento do corpo do jogador.",
    coachTip: "Bicicletas feitas perto do gol têm trajetória rápida e curta — o goleiro precisa reagir mais rápido. Bicicletas de longe dão mais tempo mas são mais imprevisíveis.",
    variation: "Misture bicicletas com cabeceios no mesmo exercício. O goleiro não sabe se o jogador vai cabecear ou fazer bicicleta — precisa ler em tempo real."
  },
  {
    title: "Queda e Defesa Simultânea — Dois Finalizadores",
    icon: "👥", difficulty: "Avançado", duration: "15 min",
    focus: "Priorização de chutes em tempo real sob sobrecarga de informação",
    materials: ["2 bolas", "2 finalizadores"],
    overview: "Treinar a situação em que o goleiro precisar decidir qual dos dois chutes defender e executar a queda para o lado correto. Dois finalizadores criam uma sobrecarga de informação que replica o ambiente de pressão de jogo.",
    steps: [
      "Dois finalizadores posicionam-se a 45 graus, um de cada lado, a 10 metros.",
      "Ao sinal do treinador, os dois chutam quase simultaneamente (0,5 segundo de diferença).",
      "O goleiro defende o primeiro chute com uma queda lateral.",
      "Imediatamente se levanta (ou apenas se reposiciona) e tenta a defesa do segundo chute.",
      "Faça 10 pares de finalizações. Pausa de 1 minuto e 30 segundos. Repita 3 séries."
    ],
    attention: "O goleiro vai levar o segundo gol frequentemente no início — isso é esperado. O objetivo não é defender os dois, mas aprender a se recuperar rapidamente do primeiro.",
    coachTip: "Com o tempo, o goleiro começa a perceber o padrão de qual chute vem primeiro. Isso é leitura de jogo — ele estará melhorando quando começar a antecipar qual vai defender.",
    variation: "Os dois finalizadores chutam exatamente ao mesmo tempo. O goleiro precisa escolher um dos dois — qualquer escolha é válida, desde que seja rápida e decisiva."
  },
  {
    title: "Defesa de Chute de Fora da Área — Bola em Velocidade",
    icon: "⚽", difficulty: "Intermediário", duration: "15 min",
    focus: "Manutenção do posicionamento adiantado para encurtar a meta",
    materials: ["Bola", "finalizador a 20-22 metros"],
    overview: "Treinar a defesa de chutes de longa distância, que chegam com alta velocidade e frequentemente com efeito imprevisível. Nesses chutes, o goleiro tem entre 0,6 e 0,9 segundo para reagir.",
    steps: [
      "O finalizador posiciona-se a 20 a 22 metros e chuta com força máxima.",
      "O goleiro posiciona-se 1 metro à frente da linha do gol — isso reduz os ângulos e aumenta o tempo de reação.",
      "A posição de prontidão é fundamental: joelhos bem dobrados, peso levemente à frente, braços na altura dos quadris.",
      "Ao ver o chute, o goleiro reage sem antecipar — espera a trajetória se definir nos primeiros metros.",
      "A queda é executada com máxima extensão — esses chutes geralmente vão para os cantos.",
      "Faça 8 finalizações por série. Pausa de 1 minuto. Repita 4 séries."
    ],
    attention: "Para chutes de fora da área, o goleiro que está exatamente na linha do gol tem menos tempo de reação do que o que está adiantado. O posicionamento correto é 1 a 1,5 metro à frente.",
    coachTip: "Mostre ao goleiro que para um chute de 20 metros a 90 km/h, o tempo de voo é de 0,8 segundo. 0,2 s para reagir, 0,6 s para executar. Isso é pouco — e justifica o posicionamento adiantado.",
    variation: "Misture chutes fortes com chutes colocados de fora da área. A bola colocada é mais lenta mas curva — exige uma leitura completamente diferente do chute forte."
  },
  {
    title: "Defesa Sequencial — 5 Chutes sem Pausa",
    icon: "🥵", difficulty: "Avançado", duration: "15 min",
    focus: "Resistência anaeróbia e consistência pós-queda",
    materials: ["5 bolas", "1 finalizador"],
    overview: "Treinar a resistência de defesa em alta intensidade — 5 chutes seguidos com o mínimo de tempo entre eles. Isso testa e desenvolve a qualidade da queda e da defesa quando o goleiro está fisicamente exigido.",
    steps: [
      "O finalizador posiciona-se a 12 metros com 5 bolas enfileiradas.",
      "Ao sinal, chuta a primeira bola. O goleiro defende.",
      "Imediatamente, o finalizador chuta a segunda — sem esperar o goleiro se reposicionar completamente.",
      "O intervalo entre os chutes é de 2 segundos — o goleiro está sempre se levantando ou reposicionando.",
      "Os 5 chutes acontecem em menos de 15 segundos no total.",
      "Faça 4 séries de 5 chutes. Pausa de 2 minutos entre as séries."
    ],
    attention: "Observe a qualidade da queda da 1ª à 5ª defesa. Se cair muito a partir da 3ª, o goleiro precisa trabalhar mais resistência física específica de goleiro.",
    coachTip: "As finalizações devem variar em direção: não todas para o mesmo lado — isso tornaria o exercício mais fácil e menos efetivo. Varie cada chute.",
    variation: "Aumente para 7 ou 8 bolas. A 6ª e 7ª defesas são as mais valiosas — elas mostram a real capacidade de manutenção técnica sob fadiga."
  },
  {
    title: "Mergulho Atrás do Corpo — Extensão para Trás",
    icon: "🔙", difficulty: "Avançado", duration: "16 min",
    focus: "Balanço abdominal e flexibilidade de transição oposta",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a defesa de bolas que passam atrás do corpo do goleiro — quando o chute engana o goleiro que se jogou para o lado errado e a bola vai pelo outro lado. Essa extensão para trás exige muita flexibilidade e força lombar.",
    steps: [
      "O goleiro começa a se jogar para um lado (o treinador indica 'esquerda' antes do chute).",
      "O finalizador chuta para o lado OPOSTO (direita) — enganando o goleiro.",
      "O goleiro, já em movimento para a esquerda, precisa estender o braço direito para trás do corpo tentando alcançar a bola.",
      "A extensão para trás: o braço vai para o lado oposto ao movimento do corpo, cotovelo semiflexionado.",
      "O goleiro aceita que vai levar muito gol nesse exercício — o objetivo é aprender o gesto de extensão.",
      "Faça 8 repetições. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Esse é um exercício de extensão e flexibilidade — a coluna trabalha muito. Goleiros com problemas lombares devem fazer com acompanhamento médico.",
    coachTip: "Nos primeiros treinos, o goleiro raramente vai alcançar a bola — o objetivo é aprender o gesto, não necessariamente defender. A defesa vem depois, quando o movimento já está automatizado.",
    variation: "O treinador decide aleatoriamente se o chute vai para o lado anunciado ou para o oposto (50/50). O goleiro não sabe se será enganado ou não — mais parecido com o jogo real."
  },
  {
    title: "Defesa de Cabeçada Próxima — Reflexo Total",
    icon: "⚡", difficulty: "Avançado", duration: "15 min",
    focus: "Posicionamento compacto com pernas juntas a curtíssima distância",
    materials: ["Bola", "1 jogador para o cabeceio"],
    overview: "Treinar a defesa de cabeceios feitos de muito perto do gol, onde o tempo de reação é mínimo. Quando um jogador cabeceia de 3 a 5 metros, o goleiro tem praticamente 0,2 a 0,3 segundo para reagir — é reflexo puro.",
    steps: [
      "O cruzador faz um centro alto. Um atacante posiciona-se a 4 metros do gol para cabecear.",
      "O goleiro fica em prontidão no centro, corpo compacto e baixo.",
      "O atacante cabeceia com força para qualquer canto.",
      "O goleiro reage com reflexo total — qualquer parte do corpo que alcançar.",
      "Não há instrução técnica específica aqui: o objetivo é desenvolver o reflexo de fechar o corpo e reagir.",
      "Faça 10 cabeceios por série. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O atacante não deve usar toda a força nos cabeceios — especialmente com goleiros jovens. A distância de 4 metros com cabeceio forte é muito perigosa. Comece com força moderada.",
    coachTip: "Goleiros que defendem bem cabeceios próximos têm o hábito de ficar com o corpo compacto (braços fechados, pernas juntas) em vez de abertos. Menos espaço entre os membros = menos chance da bola passar.",
    variation: "Aumente a distância para 6 metros — mais tempo, mas a técnica é a mesma. Depois reduza para 3 metros para o reflexo máximo."
  },
  {
    title: "Queda Lateral com Faixa — Resistência Adicionada",
    icon: "🎗️", difficulty: "Avançado", duration: "15 min",
    focus: "Músculos posturais e explosão física no mergulho contrastado",
    materials: ["Faixa elástica (resistência lateral)", "bola"],
    overview: "Usar resistência elástica para tornar o mergulho lateral mais difícil, desenvolvendo a força específica do movimento de queda. Após treinar com resistência, o mergulho sem ela parece muito mais fácil e rápido.",
    steps: [
      "Prenda uma faixa elástica na cintura do goleiro, fixada ao poste do lado oposto ao mergulho.",
      "O goleiro executa mergulhos laterais normais para o lado da resistência.",
      "A faixa puxa o goleiro de volta ao centro, tornando o mergulho mais lento e exigente.",
      "Faça 5 mergulhos com resistência. Pause 30 segundos. Retire a faixa e faça 5 mergulhos sem resistência.",
      "Observe: o goleiro se sente mais rápido sem a faixa?",
      "Repita 3 rodadas (5 com + 5 sem). Pausa de 1 minuto entre as rodadas."
    ],
    attention: "A faixa não deve ser tão forte que impeça o goleiro de completar o mergulho. Deve ser desafiadora, não impossível — resistência moderada no início.",
    coachTip: "O efeito de contraste é o mais valioso aqui: após a faixa, os músculos 'se lembram' de fazer mais força e o mergulho fica mais explosivo. Use esse efeito a seu favor no final do treino.",
    variation: "Coloque a faixa no tornozelo em vez da cintura — isso muda o ponto de resistência e trabalha músculos diferentes da cadeia de movimento da queda."
  },
  {
    title: "Defesa em Pé — Bloqueio com o Corpo",
    icon: "🧱", difficulty: "Intermediário", duration: "12 min",
    focus: "Formação de barreira sólida na meta compactando os membros",
    materials: ["Bola levemente murchada ou de espuma", "finalizador de curta distância"],
    overview: "Treinar o bloqueio em pé para chutes muito próximos, onde não há tempo de cair. Em situações de curta distância (até 3 metros), às vezes a melhor defesa é simplesmente deixar a bola bater no corpo.",
    steps: [
      "O finalizador posiciona-se a 2 a 3 metros do goleiro.",
      "O goleiro fica em prontidão — joelhos dobrados, corpo compacto, braços levemente fechados.",
      "O finalizador chuta para qualquer parte do corpo do goleiro.",
      "O goleiro não cai — absorve a bola com o corpo, braços ou pernas, ficando em pé.",
      "Após o bloqueio, abraça a bola ou a controla e distribui.",
      "Faça 10 chutes. Pausa de 45 segundos. Repita 3 séries."
    ],
    attention: "Nunca use bola dura e chute forte a 2 metros — risco de lesão séria. O finalizador deve controlar a força. Use bola de espuma ou levemente murchada no início.",
    coachTip: "O goleiro compacto é como um muro — quanto mais fechado o corpo, menor o espaço para a bola passar. Treine a posição de 'muralha': braços juntos ao corpo, pernas semifechadas.",
    variation: "Alterne: chute para o corpo (goleiro fica em pé) e chute para o canto (goleiro cai). O goleiro precisa identificar qual situação é cada uma e reagir corretamente."
  },
  {
    title: "Queda Baixa — Defesa Abaixo dos Joelhos",
    icon: "🧤", difficulty: "Intermediário", duration: "12 min",
    focus: "Deslizamento paralelos ao solo para botes rápidos",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a queda para bolas muito baixas — que passam rente ao chão — que exigem uma queda ainda mais baixa do que o mergulho padrão. Bolas que vão pelo chão no canto baixo do gol exigem que o goleiro se projete quase horizontalmente.",
    steps: [
      "O finalizador chuta bolas rasteiras para os cantos baixos, sempre pelo chão.",
      "O goleiro mergulha mais baixo do que no mergulho padrão — o corpo fica quase paralelo ao chão durante a queda.",
      "A pega é feita com as mãos abaixo da linha dos joelhos, dedos apontando para baixo.",
      "A bola entra nas mãos e é puxada contra o abdômen ou peito.",
      "Após a pega, o goleiro levanta rapidamente.",
      "Faça 8 finalizações para cada lado. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Bolas rasteiras no canto baixo são mais difíceis para goleiros altos — eles tendem a não se abaixar o suficiente. Goleiros altos precisam de mais atenção nesse exercício.",
    coachTip: "O truque para bolas muito rasas: o goleiro se 'joga para baixo', não apenas para o lado. O quadril vai para baixo antes de ir para o lado — isso cria o ângulo correto de queda.",
    variation: "Misture chutes rasteiros com chutes de meia altura do mesmo lado. O goleiro não sabe a altura e precisa ler e adaptar a queda em tempo real."
  },
  {
    title: "Defesa de Bola com Spin — Trajetória Lateral",
    icon: "🌀", difficulty: "Avançado", duration: "15 min",
    focus: "Paciência visual para acompanhar desvios da parábola curvílinea",
    materials: ["Bola", "finalizador com técnica de efeito"],
    overview: "Treinar a defesa de bolas com spin lateral intenso, que 'caminham' no ar e mudam de direção durante o voo. Esse tipo de chute é muito difícil de defender porque o goleiro não pode prever o destino final pelo início.",
    steps: [
      "O finalizador chuta com muita força de efeito lateral, de 16 a 18 metros.",
      "O goleiro observa a rotação da bola ao sair do pé: rotação para dentro = vai curvar para o gol; rotação para fora = vai abrir.",
      "O goleiro aguarda a bola curvar antes de se jogar — não reage à trajetória inicial.",
      "A queda acontece quando a trajetória final está definida — geralmente nos últimos 3 metros.",
      "Faça 10 chutes com efeito intenso. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Goleiros jovens se jogam na direção inicial da bola com efeito e frequentemente se jogam para o lado errado. Ensine: observe a rotação, espere a curva, então reaja.",
    coachTip: "Uma bola com spin intenso pode mudar 1 metro ou mais de direção durante o voo. Um goleiro no centro que espera a curva defenderá mais facilmente do que um que foi para o lado cedo.",
    variation: "Misture bolas com efeito e bolas sem efeito. O goleiro precisa identificar qual é qual logo nos primeiros metros e ajustar a estratégia de defesa."
  },
  {
    title: "Defesa de Chute de Ângulo Fechado",
    icon: "📐", difficulty: "Intermediário", duration: "12 min",
    focus: "Mapeamento bisectriz de ângulo da linha de fundo e do poste",
    materials: ["Bola", "finalizador posicionado na lateral extrema"],
    overview: "Treinar a defesa de chutes de ângulo fechado, onde o espaço disponível para o chutador é muito pequeno. O posicionamento correto do goleiro nessa situação é diferente do 1x1 frontal.",
    steps: [
      "O finalizador posiciona-se na lateral extrema, em ângulo muito fechado (quase na linha de fundo).",
      "O goleiro fecha o ângulo posicionando-se entre a bola e o poste mais próximo — cobrindo o canto próximo.",
      "O finalizador chuta. As opções são: pelo lado do goleiro (canto próximo), levantado (cobertura do goleiro), ou cruzado (canto longe).",
      "O goleiro deve cobrir o canto próximo com o corpo e ter os braços prontos para o chute cruzado.",
      "Faça 10 chutes de cada lado. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Em ângulo fechado, o erro mais comum é o goleiro ficar muito no centro — isso abre o canto próximo. O posicionamento correto é perto do poste próximo.",
    coachTip: "Ensine a regra do ângulo fechado: 'Feche o canto próximo com o corpo, cubra o canto longe com os braços'. Essa é a referência tática para essa situação.",
    variation: "O finalizador pode optar por cruzar a bola para um colega ao invés de chutar. O goleiro que fechou demais o ângulo próximo agora precisa sair para o cruzamento."
  },
  {
    title: "Defesa de Tiro Livre Direto — Bola na Barreira e no Gol",
    icon: "⚽", difficulty: "Intermediário", duration: "15 min",
    focus: "Posicionamento relativo à barreira e tempo espacial de vôo",
    materials: ["Bola", "cobrador de falta, jogadores de barreira"],
    overview: "Treinar a defesa de cobranças de falta diretas, que variam entre ir por cima da barreira, pelo lado da barreira ou com efeito. O goleiro precisa ler a intenção do cobrador e cobrir o lado descoberto.",
    steps: [
      "O cobrador posiciona-se a 20-25 metros. O goleiro monta a barreira com jogadores.",
      "O goleiro posiciona-se para cobrir o lado oposto à barreira — o espaço que ela não cobre.",
      "O cobrador cobra: ora por cima da barreira (bola alta), ora pelo lado (rasteiro ou médio).",
      "Para a bola por cima: o goleiro salta para alcançar a bola que desce atrás da barreira.",
      "Para a bola pelo lado: o goleiro mergulha para o lado descoberto.",
      "Para a bola com efeito: o goleiro lê a rotação e aguarda a curva.",
      "Faça 10 cobranças. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O goleiro não pode ficar muito perto da barreira — precisa de espaço para reagir à bola que vai por cima ou que desvia. A distância correta é 1 a 2 metros atrás da barreira.",
    coachTip: "Combine com o cobrador: 30% das vezes cobra por cima, 40% pelo lado, 30% com efeito. Essa distribuição replica o que acontece em jogos reais.",
    variation: "Um jogador da barreira abre no último segundo. O goleiro precisa reagir à nova abertura na barreira — situação muito comum em faltas ensaiadas."
  },
  {
    title: "Queda Frontal — Defesa de Bola Rasteira pelo Centro",
    icon: "🛡️", difficulty: "Iniciante", duration: "10 min",
    focus: "Técnica de muralha corporal integrando joelhos e calcanhares",
    materials: ["Bola"],
    overview: "Treinar a postura correta ao pegar bolas rasteiras que vêm pelo centro, com o goleiro caindo em posição de barreira. Essa técnica garante que mesmo que a bola escape das mãos, o corpo inteiro forma uma muralha.",
    steps: [
      "O treinador rola a bola pelo centro em diferentes velocidades.",
      "O goleiro se abaixa até o joelho, formando a posição de barreira: joelho no chão, pés juntos, mãos à frente.",
      "As mãos recebem a bola com os dedos apontados para baixo e as palmas abertas.",
      "Ao receber, puxam a bola contra o abdômen e o goleiro a abraça.",
      "O joelho fechado garante que a bola não passe por baixo das mãos.",
      "Faça 10 repetições. Pausa de 30 segundos. Repita 3 séries."
    ],
    attention: "Nunca deixar um espaço entre as pernas quando pegar bola central — é um erro clássico que resulta em gol 'no estilo de saias'. Joelhos e tornozelos juntos.",
    coachTip: "Ensine que a posição de barreira é para QUALQUER bola central, independente da velocidade. Goleiros tendem a usar posição de barreira apenas para bolas lentas — corrija isso.",
    variation: "Varie a trajetória: ora pelo centro exato, ora ligeiramente para os lados. O goleiro decide: barreira ou mergulho?"
  },
  {
    title: "Defesa de Chute de Dentro da Área — Bola de Área",
    icon: "🥅", difficulty: "Avançado", duration: "16 min",
    focus: "Tempo de reação relâmpago de curta distância",
    materials: ["Bola", "1 jogador finalizando de dentro da área"],
    overview: "Treinar a defesa de finalizações feitas de dentro da grande área, onde o tempo de reação é muito menor e a bola pode vir de qualquer ângulo e altura. Essa é a situação mais comum de gol no futebol.",
    steps: [
      "O finalizador recebe a bola dentro da área e finaliza de diferentes posições: centro, lateral, oblíqua.",
      "O goleiro ajusta sua posição conforme a posição do finalizador dentro da área.",
      "Ao ver o chute, reage com o tipo de queda adequado para aquela trajetória.",
      "Varie entre: canto baixo (mergulho), canto alto (salto + extensão), centro (pega ou bloqueia).",
      "Faça 12 finalizações variadas. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Finalizações de dentro da área são de alto impacto — use bola normal mas comece com chutes moderados e aumente progressivamente.",
    coachTip: "O posicionamento do goleiro conforme o finalizador muda de posição dentro da área é o que diferencia goleiros táticos de goleiros apenas técnicos. Treine esse ajuste de posição.",
    variation: "Adicione um segundo jogador que pode receber passe ou chutar — o goleiro não sabe qual dos dois vai finalizar."
  },
  {
    title: "Defesa de Bola Lobada — Chute com Parábola",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Equilíbrio de posicionamento para evitar lobs fáceis",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a defesa de chutes lobados em parábola — aqueles que passam por cima do goleiro tentando entrar no canto alto. O goleiro precisa ler cedo a trajetória descendente da bola.",
    steps: [
      "O finalizador chuta com trajetória lobada de 15 a 20 metros, tentando colocar a bola no canto superior.",
      "O goleiro observa a trajetória e decide: se a bola for alcançável com salto, salta; se for muito alta, recua para a linha do gol.",
      "Para o salto: o goleiro salta, estende o braço acima da cabeça e tenta palmar ou pegar.",
      "Para o recuo: o goleiro recua rapidamente até a linha do gol e tenta a pega ou desvio.",
      "Faça 10 chutes lobados. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Goleiros adiantados são mais vulneráveis ao lob — ensine o equilíbrio entre avançar (para fechar ângulo) e não avançar demais (para não ser lobado facilmente).",
    coachTip: "O lob bem colocado é quase impossível de defender quando o goleiro está muito adiantado. Use esse exercício para calibrar o quanto o goleiro avança em situações de 1x1.",
    variation: "Misture lobs e chutes diretos: o goleiro não sabe qual vem. Para o chute direto, avança; para o lob, recua. O finalizador decide no último momento."
  },
  {
    title: "Defesa Canto a Canto — Dois Mergulhos Alternados",
    icon: "🥵", difficulty: "Avançado", duration: "15 min",
    focus: "Explosão lateral consecutiva usando o coice do quadril de decolagem",
    materials: ["2 bolas", "2 assistentes nos cantos extremos"],
    overview: "Treinar dois mergulhos consecutivos para lados opostos, testando a capacidade do goleiro de levantar do primeiro mergulho e já iniciar o segundo com máxima explosão lateral repetida.",
    steps: [
      "Dois assistentes posicionam-se nos cantos extremos do gol, a nível baixo.",
      "O primeiro chuta para o canto direito — goleiro mergulha à direita.",
      "Assim que o goleiro tocar o chão, o segundo chuta para o canto esquerdo.",
      "O goleiro usa o impulso do braço de baixo para levantar em movimento e já iniciar o mergulho para a esquerda.",
      "O par de mergulhos deve acontecer em menos de 3 segundos.",
      "Faça 6 pares. Pausa de 2 minutos. Repita 3 séries."
    ],
    attention: "O segundo chute não pode esperar o goleiro estar completamente em pé — deve ser feito enquanto o goleiro ainda está no processo de levantamento. Isso é intencional.",
    coachTip: "O impulso de levantar do primeiro mergulho pode ser usado para alimentar o segundo — como uma mola. Treine o goleiro a sentir esse aproveitamento de energia.",
    variation: "Adicione um terceiro chute (volta para a direita) — tornando o exercício ainda mais exigente fisicamente. 3 mergulhos em menos de 5 segundos."
  },
  {
    title: "Defesa Parcial — Bola que Sobra na Área",
    icon: "🗣️", difficulty: "Intermediário", duration: "12 min",
    focus: "Foco tático imediato na contenção pós-rebote e vigilância",
    materials: ["Bola murchada", "2 jogadores de campo"],
    overview: "Treinar o que fazer quando a defesa foi parcial — a bola rebateu e ficou viva na área. Após uma defesa parcial, o goleiro precisa se recuperar rapidamente e cobrir a segunda finalização.",
    steps: [
      "O primeiro jogador finaliza. O goleiro faz a defesa, mas propositalmente a defesa fica 'viva' — a bola cai à frente.",
      "Dois jogadores de campo entram para disputar a bola que ficou viva.",
      "O goleiro, após a defesa parcial, deve imediatamente se reposicionar para cobrir a segunda finalização.",
      "Os jogadores disputam a bola viva e um deles finaliza novamente.",
      "O goleiro tenta defender a segunda finalização.",
      "Faça 8 repetições. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O goleiro não pode 'relaxar' após a primeira defesa. O maior perigo é o momento entre a primeira defesa e a segunda finalização — momento em que o goleiro está mais vulnerável.",
    coachTip: "Ensine o goleiro a gritar 'BOLA VIVA!' após uma defesa parcial. Isso alerta a defesa e coloca o goleiro mentalmente no modo de vigilância para a segunda chance.",
    variation: "Os jogadores de campo estão mais perto (3 metros da bola viva). A pressão aumenta e o tempo de recuperação do goleiro diminui."
  },
  {
    title: "Defesa Reflexo com Bola de Tênis",
    icon: "🟢", difficulty: "Avançado", duration: "10 min",
    focus: "Reflexos palmares acelerados de dedo e acompanhamento de pequenos alvos",
    materials: ["6 bolas de tênis"],
    overview: "Usar bolas de tênis para treinar o reflexo de defesa em alta velocidade com bolas menores. A bola de tênis é mais rápida e menor do que a de futebol — defender ela exige mais precisão e velocidade.",
    steps: [
      "O assistente posiciona-se a 4 metros do goleiro com 6 bolas de tênis.",
      "Joga as bolas de tênis uma a uma em sequência rápida, variando altura e lado.",
      "O goleiro tenta pegar ou deflectir cada bola de tênis.",
      "O foco é a posição das mãos e a velocidade de reação dos dedos.",
      "Faça séries de 6 bolas, 4 séries, 30 segundos de pausa."
    ],
    attention: "O goleiro não pode fechar os olhos ao receber a bola de tênis — instinto de proteção. Se fechar, reduza a velocidade dos arremessos até o conforto aumentar.",
    coachTip: "Após 3 séries com bola de tênis, faça 1 série com bola de futebol normal. O goleiro vai perceber que a bola de futebol parece 'enorme' e lenta — esse contraste melhora a defesa.",
    variation: "Arremesse duas bolas de tênis ao mesmo tempo — o goleiro tenta pegar pelo menos uma. Isso treina atenção dividida e decisão rápida."
  },
  {
    title: "Defesa de Escanteio Cobrado com Efeito",
    icon: "🌀", difficulty: "Avançado", duration: "15 min",
    focus: "Cálculo espacial antecipado da curva aérea de cantos",
    materials: ["Bola", "cobrador com técnica de efeito"],
    overview: "Treinar a defesa de escanteios cobrados com efeito intenso, onde a bola curva significativamente durante o voo. O goleiro precisa sair calculando onde a bola estará, não onde de fato ela inicia.",
    steps: [
      "O cobrador posiciona-se no escanteio e cobra com efeito intenso para dentro (bola que vai curvar para o gol).",
      "O goleiro lê a trajetória inicial e calcula onde a bola terminará após a curva.",
      "Se decidir sair: vai para onde a bola estará, não para onde a bola está no momento.",
      "Se decidir ficar: posiciona-se no centro e espera a bola curvar para reagir.",
      "O treinador analisa: o goleiro leu a curva corretamente?",
      "Faça 10 cobranças. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Escanteios com efeito para dentro são os mais perigosos — podem entrar direto. O goleiro precisa estar preparado para defender a bola mesmo sem toque anterior.",
    coachTip: "Ensine o goleiro a observar o ângulo do pé do cobrador: se o pé 'abraça' a bola por trás, vai ter efeito para dentro. Esse detalhe técnico do cobrador é o sinal de leitura.",
    variation: "Alterne entre escanteio com efeito para dentro e escanteio aberto (saindo). A leitura do tipo de escanteio muda completamente a decisão do goleiro."
  },
  {
    title: "Defesa em Posição Baixa — Goleiro Agachado",
    icon: "🧘", difficulty: "Avançado", duration: "12 min",
    focus: "Poder explosivo e força muscular de perna de decolagem sem extensão primária",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a defesa partindo de uma posição propositalmente baixa (agachado), forçando o goleiro a explodir de uma posição desfavorável. Isso replica lances críticos de recuperação rápida.",
    steps: [
      "O goleiro agacha-se completamente (joelhos dobrados, quadril baixo, como sentado em cadeira imaginária).",
      "Ao sinal do treinador, o finalizador chuta imediatamente para qualquer canto.",
      "O goleiro explode da posição agachada para a defesa — sem tempo de se levantar primeiro.",
      "A queda ou o salto parte de uma base muito mais baixa do que o normal.",
      "Faça 8 finalizações. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O goleiro não pode se levantar antes de reagir — deve partir direto da posição agachada. Qualquer levantar prévio anula o objetivo do exercício.",
    coachTip: "Essa posição baixa fortalece o quadríceps e o glúteo, músculos fundamentais para a explosão de queda. Com o tempo, o goleiro fica mais forte na posição mais baixa de prontidão.",
    variation: "O treinador varia: às vezes grita 'LEVANTA' (o goleiro levanta e o chute vem no processo de levantamento) e às vezes bate na bola sem avisar (o goleiro reage agachado)."
  },
  {
    title: "Defesa de Ricochete — Bola que Volta da Trave",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Agilidade reativa baseada em trajetórias caóticas desordenadas",
    materials: ["Bola", "finalizador"],
    overview: "Treinar a defesa de bolas que batem na trave ou no poste e voltam para dentro do gol. Esse ricochete é muito imprevisível — o goleiro precisa reagir ao ricochete, não à trajetória original.",
    steps: [
      "O finalizador tenta propositalmente acertar a trave ou o poste com o chute.",
      "O goleiro posiciona-se normalmente para defender o chute.",
      "Quando a bola bate na trave e volta, o goleiro precisa reagir imediatamente ao ricochete.",
      "A direção do ricochete depende de onde a bola bateu — poste, travessão, junção.",
      "O goleiro mergulha, pula ou se estende conforme o destino do ricochete.",
      "Faça 10 chutes em direção à trave. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O goleiro não deve 'segurar' a posição após o chute na trave esperando o ricochete. Deve estar sempre em prontidão, pronto para mover imediatamente.",
    coachTip: "Ricochetes do poste tendem a voltar para a área; ricochetes da trave tendem a cair dentro do gol. Ensine essas tendências para o goleiro ter uma leitura inicial.",
    variation: "O finalizador não tenta a trave — chuta normalmente. Às vezes bate na trave por acidente, às vezes vai direto ao gol ou fora. O goleiro não sabe o que virá."
  },
  {
    title: "Defesa de Livre no Ângulo — Bola com Parábola e Efeito",
    icon: "⚽", difficulty: "Avançado", duration: "15 min",
    focus: "Leitura visual dos ombros do cobrador para antecipar a descida",
    materials: ["Bola", "cobrador especialista em faltas"],
    overview: "Treinar a defesa de cobranças de falta em que a bola combina parábola descendente com efeito lateral — os chamados 'chutes de folha seca'. Essas bolas sobem bruscamente e caem descendo.",
    steps: [
      "O cobrador posiciona-se a 25 metros e cobra com parábola + efeito — bola que sobe e cai bruscamente.",
      "O goleiro observa a trajetória inicial: se a bola sair alta, espera a descida antes de reagir.",
      "Quando a bola começa a cair, o goleiro identifica o lado para onde está indo e reage.",
      "A queda é feita com máxima extensão vertical (salto) e lateral simultaneamente.",
      "Faça 8 cobranças. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "O erro mais comum é reagir à bola na subida, antes de saber para onde vai cair. A paciência de esperar a descida é fundamental — mesmo que pareça tarde demais.",
    coachTip: "Ensine o goleiro a 'ler os ombros da bola': se a bola tiver efeito para dentro, ela vai curvar para o gol na descida. Identificar isso na subida dá 0,3 segundo extra de reação.",
    variation: "Misture faltas com parábola+efeito e faltas rasas pelo lado da barreira. O goleiro não sabe qual tipo vem e precisa adaptar completamente a estratégia."
  },
  {
    title: "Defesa de Finalização Após Dribles — 1x1 no Gol",
    icon: "🥅", difficulty: "Avançado", duration: "15 min",
    focus: "Manutenção do peso centralizado do corpo e reação fria",
    materials: ["Bola", "1 atacante ativo"],
    overview: "Treinar a defesa após uma série de dribles em que o goleiro não sabe quando o chute vem. O atacante pode chutar a qualquer momento during o drible — o goleiro precisa estar firme.",
    steps: [
      "O atacante conduz a bola pela grande área fazendo dribles e fintas.",
      "O goleiro acompanha os movimentos do atacante, ajustando o posicionamento.",
      "A qualquer momento, o atacante chuta. O goleiro reage.",
      "O goleiro não pode 'prever' o drible e se jogar antes — deve esperar o chute real.",
      "Faça 10 situações de drible + chute. Pausa de 1 minuto. Repita 3 séries."
    ],
    attention: "Goleiros que se jogam durante os dribles (antes do chute) deixam o gol aberto. Ensine: peso do corpo centrado durante os dribles, explosão apenas após o chute.",
    coachTip: "O quadril do atacante durante o drible é o melhor indicador de quando o chute vem: quando o quadril abre (gira ligeiramente), o chute está chegando. Treine o goleiro a ler esse sinal.",
    variation: "O atacante pode passar a bola para um colega ao invés de chutar. O goleiro precisa lidar com a passagem inesperada e reposicionar para o novo finalizador."
  },
  {
    title: "Defesa de Fora da Grande Área — Chutes Longos",
    icon: "⚽", difficulty: "Intermediário", duration: "12 min",
    focus: "Posicionamento muito adiantado (2-3 metros à frente da linha)",
    materials: ["Bola", "finalizador com bom chute de longa distância"],
    overview: "Treinar exclusivamente a defesa de chutes de longa distância de 25 a 35 metros que exigem leitura rápida da trajetória variando com vento ou rotação.",
    steps: [
      "O finalizador posiciona-se a 25 a 30 metros e chuta com força variada.",
      "O goleiro posiciona-se 2 a 3 metros à frente da linha do gol — posicionamento adiantado é fundamental.",
      "A posição de prontidão é máxima: joelhos muito dobrados, peso muito à frente, braços abertos com mãos levemente altas.",
      "Ao ver o chute, o goleiro lê a trajetória e reage: mergulho, salto, ou pega centralizada.",
      "Faça 8 chutes. Pausa de 1 minuto. Repita 4 séries."
    ],
    attention: "Goleiro que está na linha do gol para chutes de 30 metros tem praticamente 0% de chance em bolas para os cantos. O posicionamento adiantado não é opcional aqui.",
    coachTip: "Para chutes muito longos, a bola frequentemente vai mais alta do que o esperado — o goleiro tende a se jogar baixo demais. Corrija: em chutes de longe, manter as mãos levemente mais altas.",
    variation: "Misture chutes de 25 metros com finalizações de dentro da área — o goleiro precisa ajustar o posicionamento conforme a posição do finalizador."
  },
  {
    title: "Queda e Defesa em Jogo Real — Coletivo Dirigido",
    icon: "🥅", difficulty: "Avançado", duration: "25 min",
    focus: "Mapeamento competitivo real em situação coletiva de pressão",
    materials: ["Bola", "8 a 10 jogadores de campo"],
    overview: "Aplicar todos os elementos treinados — queda técnica, defesa de chutes variados, levantamento rápido, defesa sequencial — em situação real de jogo coletivo.",
    steps: [
      "Monte um jogo 5x5 em campo médio (30x40 metros), com gol normal para o goleiro defender.",
      "O jogo acontece normalmente. O treinador observa apenas o goleiro.",
      "Após cada defesa, o treinador faz uma anotação: técnica de queda correta? Levantou rápido? Distribuiu bem?",
      "Durante as pausas naturais do jogo, o treinador dá feedback pontual de 30 segundos ao goleiro.",
      "Jogue 3 períodos de 8 minutos. Pausa de 2 minutos entre os períodos."
    ],
    attention: "O jogo real não é momento de correção excessiva — corrija no máximo 2 pontos por pausa. Muita informação durante o jogo confunde e atrapalha.",
    coachTip: "Crie um sistema de pontuação para o goleiro: 1 ponto por defesa com técnica correta, 1 ponto por levantamento rápido, 1 ponto por distribuição imediata. Isso torna o objetivo concreto.",
    variation: "Combine regra: após cada defesa do goleiro, o time adversário ganha 1 ponto se o goleiro demorar mais de 2 segundos para se levantar. Isso cria pressão de tempo real."
  }
];
