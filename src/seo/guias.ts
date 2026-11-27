import type { ProfissaoId } from '../domain/types'

/** Mesmo endereço de CAMINHO_GERADOR (paginas.ts), repetido aqui para não criar import circular. */
const CAMINHO_GERADOR_SEM_CADASTRO = '/gerador-de-orcamento'

/**
 * Guias de preço (/quanto-cobrar/:slug) e de "como fazer" (/como-fazer/:slug), para quem
 * busca no Google como cobrar ou montar o orçamento. Público: o profissional que vai cobrar.
 * Regra: nenhum preço inventado. A conta usa os números do próprio leitor; faixa de mercado
 * só com fonte e data citadas na página.
 */
export interface ConteudoGuia {
  tipo: 'quanto-cobrar' | 'como-fazer'
  slug: string
  /** Título da aba e do Google (até 60 caracteres, sem o sufixo). */
  titulo: string
  h1: string
  descricao: string
  /** Resposta curta no topo (2 linhas). */
  resposta: string
  /** Conta ou roteiro, passo a passo. */
  passos: { titulo: string; texto: string }[]
  /** O que pôr no orçamento. */
  itens: string[]
  /** Profissão que o gerador abre; sem ela, a página mostra a escolha da profissão. */
  profissao?: ProfissaoId
  /** Profissões oferecidas quando o guia vale para qualquer serviço. */
  escolhas?: ProfissaoId[]
  /** O documento do guia só existe na conta (ex.: recibo): a chamada é "criar conta grátis", não o gerador. */
  conta?: boolean
  perguntas: [string, string][]
  /** Links para modelo e calculadora relacionados: [texto, caminho]. */
  relacionados: [string, string][]
}

