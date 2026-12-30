export const SITE_URL = 'https://www.qtechseguranca.com.br';
export const AREA_ATENDIDA = 'São Paulo capital e ABC paulista';
export const CIDADES_ABC = ['Diadema', 'São Bernardo do Campo', 'Santo André', 'São Caetano do Sul', 'Mauá', 'Ribeirão Pires', 'Rio Grande da Serra'];

const processo = [
  'Levantamento do local, dos pontos críticos e da infraestrutura existente.',
  'Proposta com escopo, equipamentos e itens de instalação separados para você comparar.',
  'Instalação organizada, identificação dos pontos e configuração dos acessos.',
  'Testes com você, orientação de uso e registro do que foi entregue.'
];

export const servicosSeo = [
  {
    slug: 'instalacao-cameras-cftv-sao-paulo',
    ordem: 1,
    nome: 'Instalação de câmeras e CFTV em São Paulo',
    tituloVisivel: 'Instalação de câmeras e CFTV',
    curto: 'Câmeras e CFTV',
    titulo: 'Instalação de Câmeras e CFTV em São Paulo | QTech',
    descricao: 'Projeto e instalação de câmeras de segurança e CFTV em São Paulo capital e ABC, com acesso pelo celular, infraestrutura organizada e teste de entrega.',
    chamada: 'Veja os pontos que realmente importam, sem comprar câmera no escuro.',
    intro: 'A QTech projeta e instala sistemas de câmeras para residências, comércios, condomínios e empresas em São Paulo capital e no ABC. O projeto considera ângulo, iluminação, gravação, rede, energia e acesso pelo celular antes da compra dos equipamentos.',
    imagem: '/optimized/hero2-1280.webp',
    imagemAlt: 'Monitoramento por câmeras instalado pela QTech',
    publico: ['Residências e condomínios', 'Comércios e escritórios', 'Galpões, estacionamentos e áreas externas'],
    entregas: ['Levantamento dos pontos e do campo de visão', 'Câmeras IP ou analógicas conforme o cenário', 'Gravador, armazenamento e acesso remoto configurados', 'Cabeamento, conectores e identificação dos pontos', 'Teste de imagem, gravação e aplicativo na entrega'],
    processo,
    faq: [
      ['Vocês instalam equipamento que eu já comprei?', 'Sim, após conferir compatibilidade, estado dos equipamentos e infraestrutura. Se algo não servir para o objetivo, explicamos antes de instalar.'],
      ['Consigo ver as câmeras pelo celular?', 'Nos sistemas compatíveis, configuramos o acesso remoto e testamos no seu aparelho. A qualidade depende também da internet e da rede local.'],
      ['O orçamento depende só da quantidade de câmeras?', 'Não. Distância, passagem de cabos, altura, gravador, armazenamento, rede e energia também influenciam. Por isso o levantamento vem antes do fechamento.']
    ],
    whatsapp: 'instalação de câmeras e CFTV em São Paulo'
  },
  {
    slug: 'controle-acesso-facial-sao-paulo',
    ordem: 2,
    nome: 'Controle de acesso e facial em São Paulo',
    tituloVisivel: 'Controle de acesso e facial',
    curto: 'Controle de acesso e facial',
    titulo: 'Controle de Acesso Facial em São Paulo | QTech',
    descricao: 'Controle de acesso facial, biométrico e por cartão para condomínios e empresas em São Paulo capital e ABC, com instalação, configuração e treinamento.',
    chamada: 'Quem entra, quando entra e por qual porta: acesso organizado sem depender de chave solta.',
    intro: 'Projetamos controle de acesso para portarias, empresas, academias, condomínios e áreas restritas em São Paulo capital e no ABC. A solução pode combinar reconhecimento facial, biometria, cartão, senha, vídeo porteiro e registro de eventos, conforme o fluxo real de pessoas.',
    imagem: '/optimized/hero3-1280.webp',
    imagemAlt: 'Controle de acesso facial para empresas e condomínios',
    publico: ['Condomínios e portarias', 'Empresas e escritórios', 'Academias, clínicas e áreas restritas'],
    entregas: ['Análise do fluxo de moradores, funcionários e visitantes', 'Leitores faciais, biométricos ou de cartão', 'Fechaduras, botoeiras, fontes e acionamentos compatíveis', 'Cadastro inicial e orientação para administrar usuários', 'Testes de entrada, saída, emergência e falta de energia quando aplicável'],
    processo,
    faq: [
      ['Facial funciona para condomínio?', 'Pode funcionar bem quando iluminação, altura do leitor, cadastro e fluxo de visitantes são planejados. Em alguns pontos, cartão ou biometria pode ser mais adequado.'],
      ['Vocês cadastram todas as pessoas?', 'Fazemos a configuração inicial e orientamos a administração. O volume de cadastros e a coleta das imagens devem ser combinados no escopo.'],
      ['Dá para integrar com portão ou fechadura existente?', 'Muitas vezes sim, mas é preciso verificar acionamento, tensão, estado da fechadura e segurança da saída antes de prometer a integração.']
    ],
    whatsapp: 'controle de acesso facial em São Paulo'
  },
  {
    slug: 'redes-wifi-profissional-sao-paulo',
    ordem: 3,
    nome: 'Redes e Wi-Fi profissional em São Paulo',
    tituloVisivel: 'Redes e Wi-Fi profissional',
    curto: 'Redes e Wi-Fi profissional',
    titulo: 'Redes e Wi-Fi Profissional em São Paulo | QTech',
    descricao: 'Cabeamento estruturado, switches, Wi-Fi profissional e organização de rede para empresas e residências em São Paulo capital e ABC.',
    chamada: 'Câmera, facial e operação dependem de rede. A gente arruma a base.',
    intro: 'A QTech estrutura redes para sustentar câmeras, controle de acesso, computadores e operação do dia a dia em São Paulo capital e no ABC. Trabalhamos com cabeamento, switches, pontos de acesso Wi-Fi, racks e organização dos pontos, sempre a partir do uso real do local.',
    imagem: '/optimized/redes-wifi-1280.webp',
    imagemAlt: 'Escritório de alta tecnologia com pontos de acesso Wi-Fi, rack de rede e cabeamento organizado',
    publico: ['Empresas e escritórios', 'Condomínios e portarias', 'Residências com muitos dispositivos'],
    entregas: ['Mapeamento dos pontos e dos equipamentos existentes', 'Cabeamento estruturado e identificação dos cabos', 'Switches, roteadores e Wi-Fi dimensionados para o ambiente', 'Organização de rack, fontes e alimentação dos dispositivos', 'Testes de conectividade nos pontos entregues'],
    processo,
    faq: [
      ['Wi-Fi mesh resolve qualquer casa ou empresa?', 'Não necessariamente. Paredes, lajes, distância e quantidade de usuários mudam o projeto; às vezes cabo até o ponto de acesso é o que resolve.'],
      ['Vocês organizam rede já instalada?', 'Sim. Primeiro identificamos o que está funcionando, o que está improvisado e o que precisa ser refeito para não trocar equipamento à toa.'],
      ['A rede pode ser preparada para câmeras e facial?', 'Sim. Esse é um dos principais motivos para projetar a infraestrutura junto com a segurança eletrônica.']
    ],
    whatsapp: 'redes e Wi-Fi profissional em São Paulo'
  },
  {
    slug: 'fechaduras-eletronicas-sao-paulo',
    ordem: 4,
    nome: 'Fechaduras eletrônicas em São Paulo',
    tituloVisivel: 'Fechaduras eletrônicas',
    curto: 'Fechaduras eletrônicas',
    titulo: 'Fechaduras Eletrônicas em São Paulo | QTech',
    descricao: 'Venda orientada e instalação de fechaduras eletrônicas, biométricas e faciais em São Paulo capital e ABC, com conferência da porta antes da compra.',
    chamada: 'A fechadura certa depende da porta, não só do anúncio.',
    intro: 'Instalamos fechaduras eletrônicas em São Paulo capital e no ABC conferindo tipo de porta, batente, fechadura atual, espessura, abertura e alimentação antes de indicar o modelo. Assim você evita comprar uma fechadura bonita que não cabe ou não trabalha bem na sua porta.',
    imagem: '/produtos/mfr-2040.jpg',
    imagemAlt: 'Fechadura eletrônica facial e biométrica',
    publico: ['Apartamentos e casas', 'Escritórios e salas comerciais', 'Portas internas e áreas restritas'],
    entregas: ['Conferência da porta e da fechadura existente', 'Indicação do modelo conforme uso e orçamento', 'Instalação, alinhamento e testes de abertura', 'Cadastro de biometria, senha, cartão ou facial conforme o modelo', 'Orientação de uso, baterias e acesso de emergência'],
    processo,
    faq: [
      ['Preciso trocar a porta?', 'Normalmente não, mas alguns modelos exigem furação ou adaptação. A foto e as medidas da porta ajudam a confirmar antes.'],
      ['Vocês instalam fechadura comprada em outro lugar?', 'Sim, após conferir modelo, acessórios e compatibilidade com a porta.'],
      ['E se acabar a bateria?', 'Depende do modelo: pode haver alimentação de emergência, chave mecânica ou outro recurso. Mostramos o procedimento na entrega.']
    ],
    whatsapp: 'fechadura eletrônica em São Paulo'
  },
  {
    slug: 'manutencao-cftv-seguranca-eletronica-sao-paulo',
    ordem: 5,
    nome: 'Manutenção de CFTV e segurança eletrônica em São Paulo',
    tituloVisivel: 'Manutenção de CFTV e segurança eletrônica',
    curto: 'Manutenção',
    titulo: 'Manutenção de CFTV em São Paulo | QTech',
    descricao: 'Diagnóstico e manutenção de câmeras, gravadores, controle de acesso e redes de segurança em São Paulo capital e ABC.',
    chamada: 'Antes de trocar tudo, descobrir o que realmente parou.',
    intro: 'Fazemos diagnóstico e manutenção de sistemas de câmeras, gravadores, controle de acesso e infraestrutura de rede em São Paulo capital e no ABC. A visita separa falha de equipamento, cabo, conector, fonte, rede, configuração e armazenamento para corrigir a causa.',
    imagem: '/optimized/hero2-1280.webp',
    imagemAlt: 'Manutenção de sistema de câmeras e segurança eletrônica',
    publico: ['Sistemas com câmeras offline', 'Gravadores sem gravação ou sem acesso remoto', 'Condomínios e empresas que precisam retomar o sistema'],
    entregas: ['Teste de câmeras, gravador, fontes, cabos e conectores', 'Verificação de rede, acesso remoto e aplicativo', 'Correção de configuração quando for a causa', 'Relação do que foi recuperado e do que precisa troca', 'Orientação para reduzir novas falhas'],
    processo,
    faq: [
      ['Vocês atendem sistema instalado por outra empresa?', 'Sim. Começamos pelo diagnóstico do que existe e do acesso administrativo disponível.'],
      ['Toda câmera apagada precisa ser trocada?', 'Não. Fonte, cabo, conector, porta do gravador e rede são causas frequentes e devem ser testadas antes.'],
      ['Vocês fazem manutenção preventiva?', 'Podemos combinar revisões conforme o tamanho e a importância do sistema. O escopo e a periodicidade são definidos caso a caso.']
    ],
    whatsapp: 'manutenção de CFTV e segurança eletrônica em São Paulo'
  }
];