export const GUIAS: ConteudoGuia[] = [
  {
    tipo: 'quanto-cobrar',
    slug: 'pintura-por-m2',
    titulo: 'Quanto cobrar por m² de pintura: conta e exemplo',
    h1: 'Quanto cobrar por m² de pintura',
    descricao:
      'Aprenda a calcular o preço da pintura por m²: área real das paredes, demãos, massa corrida e material. Monte o orçamento grátis no celular.',
    resposta:
      'Divida a diária que você precisa ganhar pelos m² que você pinta num dia: esse é o seu m² de mão de obra. Se você fornece o material, some o custo dele por m². Não existe tabela única: o preço certo sai da sua conta.',
    passos: [
      {
        titulo: '1. Meça a área real',
        texto:
          'Some as paredes: perímetro do cômodo × pé-direito. Exemplo de medida: um quarto de 3 × 4 m tem 14 m de perímetro; com pé-direito de 2,6 m, são 36,4 m². Tire a porta (cerca de 1,6 m²) e a janela (largura × altura). O teto é largura × comprimento.',
      },
      {
        titulo: '2. Descubra quantos m² você pinta por dia',
        texto:
          'Use a sua média real, já com lixar, proteger o piso e as demãos. Parede lisa rende mais; massa corrida, textura, grade e teto rendem menos. Se não sabe, anote os próximos três serviços.',
      },
      {
        titulo: '3. Divida a sua diária por essa produtividade',
        texto:
          'Mão de obra por m² = sua diária ÷ m² por dia. Se ainda não sabe a sua diária, a calculadora do valor da hora chega nela a partir da renda que você quer e dos gastos do trabalho.',
      },
      {
        titulo: '4. Some o material, se for seu',
        texto:
          'Tinta, massa, selador, lixa e fita. Some o que vai gastar na obra e divida pela área: é o material por m². Se o cliente compra, deixe fora do preço e escreva isso no orçamento.',
      },
      {
        titulo: '5. Cobre à parte o que não é parede lisa',
        texto:
          'Massa corrida, correção de trincas, textura, portas, janelas e grades levam mais tempo por m². Coloque cada um como item separado, com o seu preço, em vez de esconder no m² da parede.',
      },
    ],
    itens: [
      'Área de cada cômodo (paredes e teto separados), em m²',
      'Mão de obra por m² e número de demãos',
      'Preparação: lixamento, massa corrida, correção de trincas',
      'Material, se for seu (ou a frase "material por conta do cliente")',
      'Prazo em dias, validade do orçamento e garantia',
    ],
    profissao: 'pintor',
    perguntas: [
      ['Como calcular o preço da pintura por m²?', 'Divida a diária que você precisa ganhar pelos m² que pinta num dia. Se fornece o material, some o custo dele por m². Multiplique pela área real das paredes, já sem portas e janelas.'],
      ['O preço do m² inclui a tinta?', 'Só se você fornecer. O mais claro é separar no orçamento: mão de obra por m² de um lado e material do outro, ou a frase "material por conta do cliente".'],
      ['Massa corrida entra no mesmo preço?', 'Não. Massa corrida, textura e correção de trincas tomam mais tempo por m². Cobre como item separado, com o seu preço por m² para cada um.'],
      ['Cobro por m² ou por diária?', 'Por m² o cliente entende melhor e compara orçamentos. Por diária é melhor quando não dá para medir, como em retoques. Nos dois casos, a base é a mesma: a sua diária.'],
      ['Existe uma tabela oficial de preço de pintura?', 'Não há tabela obrigatória. O preço muda com a região, a superfície e quem fornece o material. Calcule pelo seu custo e pela sua produtividade.'],
    ],
    relacionados: [
      ['Calculadora de tinta e pintura', '/calculadora/pintura'],
      ['Quanto cobrar por hora', '/calculadora/valor-da-hora'],
      ['Modelo de orçamento para pintor', '/modelo-de-orcamento/pintor'],
    ],
  },
  {
    tipo: 'como-fazer',
    slug: 'orcamento-de-servico',
    titulo: 'Como fazer orçamento de serviço que o cliente aprova',
    h1: 'Como fazer orçamento de serviço',
    descricao:
      'Passo a passo para fazer orçamento de prestação de serviço: itens, mão de obra e material, prazo, validade e garantia. Com modelo grátis.',
    resposta:
      'Um bom orçamento diz o que vai ser feito, quanto custa cada parte, quando fica pronto e até quando o preço vale. Separe mão de obra de material e mande no mesmo dia da visita.',
    passos: [
      {
        titulo: '1. Seus dados e os do cliente',
        texto: 'Nome ou empresa, CPF ou CNPJ, telefone e WhatsApp. Do cliente: nome, telefone e o endereço do serviço.',
      },
      {
        titulo: '2. Um item por serviço',
        texto:
          'Descreva cada serviço numa linha, com quantidade e unidade (m², ponto, metro, hora, unidade). "Pintura de parede, 2 demãos, 36 m²" é melhor que "pintura do quarto".',
      },
      {
        titulo: '3. Preço de cada item pela sua conta',
        texto:
          'Estime as horas de cada serviço e multiplique pelo valor da sua hora. Some os gastos que são só daquela obra, como deslocamento longe ou aluguel de equipamento.',
      },
      {
        titulo: '4. Material separado da mão de obra',
        texto:
          'Liste o material com quantidade e preço, ou escreva "material por conta do cliente". Assim o cliente vê o que é seu trabalho e o que é compra.',
      },
      {
        titulo: '5. Prazo, pagamento, validade e garantia',
        texto:
          'Quantos dias leva, como paga (Pix, entrada e restante na entrega), até quando o preço vale e qual a garantia do serviço. Isso evita a briga depois.',
      },
      {
        titulo: '6. Envie rápido e acompanhe',
        texto:
          'Mande no mesmo dia, em PDF ou link pelo WhatsApp. Quem responde primeiro costuma fechar. Se o cliente não responder em dois ou três dias, pergunte se ficou alguma dúvida.',
      },
    ],
    itens: [
      'Seus dados e os dados do cliente',
      'Serviços, um por linha, com quantidade e unidade',
      'Valor de cada item e total',
      'Material (ou "por conta do cliente")',
      'Prazo de execução e forma de pagamento',
      'Validade do orçamento e garantia do serviço',
    ],
    escolhas: ['eletricista', 'pintor', 'pedreiro', 'encanador', 'marido-de-aluguel', 'ar-condicionado', 'diarista', 'gesseiro', 'outro'],
    perguntas: [
      ['O que não pode faltar num orçamento de serviço?', 'Seus dados e os do cliente, os serviços com quantidade e valor, o total, o prazo, a forma de pagamento, a validade do orçamento e a garantia.'],
      ['Como calcular o preço do serviço?', 'Estime as horas de cada serviço e multiplique pelo valor da sua hora, que precisa cobrir a renda que você quer, os gastos do trabalho e o tempo que não é pago, como deslocamento.'],
      ['Qual validade colocar no orçamento?', 'Use um prazo curto, que você consegue manter mesmo se o material subir. Escreva a data no próprio orçamento, e não só "X dias".'],
      ['Orçamento pelo WhatsApp vale?', 'Vale como proposta comercial. O ideal é mandar em PDF ou link, com os itens e a validade, e guardar a resposta do cliente aprovando.'],
      ['Orçamento substitui contrato ou nota fiscal?', 'Não. O orçamento aprovado registra o combinado, mas não substitui a nota fiscal quando ela for obrigatória, nem um contrato em obras maiores.'],
    ],
    relacionados: [
      ['Modelos de orçamento por profissão', '/modelos-de-orcamento'],
      ['Quanto cobrar por hora', '/calculadora/valor-da-hora'],
      ['Gerador de orçamento', CAMINHO_GERADOR_SEM_CADASTRO],
    ],
  },
  {
    tipo: 'quanto-cobrar',
    slug: 'eletricista-por-ponto',
    titulo: 'Quanto cobrar por ponto elétrico: como montar sua tabela',
    h1: 'Quanto cobrar por ponto elétrico',
    descricao:
      'Monte a sua tabela de preços de eletricista: ponto de tomada, chuveiro, disjuntor e quadro. Calcule pelo valor da sua hora e envie o orçamento.',
    resposta:
      'Para cada serviço, estime o tempo que você leva e multiplique pelo valor da sua hora. Some o material, se for seu. Anote o resultado: essa é a sua tabela por ponto, pronta para repetir em todo orçamento.',
    passos: [
      {
        titulo: '1. Descubra o valor da sua hora',
        texto:
          'A hora precisa pagar a renda que você quer, os gastos do trabalho (carro, ferramentas, celular, MEI) e o tempo que não é pago, como visita e compra de material. A calculadora do valor da hora faz essa conta.',
      },
      {
        titulo: '2. Liste os serviços que você mais faz',
        texto:
          'Troca de tomada ou interruptor, ponto novo de tomada, ponto de luz, instalação de chuveiro, troca de disjuntor, quadro de distribuição, luminária e ventilador de teto. Cada um vira uma linha da tabela.',
      },
      {
        titulo: '3. Anote o tempo real de cada um',
        texto:
          'Conte do momento em que chega até deixar tudo limpo e testado. Ponto novo leva mais que troca: tem rasgo na parede, eletroduto, fiação e acabamento. Se não sabe, cronometre os próximos serviços.',
      },
      {
        titulo: '4. Preço do ponto = horas × valor da hora',
        texto:
          'Exemplo de conta: se um ponto novo leva 1,5 hora, o preço da mão de obra é 1,5 × o valor da sua hora. Faça a mesma conta para cada linha. Arredonde para um número fácil de lembrar.',
      },
      {
        titulo: '5. Defina um valor mínimo e a visita',
        texto:
          'Trocar uma tomada leva pouco tempo, mas o deslocamento é o mesmo. Tenha um valor mínimo por chamado, que cubra ir e voltar. Diga antes se a visita para orçamento é cobrada ou abatida no serviço.',
      },
      {
        titulo: '6. Material e imprevistos à parte',
        texto:
          'Fio, disjuntor, tomada, eletroduto e caixa entram como material, com quantidade. Se abrir a parede e achar fiação velha ou fora da norma, avise o cliente e faça um item novo antes de seguir.',
      },
    ],
    itens: [
      'Cada serviço numa linha: ponto novo, troca, chuveiro, disjuntor, quadro',
      'Quantidade de pontos e preço por ponto',
      'Material com quantidade (ou "material por conta do cliente")',
      'Valor mínimo ou taxa de visita, se houver',
      'Prazo, forma de pagamento, validade e garantia do serviço',
    ],
    profissao: 'eletricista',
    perguntas: [
      ['Como montar uma tabela de preços de eletricista?', 'Liste os serviços que você mais faz, anote quanto tempo leva cada um e multiplique pelo valor da sua hora. O material fica separado. Revise a tabela quando os seus gastos mudarem.'],
      ['Quanto cobrar por ponto de tomada?', 'Depende do seu valor da hora e do tempo que o ponto leva. Ponto novo, com rasgo e fiação, leva mais que a troca de uma tomada. Faça a conta com o seu tempo real.'],
      ['Troca de tomada e ponto novo têm o mesmo preço?', 'Não. Na troca você só tira e põe a peça. No ponto novo tem rasgo na parede, eletroduto, fiação e acabamento. Coloque linhas separadas no orçamento.'],
      ['Devo cobrar a visita?', 'É uma escolha sua, mas combine antes. Muitos cobram a visita e abatem o valor se o cliente fechar o serviço. Escreva isso no orçamento.'],
      ['Existe tabela oficial de preços de eletricista?', 'Não há tabela obrigatória. O preço muda com a região, o tipo de serviço e quem fornece o material. A sua tabela deve sair do seu custo e do seu tempo.'],
    ],
    relacionados: [
      ['Quanto cobrar por hora', '/calculadora/valor-da-hora'],
      ['Modelo de orçamento para eletricista', '/modelo-de-orcamento/eletricista'],
      ['Como fazer orçamento de serviço', '/como-fazer/orcamento-de-servico'],
    ],
  },
  {
    tipo: 'quanto-cobrar',
    slug: 'marido-de-aluguel',
    titulo: 'Quanto cobrar como marido de aluguel: hora, visita e serviço',
    h1: 'Quanto cobrar como marido de aluguel',
    descricao:
      'Hora, visita ou preço fechado? Veja como o marido de aluguel calcula o valor de cada serviço, cobra o deslocamento e manda o orçamento pelo WhatsApp.',
    resposta:
      'Comece pelo valor da sua hora. Para serviço pequeno, cobre um mínimo que pague o deslocamento. Para o resto, estime as horas e feche um preço por serviço: o cliente entende melhor e você não perde com a demora.',
    passos: [
      {
        titulo: '1. Calcule o valor da sua hora',
        texto:
          'Some a renda que você quer e os gastos do mês: transporte, ferramentas, celular, MEI. Divida pelas horas que você realmente cobra, sem o tempo de trânsito e de compra. A calculadora do valor da hora faz isso.',
      },
      {
        titulo: '2. Escolha como cobrar cada tipo de serviço',
        texto:
          'Por hora: quando não dá para prever, como "vários reparos na casa". Preço fechado: quando o serviço é conhecido, como instalar suporte de TV ou trocar torneira. Diária: quando o cliente junta muita coisa num dia só.',
      },
      {
        titulo: '3. Tenha um valor mínimo',
        texto:
          'Pendurar um quadro leva minutos, mas ir e voltar leva o mesmo tempo de sempre. O valor mínimo cobre o deslocamento e a primeira parte do serviço. Diga isso no primeiro contato.',
      },
      {
        titulo: '4. Combine a visita antes',
        texto:
          'Se precisa ver o local para orçar, diga se a visita é cobrada e se o valor é abatido quando o cliente fecha. Assim ninguém se surpreende.',
      },
      {
        titulo: '5. Preço fechado = horas estimadas × valor da hora',
        texto:
          'Exemplo de conta: se instalar um varal leva 1 hora e você ainda gasta meia hora de trânsito, cobre 1,5 hora. Some material e peças à parte. Anote o resultado e use de novo no próximo cliente.',
      },
    ],
    itens: [
      'Lista dos serviços, um por linha (ex.: instalar suporte de TV, trocar sifão)',
      'Preço por serviço, ou horas estimadas e valor da hora',
      'Valor mínimo ou taxa de visita, se houver',
      'Material e peças (ou "por conta do cliente")',
      'Prazo, forma de pagamento, validade e garantia',
    ],
    profissao: 'marido-de-aluguel',
    perguntas: [
      ['Quanto cobrar por hora como marido de aluguel?', 'Use a sua conta: renda que você quer mais os gastos do trabalho, dividido pelas horas que você cobra de verdade. A calculadora do valor da hora faz isso em um minuto.'],
      ['É melhor cobrar por hora ou por serviço?', 'Por serviço o cliente entende melhor e aprova mais rápido. Por hora é melhor quando não dá para prever o tempo. Nos dois casos, a base é o valor da sua hora.'],
      ['Como cobrar serviço muito pequeno?', 'Com um valor mínimo por chamado, que pague o deslocamento. Avise antes. Se o cliente juntar vários serviços pequenos, todos entram na mesma visita.'],
      ['Cobro o deslocamento à parte?', 'Pode cobrar à parte ou embutir no valor mínimo. O que importa é não trabalhar de graça no trânsito. Para lugares longe, some uma taxa e escreva no orçamento.'],
    ],
    relacionados: [
      ['Quanto cobrar por hora', '/calculadora/valor-da-hora'],
      ['Modelo de orçamento para marido de aluguel', '/modelo-de-orcamento/marido-de-aluguel'],
      ['Como fazer orçamento de serviço', '/como-fazer/orcamento-de-servico'],
    ],
  },
  {
    tipo: 'quanto-cobrar',
    slug: 'pedreiro-diaria-ou-m2',
    titulo: 'Diária ou m²: quanto cobrar como pedreiro',
    h1: 'Diária ou m²: quanto cobrar como pedreiro',
    descricao:
      'Compare cobrar por diária e por m² no reboco, contrapiso e alvenaria: a conta com a sua produtividade e o orçamento pronto para o cliente.',
    resposta:
      'As duas formas saem da mesma conta: a sua diária dividida pelos m² que você faz num dia dá o seu preço por m². Use m² quando dá para medir e diária quando o serviço é picado ou imprevisível.',
    passos: [
      {
        titulo: '1. Defina a sua diária',
        texto:
          'A diária precisa pagar a renda que você quer, os gastos do trabalho e os dias parados por chuva ou falta de obra. A calculadora do valor da hora mostra a diária a partir desses números.',
      },
      {
        titulo: '2. Anote quantos m² você faz por dia',
        texto:
          'Cada serviço tem a sua produtividade: reboco, contrapiso, alvenaria de bloco, assentamento de piso. Use a sua média real, com preparo e limpeza. Se trabalha com ajudante, conte a produção da dupla e a diária dele.',
      },
      {
        titulo: '3. Preço por m² = diária ÷ m² por dia',
        texto:
          'Exemplo de conta: se num dia você reboca 20 m², o m² de reboco é a sua diária dividida por 20. Faça a mesma conta para cada tipo de serviço. Parede alta, recorte e andaime baixam a produção: cobre mais nesses casos.',
      },
      {
        titulo: '4. Quando cobrar por diária',
        texto:
          'Reparos pequenos, demolição, ajuste em obra que outro começou e serviço que não dá para medir. Diga quantas horas tem a diária, o que acontece se chover e quem paga o material.',
      },
      {
        titulo: '5. Quando cobrar por m²',
        texto:
          'Reboco, contrapiso, alvenaria e piso, quando dá para medir antes. O cliente compara orçamentos com mais facilidade e você ganha mais se for rápido. Meça junto com o cliente e escreva a área no orçamento.',
      },
    ],
    itens: [
      'Serviço por linha, com a área em m² (reboco, contrapiso, alvenaria)',
      'Preço por m² ou número de diárias',
      'Ajudante, se houver, e quem paga a diária dele',
      'Material com quantidade (ou "material por conta do cliente")',
      'Prazo em dias, forma de pagamento, validade e garantia',
    ],
    profissao: 'pedreiro',
    perguntas: [
      ['É melhor cobrar por diária ou por m²?', 'Por m² quando dá para medir: reboco, contrapiso, alvenaria e piso. Por diária quando o serviço é picado ou imprevisível. A base é a mesma: a sua diária.'],
      ['Como calcular o preço do m² de reboco?', 'Divida a sua diária pelos m² de reboco que você faz num dia. Se o material for seu, some o custo dele por m². Parede alta e muito recorte pedem um preço maior.'],
      ['O preço do m² inclui material?', 'Só se você fornecer. O mais claro é separar no orçamento: mão de obra por m² de um lado e material do outro, ou a frase "material por conta do cliente".'],
      ['Como cobrar o ajudante?', 'Some a diária do ajudante à sua e divida pela produção da dupla. Assim o m² já paga os dois. Escreva no orçamento se o ajudante está incluso.'],
      ['Existe tabela oficial de preço de pedreiro?', 'Não há tabela obrigatória. O preço muda com a região, o tipo de serviço e quem fornece o material. Calcule pela sua diária e pela sua produtividade.'],
    ],
    relacionados: [
      ['Quanto cobrar por hora e por diária', '/calculadora/valor-da-hora'],
      ['Calculadora de piso e argamassa', '/calculadora/piso'],
      ['Modelo de orçamento para pedreiro', '/modelo-de-orcamento/pedreiro'],
    ],
  },
  {
    tipo: 'como-fazer',
    slug: 'orcamento-pelo-whatsapp',
    titulo: 'Como mandar orçamento pelo WhatsApp e fechar o serviço',
    h1: 'Como mandar orçamento pelo WhatsApp',
    descricao:
      'Mensagem curta, PDF organizado e aprovação por link: como enviar orçamento pelo WhatsApp sem o cliente sumir. Grátis, direto do celular.',
    resposta:
      'Mande no mesmo dia uma mensagem curta com o orçamento em PDF ou em link. O documento traz os itens, o total, o prazo e a validade. Se o cliente não responder, pergunte se ficou alguma dúvida.',
    passos: [
      {
        titulo: '1. Monte o orçamento antes de escrever',
        texto:
          'Nada de preço solto no meio da conversa. Monte um documento com seus dados, os do cliente, os itens com quantidade e valor, o total, o prazo, a forma de pagamento e a validade.',
      },
      {
        titulo: '2. Escreva uma mensagem curta',
        texto:
          'Três linhas bastam: um cumprimento com o nome do cliente, o serviço e o total, e um convite para aprovar ou tirar dúvida. Exemplo: "Oi, Ana! Segue o orçamento da pintura da sala. Qualquer dúvida, me chama."',
      },
      {
        titulo: '3. Anexe o PDF ou mande o link',
        texto:
          'O PDF fica salvo no celular do cliente e dá para encaminhar para quem divide a decisão. O link abre em qualquer celular e deixa o cliente aprovar com um toque.',
      },
      {
        titulo: '4. Mande no mesmo dia da visita',
        texto:
          'Quanto mais rápido, maior a chance de fechar. O cliente costuma pedir mais de um orçamento, e quem responde primeiro sai na frente. Monte o orçamento pelo celular, ainda no local, se puder.',
      },
      {
        titulo: '5. Acompanhe sem incomodar',
        texto:
          'Sem resposta em dois ou três dias, mande uma mensagem simples: "Ficou alguma dúvida no orçamento?". Se o cliente pedir desconto, mude o que vai ser feito, e não só o preço.',
      },
      {
        titulo: '6. Guarde a aprovação',
        texto:
          'Peça o "aprovado" por escrito ou pelo link. Assim fica registrado o que foi combinado, caso surja dúvida no meio do serviço.',
      },
    ],
    itens: [
      'Seus dados e os dados do cliente',
      'Serviços com quantidade, valor e total',
      'Prazo de execução e forma de pagamento',
      'Validade do orçamento, com data',
      'Garantia do serviço',
    ],
    escolhas: ['eletricista', 'pintor', 'pedreiro', 'encanador', 'marido-de-aluguel', 'ar-condicionado', 'diarista', 'gesseiro', 'outro'],
    perguntas: [
      ['Como mandar orçamento pelo WhatsApp de forma profissional?', 'Monte um documento com os itens, o total, o prazo e a validade. Envie em PDF ou link com uma mensagem curta. Evite mandar só o preço solto na conversa.'],
      ['PDF ou link: qual é melhor?', 'O PDF é bom para o cliente guardar e encaminhar. O link deixa o cliente aprovar com um toque e avisa você quando ele aprova. Dá para usar os dois.'],
      ['O que escrever na mensagem do orçamento?', 'O nome do cliente, o serviço, o total e um convite para aprovar ou tirar dúvida. Três linhas bastam. Os detalhes ficam no documento.'],
      ['E se o cliente visualizar e não responder?', 'Espere dois ou três dias e pergunte se ficou alguma dúvida. Uma mensagem educada traz muita gente de volta. Não precisa baixar o preço por conta própria.'],
      ['Precisa instalar aplicativo para fazer o orçamento?', 'No Q3 Orça, não. O gerador funciona no navegador do celular, sem cadastro, e baixa o PDF na hora. Com a conta grátis você também envia por link para o cliente aprovar.'],
    ],
    relacionados: [
      ['Como fazer orçamento de serviço', '/como-fazer/orcamento-de-servico'],
      ['Modelos de orçamento por profissão', '/modelos-de-orcamento'],
      ['Gerador de orçamento', CAMINHO_GERADOR_SEM_CADASTRO],
    ],
  },
  {
    tipo: 'quanto-cobrar',
    slug: 'instalacao-de-ar-condicionado',
    titulo: 'Quanto cobrar para instalar ar-condicionado split',
    h1: 'Quanto cobrar para instalar ar-condicionado split',
    descricao:
      'Calcule o preço da instalação de split: BTUs, metros de tubulação, ponto elétrico, suporte e vácuo. Monte o orçamento com mão de obra e material.',
    resposta:
      'Separe a instalação básica dos adicionais. A básica sai das horas que você leva multiplicadas pelo valor da sua hora. Tubulação extra, ponto elétrico, suporte, dreno longo e trabalho em altura entram como itens à parte.',
    passos: [
      {
        titulo: '1. Defina a sua instalação básica',
        texto:
          'Escreva o que ela inclui: fixar a evaporadora e a condensadora, passar a tubulação até um certo número de metros, fazer o vácuo, ligar e testar. O que passar disso é adicional.',
      },
      {
        titulo: '2. Preço da básica = horas × valor da hora',
        texto:
          'Use o tempo real que você leva, com a dupla se trabalha com ajudante. Aparelhos de mais BTUs costumam ser maiores e mais pesados e levam mais tempo: tenha um preço para cada faixa de BTUs que você instala.',
      },
      {
        titulo: '3. Cobre a tubulação extra por metro',
        texto:
          'Meça a distância entre as duas unidades. O que passar dos metros da básica vira um item por metro, com o par de tubos de cobre, o isolamento e o cabo. Escreva quantos metros estão inclusos.',
      },
      {
        titulo: '4. Veja o ponto elétrico e o dreno',
        texto:
          'O split precisa de um circuito próprio, com o disjuntor certo para o aparelho. Se não existe, é um item a mais (ou serviço de eletricista). Dreno longo ou bomba de dreno também entram à parte.',
      },
      {
        titulo: '5. Suporte, altura e acabamento',
        texto:
          'Suporte da condensadora, furo em parede de concreto, andaime ou trabalho em altura, canaleta e acabamento de alvenaria. Cada um vira uma linha, com o seu preço.',
      },
      {
        titulo: '6. Material separado da mão de obra',
        texto:
          'Liste tubos, isolamento, cabo, suporte e disjuntor com quantidade. Se o cliente compra o kit, escreva "material por conta do cliente" e diga o que precisa ter.',
      },
    ],
    itens: [
      'Instalação básica: o que inclui e quantos metros de tubulação',
      'Potência do aparelho em BTUs',
      'Tubulação extra por metro, suporte, dreno e ponto elétrico',
      'Trabalho em altura ou andaime, se houver',
      'Material com quantidade (ou "por conta do cliente")',
      'Prazo, forma de pagamento, validade e garantia da instalação',
    ],
    profissao: 'ar-condicionado',
    perguntas: [
      ['Como calcular o preço da instalação de ar-condicionado?', 'Defina o que a instalação básica inclui e cobre pelas horas que você leva vezes o valor da sua hora. Tubulação extra, ponto elétrico, suporte e altura entram como itens à parte.'],
      ['Split de mais BTUs custa mais para instalar?', 'Em geral, sim. O aparelho é maior e mais pesado, e o serviço leva mais tempo. Tenha um preço da básica para cada faixa de BTUs que você instala.'],
      ['Como cobrar a tubulação a mais?', 'Por metro, além dos metros que a básica inclui. Some o par de tubos de cobre, o isolamento e o cabo. Escreva no orçamento quantos metros estão inclusos.'],
      ['O ponto elétrico entra na instalação?', 'Só se você fizer. O split pede um circuito próprio. Se o local não tem, coloque como item separado ou indique um eletricista.'],
      ['Existe tabela oficial de preço de instalação de split?', 'Não há tabela obrigatória. O preço muda com a região, os BTUs, a distância entre as unidades e quem fornece o material. Calcule pelo seu tempo e pelo seu custo.'],
    ],
    relacionados: [
      ['Quanto cobrar por hora', '/calculadora/valor-da-hora'],
      ['Modelo de orçamento para ar-condicionado', '/modelo-de-orcamento/ar-condicionado'],
      ['Quanto cobrar por ponto elétrico', '/quanto-cobrar/eletricista-por-ponto'],
    ],
  },
  {
    tipo: 'como-fazer',
    slug: 'recibo-de-prestacao-de-servico',
    titulo: 'Recibo de prestação de serviço: o que pôr e modelo',
    h1: 'Recibo de prestação de serviço',
    descricao:
      'O que um recibo de prestação de serviço precisa ter (e a diferença para o RPA). Gere orçamento, recibo e garantia no mesmo app, grátis.',
    resposta:
      'O recibo prova que o cliente pagou. Ele traz quem recebeu, quem pagou, o valor em número e por extenso, o serviço, a data e a assinatura. Faça um recibo para cada pagamento, inclusive a entrada.',
    passos: [
      {
        titulo: '1. Quem recebe',
        texto: 'Seu nome completo ou o nome da empresa, CPF ou CNPJ e telefone. É você quem assina o recibo.',
      },
      {
        titulo: '2. Quem paga',
        texto: 'Nome do cliente e, se ele pedir, o CPF ou CNPJ. Coloque também o endereço do serviço.',
      },
      {
        titulo: '3. Valor em número e por extenso',
        texto:
          'Escreva o valor dos dois jeitos, para não haver dúvida nem rasura. Diga se é o pagamento total, a entrada ou uma parcela, e quanto ainda falta.',
      },
      {
        titulo: '4. O serviço e a forma de pagamento',
        texto:
          'Descreva o serviço em uma linha ou cite o número do orçamento aprovado. Diga como o cliente pagou: Pix, dinheiro, cartão ou transferência.',
      },
      {
        titulo: '5. Data, cidade e assinatura',
        texto: 'Data do pagamento, cidade e a sua assinatura. Entregue uma via ao cliente e guarde a sua, em papel ou PDF.',
      },
      {
        titulo: '6. Recibo e RPA não são a mesma coisa',
        texto:
          'O RPA (Recibo de Pagamento a Autônomo) é usado quando uma empresa paga um autônomo pessoa física e precisa reter impostos. Quem preenche é a empresa. No dia a dia com cliente pessoa física, o recibo simples resolve.',
      },
    ],
    itens: [
      'Nome e CPF ou CNPJ de quem recebe',
      'Nome de quem paga e endereço do serviço',
      'Valor em número e por extenso',
      'Serviço feito ou número do orçamento',
      'Forma de pagamento, se é total, entrada ou parcela',
      'Data, cidade e assinatura',
    ],
    conta: true,
    perguntas: [
      ['O que precisa ter num recibo de prestação de serviço?', 'Nome e CPF ou CNPJ de quem recebe, nome de quem paga, valor em número e por extenso, descrição do serviço, forma de pagamento, data e assinatura.'],
      ['Qual a diferença entre recibo e RPA?', 'O recibo simples prova um pagamento entre você e o cliente. O RPA é usado quando uma empresa paga um autônomo pessoa física e retém impostos. Quem faz o RPA é a empresa que paga.'],
      ['Recibo substitui nota fiscal?', 'Não. O recibo prova o pagamento, mas não substitui a nota fiscal quando ela for obrigatória. Se você é MEI e atende empresas, confira com o seu contador quando a nota é exigida.'],
      ['Preciso fazer recibo da entrada?', 'Sim. Faça um recibo para cada pagamento e escreva se é entrada, parcela ou o total. No final, fica claro quanto o cliente já pagou.'],
    ],
    relacionados: [
      ['Como fazer orçamento de serviço', '/como-fazer/orcamento-de-servico'],
      ['Como mandar orçamento pelo WhatsApp', '/como-fazer/orcamento-pelo-whatsapp'],
      ['Modelos de orçamento por profissão', '/modelos-de-orcamento'],
    ],
  },
  {
    tipo: 'como-fazer',
    slug: 'orcamento-de-reforma',
    titulo: 'Modelo de orçamento de reforma: itens, etapas e prazo',
    h1: 'Como fazer orçamento de reforma',
    descricao:
      'Como montar orçamento de pequena reforma por etapa: demolição, alvenaria, elétrica, hidráulica, acabamento. Modelo grátis para enviar no celular.',
    resposta:
      'Divida a reforma em etapas, na ordem em que a obra acontece. Em cada etapa, liste os serviços com quantidade e preço, e separe o material. No fim, some tudo e diga o prazo de cada etapa.',
    passos: [
      {
        titulo: '1. Visite e meça tudo',
        texto:
          'Anote as medidas de cada cômodo, o que sai e o que entra. Fotografe o antes. Pergunte ao cliente o que é obrigatório e o que é desejo: isso ajuda a montar opções.',
      },
      {
        titulo: '2. Separe por etapa',
        texto:
          'Uma sequência comum: demolição e retirada de entulho, alvenaria, elétrica, hidráulica, reboco e contrapiso, revestimento, pintura e limpeza final. Cada etapa vira um bloco do orçamento.',
      },
      {
        titulo: '3. Um item por serviço, com quantidade',
        texto:
          'Dentro de cada etapa, um serviço por linha: "contrapiso, 12 m²", "ponto de tomada novo, 3 un.", "caçamba de entulho, 1 un.". Use m², metro, ponto ou unidade.',
      },
      {
        titulo: '4. Preço pela sua conta',
        texto:
          'Para cada item, use a sua diária e a sua produtividade, ou as horas vezes o valor da sua hora. Serviço de outro profissional, como eletricista ou gesseiro, entra com o preço que ele passar.',
      },
      {
        titulo: '5. Material à parte, com quem compra',
        texto:
          'Liste o material de cada etapa com quantidade. Diga se você compra e repassa, ou se o cliente compra. Escreva que o preço do material pode mudar até a compra.',
      },
      {
        titulo: '6. Prazo, pagamento por etapa e imprevistos',
        texto:
          'Diga quantos dias leva cada etapa. Combine o pagamento por etapa concluída. Escreva que o que aparecer depois de abrir parede ou piso vira um item novo, aprovado antes de fazer.',
      },
    ],
    itens: [
      'Etapas da obra, na ordem em que acontecem',
      'Serviços de cada etapa, com quantidade e unidade',
      'Valor de cada item, subtotal por etapa e total',
      'Material por etapa e quem compra',
      'Prazo de cada etapa e pagamento por etapa',
      'Como tratar imprevistos, validade do orçamento e garantia',
    ],
    profissao: 'pedreiro',
    perguntas: [
      ['Como fazer um orçamento de reforma?', 'Divida a obra em etapas, liste os serviços de cada etapa com quantidade e preço, separe o material e diga o prazo e a forma de pagamento. No fim, some tudo.'],
      ['Quais etapas colocar no orçamento de reforma?', 'As que a obra tiver, na ordem: demolição, alvenaria, elétrica, hidráulica, reboco e contrapiso, revestimento, pintura e limpeza. Pule as que não entram.'],
      ['Como cobrar uma reforma: por etapa ou valor fechado?', 'O total pode ser fechado, mas o pagamento por etapa concluída é mais seguro para os dois lados. O cliente paga pelo que viu pronto e você não financia a obra.'],
      ['E se aparecer um problema no meio da obra?', 'Escreva no orçamento que imprevisto vira item novo, com preço aprovado antes de fazer. Mostre ao cliente com foto o que apareceu.'],
    ],
    relacionados: [
      ['Diária ou m²: quanto cobrar como pedreiro', '/quanto-cobrar/pedreiro-diaria-ou-m2'],
      ['Modelo de orçamento para pedreiro', '/modelo-de-orcamento/pedreiro'],
      ['Calculadora de piso e argamassa', '/calculadora/piso'],
      ['Quanto cobrar por m² de pintura', '/quanto-cobrar/pintura-por-m2'],
    ],
  },
]

export const caminhoGuia = (g: ConteudoGuia) => `/${g.tipo}/${g.slug}`

export function guiaPorCaminho(caminho: string): ConteudoGuia | undefined {
  const limpo = caminho.replace(/\/+$/, '')
  return GUIAS.find((g) => caminhoGuia(g) === limpo)
}

/** Botão do guia para o gerador sem cadastro, com a profissão e o utm do SEO (utm_campaign = slug da página). */
export function linkGeradorDoGuia(g: ConteudoGuia, profissao: ProfissaoId): string {
  const p = new URLSearchParams({ profissao, utm_source: 'site', utm_medium: 'seo', utm_campaign: g.slug })
  return `${CAMINHO_GERADOR_SEM_CADASTRO}?${p.toString()}`
}

/** Botão do guia para criar a conta grátis, quando o documento não sai do gerador sem cadastro (ex.: recibo). */
export function linkContaDoGuia(g: ConteudoGuia): string {
  const p = new URLSearchParams({ modo: 'criar', utm_source: 'site', utm_medium: 'seo', utm_campaign: g.slug })
  return `/entrar?${p.toString()}`
}