export const paginasSeo = {
  '/': {
    titulo: 'QTech Segurança Eletrônica em São Paulo | Câmeras, Acesso e Redes',
    descricao: 'Câmeras e CFTV, controle de acesso facial, redes, fechaduras eletrônicas e manutenção em São Paulo capital e ABC. Peça uma análise técnica.',
    imagem: '/optimized/hero1-1280.webp'
  },
  '/servicos': {
    titulo: 'Serviços de Segurança Eletrônica em São Paulo | QTech',
    descricao: 'Câmeras e CFTV, controle de acesso facial, redes e Wi-Fi, fechaduras eletrônicas e manutenção em São Paulo capital e ABC.',
    imagem: '/optimized/hero1-1280.webp'
  },
  '/quem-somos': {
    titulo: 'Quem Somos | QTech Segurança Eletrônica',
    descricao: 'Conheça a QTech, empresa de segurança eletrônica e infraestrutura de redes que atende São Paulo capital e o ABC paulista.',
    imagem: '/optimized/logo-512.webp'
  },
  '/loja': {
    titulo: 'Catálogo de Segurança Eletrônica | QTech',
    descricao: 'Busque câmeras, controle de acesso, fechaduras, redes e alarmes por nome, modelo, marca ou categoria e monte seu orçamento.',
    imagem: '/optimized/hero3-1280.webp'
  },
  ...Object.fromEntries(servicosSeo.map((s) => [`/servicos/${s.slug}`, {
    titulo: s.titulo,
    descricao: s.descricao,
    imagem: s.imagem,
    servico: s
  }]))
};

export function servicoPorSlug(slug) {
  return servicosSeo.find((servico) => servico.slug === slug);
}
