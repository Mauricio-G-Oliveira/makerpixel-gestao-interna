export interface MaterialComercial {
  id: string;
  titulo: string;
  categoria: 'mockups' | 'carrossel' | 'dor' | 'stories' | 'reforma';
  subtitulo: string;
  imagemUrl: string;
  imagensCarrossel?: string[];
  descricao: string;
  textoWhatsApp: string;
  tags: string[];
}

export interface SlideApresentacao {
  numero: number;
  titulo: string;
  tempoSugerido: string;
  imagemUrl: string;
  pontoChave: string;
  roteiroFala: string;
  perguntaGatilho: string;
}

export const MATERIAIS_COMERCIAIS: MaterialComercial[] = [
  // 1. MOCKUPS & PAINÉIS DO SISTEMA
  {
    id: 'mat-mockup-painel',
    titulo: 'Painel ao Vivo do NotaSync (Visão Diária das Empresas)',
    categoria: 'mockups',
    subtitulo: 'Dashboard de monitoramento das NFC-e capturadas na SEF/SC',
    imagemUrl: './materiais/post-03.png',
    descricao: 'Mockup de alta fidelidade mostrando o painel web: 42 empresas monitoradas, 18.420 notas no mês, 12 cancelamentos identificados e status da busca da madrugada (03:00). Tela ilustrativa, dados fictícios. Demonstra transparência e organização profissional.',
    textoWhatsApp: `Olá! Segue uma prévia da tela do NotaSync da MakerPixel (tela ilustrativa, dados fictícios). É assim que o setor fiscal acompanha as NFC-e de todos os clientes do escritório em um único lugar: confirmação de download noturno, notas canceladas na SEF/SC e geração do pacote ZIP pronto para o seu ERP contábil. Quer ver funcionando na prática?`,
    tags: ['NotaSync', 'Dashboard', 'SEF/SC', 'NFC-e', 'Ao Vivo'],
  },
  {
    id: 'mat-central-poster',
    titulo: 'Ecossistema Central Contábil (Tudo num Lugar Só)',
    categoria: 'mockups',
    subtitulo: 'Visão integrada com NotaSync, Auditor IBS/CBS e Em Dia',
    imagemUrl: './materiais/post-07.png',
    descricao: 'Apresenta a plataforma da MakerPixel: Captura de Documentos Fiscais na SEF/SC (NotaSync), Auditoria de IBS/CBS que confere com a calculadora da Receita Federal (serviço público em piloto) considerando o limite do NCM cadastrado na nota e Gestão de Obrigações do Escritório (Em Dia).',
    textoWhatsApp: `Olá! Desenvolvemos na MakerPixel uma plataforma para escritórios de SC: captura de XMLs de NFC-e na SEF/SC pelo NotaSync, conferência de IBS/CBS com a calculadora da Receita Federal (serviço público em piloto) e checklist de obrigações com o Em Dia. Posso te apresentar em 10 minutinhos pelo Meet?`,
    tags: ['Central Contábil', 'NotaSync', 'Auditor IBS/CBS', 'Em Dia'],
  },
  {
    id: 'mat-print-site-desktop',
    titulo: 'Site MakerPixel Techsystem (Desktop)',
    categoria: 'mockups',
    subtitulo: 'Página institucional em www.makerpixeltech.com.br',
    imagemUrl: './materiais/print_makerpixelsite_desktop.png',
    descricao: 'Captura da página inicial do site, destacando a proposta de valor, status do programa piloto em Santa Catarina e canais de contato direto com o desenvolvedor.',
    textoWhatsApp: `Nosso site está no ar com todos os detalhes técnicos do NotaSync e dos módulos fiscais: https://www.makerpixeltech.com.br. Atendemos escritórios contábeis de Santa Catarina com suporte direto do desenvolvedor.`,
    tags: ['Site', 'Institucional', 'Santa Catarina'],
  },

  // 2. CARROSSÉIS DIDÁTICOS (PASSO A PASSO & SEGURANÇA)
  {
    id: 'mat-carrossel-passo-a-passo',
    titulo: 'Carrossel: Como Funciona em 4 Passos Simples',
    categoria: 'carrossel',
    subtitulo: 'Do certificado A1 até o ZIP mensal pronto para importação',
    imagemUrl: './materiais/post-02-1.png',
    imagensCarrossel: [
      './materiais/post-02-1.png',
      './materiais/post-02-2.png',
      './materiais/post-02-3.png',
      './materiais/post-02-4.png',
    ],
    descricao: 'Lâminas explicativas em 4 etapas: 1) Conecta o certificado A1 do escritório vinculado no SAT; 2) Cadastra a lista de CNPJs uma única vez; 3) O robô baixa as notas e cancelamentos de madrugada; 4) Você baixa o ZIP mensal e importa no sistema contábil.',
    textoWhatsApp: `Veja como o NotaSync funciona em 4 passos simples:
1️⃣ Conecta o certificado A1 do escritório vinculado no SAT estadual;
2️⃣ Cadastra os CNPJs atendidos uma única vez;
3️⃣ O robô baixa as NFC-e e cancelamentos de madrugada direto da SEF/SC;
4️⃣ Você baixa o ZIP com os XML organizados por empresa e competência, para importar no seu sistema contábil.
Sem cobrar taxa por nota consultada e sem depender de o cliente te mandar nada!`,
    tags: ['Passo a Passo', 'Carrossel', 'Automação', 'Sem Cobrar Cliente'],
  },
  {
    id: 'mat-carrossel-seguranca',
    titulo: 'Carrossel: Segurança do Certificado A1 & LGPD',
    categoria: 'carrossel',
    subtitulo: 'Criptografia em repouso, escopo SEF/SC e sem texto puro',
    imagemUrl: './materiais/post-04-1.png',
    imagensCarrossel: [
      './materiais/post-04-1.png',
      './materiais/post-04-2.png',
      './materiais/post-04-3.png',
      './materiais/post-04-4.png',
    ],
    descricao: 'Aborda a segurança do certificado digital: explica a criptografia com chaves assimétricas, escopo restrito à SEF/SC (não acessa contas bancárias nem e-CAC) e trilha de auditoria para acompanhamento.',
    textoWhatsApp: `Sobre a segurança do certificado A1 no NotaSync:
🔒 Criptografia em repouso com chave assimétrica (senha não fica em texto puro);
🏛️ Escopo restrito exclusivamente ao webservice da SEF/SC (sem acesso a contas ou e-CAC);
📋 Trilha de auditoria em conformidade com as diretrizes da LGPD.
Segurança técnica desenhada para a rotina contábil.`,
    tags: ['Segurança', 'Certificado A1', 'LGPD', 'Criptografia'],
  },

  // 3. PÍLULAS DE DOR & ABORDAGEM DE PROSPECÇÃO
  {
    id: 'mat-dor-cliente-por-cliente',
    titulo: 'Post de Impacto: "Ainda baixa NFC-e cliente por cliente?"',
    categoria: 'dor',
    subtitulo: 'Toca na ferida do fechamento fiscal manual de final de mês',
    imagemUrl: './materiais/post-01.png',
    descricao: 'Ideal para primeira abordagem. Foca na frustração real do setor fiscal: clientes que não mandam XML, notas canceladas que ninguém avisou e tempo perdido baixando nota por nota no site da Fazenda.',
    textoWhatsApp: `Cobrar XML de cliente no dia 30 é a pior parte do fechamento fiscal, né?
Com o NotaSync, esse processo roda sozinho de madrugada direto da Fazenda de SC (SEF/SC).
Menos tempo cobrando documento, mais tempo para a contabilidade consultiva do seu escritório.
Estamos abrindo vagas para o programa piloto em Tubarão e região. Quer fazer um teste sem compromisso?`,
    tags: ['Dor de Fechamento', 'NFC-e', 'Fechamento Fiscal', '1ª Abordagem'],
  },
  {
    id: 'mat-bastidores-desenvolvedor',
    titulo: 'Bastidores: Desenvolvedor que Entende a Rotina Contábil',
    categoria: 'dor',
    subtitulo: 'Atendimento humanizado direto com Mauricio Goulart de Oliveira',
    imagemUrl: './materiais/post-08.png',
    descricao: 'Demonstra autoridade e proximidade: quem atende e desenvolve é um profissional de tecnologia que convive com a rotina dos escritórios contábeis de Santa Catarina. Elimina a frieza das grandes empresas de software.',
    textoWhatsApp: `Diferente de sistemas de prateleira onde você cai num robô de call center, na MakerPixel o suporte e a implantação são feitos diretamente comigo, Mauricio Goulart, desenvolvedor especializado no ecossistema fiscal catarinense. Quando tiver 10 minutinhos, podemos conversar!`,
    tags: ['Atendimento Direto', 'Mauricio Oliveira', 'Proximidade Local'],
  },
  {
    id: 'mat-chamada-piloto',
    titulo: 'Chamada: Vagas para o Programa Piloto em SC',
    categoria: 'dor',
    subtitulo: 'Convite para escritórios parceiros pioneiros',
    imagemUrl: './materiais/post-09.png',
    descricao: 'Material focado em conversão e fechamento: convida o escritório a se tornar um parceiro pioneiro do programa piloto, com condições exclusivas e implantação assistida.',
    textoWhatsApp: `Estamos selecionando escritórios de contabilidade em Santa Catarina para o Programa Piloto do NotaSync: implantação gratuita assistida, captura noturna das NFC-e e canal direto de melhorias no produto. Restam poucas vagas na nossa região. Gostaria de incluir o seu escritório?`,
    tags: ['Programa Piloto', 'Vagas Abertas', 'Parceria', 'SC'],
  },

  // 4. REFORMA TRIBUTÁRIA & IBS/CBS
  {
    id: 'mat-reforma-cclasstrib',
    titulo: 'Reforma Tributária: O que é o cClassTrib?',
    categoria: 'reforma',
    subtitulo: 'Classificação Tributária e o impacto no cadastro de produtos',
    imagemUrl: './materiais/post-05.png',
    descricao: 'Conteúdo técnico sobre o novo campo cClassTrib introduzido pelas notas técnicas da Reforma Tributária (IBS/CBS), explicando a conferência com a calculadora da Receita Federal (serviço público em piloto) considerando o limite do NCM cadastrado na nota.',
    textoWhatsApp: `Você sabia que a Reforma Tributária já exige atenção com o campo cClassTrib no cadastro de mercadorias? Na MakerPixel temos o Auditor IBS/CBS, que confere com a calculadora da Receita Federal (serviço público em piloto) considerando o limite do NCM cadastrado na nota. Quer saber mais sobre nossas rotinas fiscais?`,
    tags: ['Reforma Tributária', 'cClassTrib', 'IBS', 'CBS', 'Fisco'],
  },

  // 5. STORIES VERTICAIS (WHATSAPP STATUS / INSTAGRAM)
  {
    id: 'mat-story-notasync',
    titulo: 'Story Vertical: NotaSync SEF/SC',
    categoria: 'stories',
    subtitulo: 'Formato 9:16 ideal para status de WhatsApp e Direct',
    imagemUrl: './materiais/story-notasync.png',
    descricao: 'Arte vertical estilizada com alta legibilidade para visualização em celulares. Excelente para postar nos status do WhatsApp comercial ou enviar como imagem única no chat com o contador.',
    textoWhatsApp: `Os XMLs das NFC-e dos seus clientes todo dia, de madrugada, direto da Fazenda de SC. Conheça o NotaSync da MakerPixel!`,
    tags: ['Story', 'Vertical', 'Status WhatsApp', 'Mobile'],
  },
  {
    id: 'mat-story-piloto',
    titulo: 'Story Vertical: Programa Piloto Santa Catarina',
    categoria: 'stories',
    subtitulo: 'Formato 9:16 focado no convite para o piloto',
    imagemUrl: './materiais/story-piloto.png',
    descricao: 'Story chamativo para convidar escritórios parceiros para o programa piloto com implantação assistida.',
    textoWhatsApp: `Inscrições abertas para o Programa Piloto do NotaSync em SC. Teste a captura noturna de NFC-e no seu escritório!`,
    tags: ['Story', 'Piloto', 'Vertical'],
  },
  {
    id: 'mat-story-central',
    titulo: 'Story Vertical: Central Contábil Integrada',
    categoria: 'stories',
    subtitulo: 'Apresentação geral da suíte de ferramentas da MakerPixel',
    imagemUrl: './materiais/story-central.png',
    descricao: 'Story apresentando a Central Contábil e o ecossistema tecnológico completo da MakerPixel.',
    textoWhatsApp: `Central Contábil MakerPixel: tecnologia e inteligência para escritórios de contabilidade em Santa Catarina.`,
    tags: ['Story', 'Central Contábil', 'Vertical'],
  },
];

// ROTEIRO DE APRESENTAÇÃO CRONOMETRADA (PITCH DECK DE 15 MINUTOS)
export const SLIDES_APRESENTACAO: SlideApresentacao[] = [
  {
    numero: 1,
    titulo: 'O Problema: O Fechamento Fiscal no Escuro',
    tempoSugerido: 'Minuto 0 a 3',
    imagemUrl: './materiais/post-01.png',
    pontoChave: 'A equipe fiscal perde dias ligando e cobrando XMLs de NFC-e de comerciantes e MEIs.',
    roteiroFala: `Prezado [Nome do Contador], todo mês é o mesmo sufoco: chega o dia 28 ou 30 e a equipe fiscal tem que parar tudo para ligar para cliente pedindo arquivo XML. O cliente manda compactado errado, esquece de enviar, ou não avisa que cancelou nota. A equipe acaba tendo que entrar no site da SEF/SC e baixar nota por nota na mão. Cobrar XML cliente por cliente toma horas valiosas da equipe fiscal todo mês, tempo que poderia estar dedicado ao atendimento ou consultoria.`,
    perguntaGatilho: `"Quantas horas em média sua equipe gasta todo final de mês só correndo atrás de XML que o cliente não mandou?"`,
  },
  {
    numero: 2,
    titulo: 'A Solução: O NotaSync Conecta Direto na SEF/SC',
    tempoSugerido: 'Minuto 3 a 6',
    imagemUrl: './materiais/post-03.png',
    pontoChave: 'Captura noturna automática via certificado do próprio escritório vinculado no SAT.',
    roteiroFala: `É exatamente essa dor que o NotaSync resolve. O robô conecta diretamente nos servidores da SEF/SC toda madrugada às 03:00 usando o certificado digital A1 do escritório vinculado ao SAT estadual. Ele varre todos os CNPJs autorizados do seu escritório, baixa os XMLs das NFC-e autorizadas e identifica qualquer evento de cancelamento sem você precisar cobrar nada de nenhum comerciante.`,
    perguntaGatilho: `"Imagine chegar no escritório no dia 1º de cada mês e o pacote ZIP de todas as empresas já estar pronto na sua pasta de rede?"`,
  },
  {
    numero: 3,
    titulo: 'Como Funciona na Prática: 4 Passos Sem Complicação',
    tempoSugerido: 'Minuto 6 a 9',
    imagemUrl: './materiais/post-02-1.png',
    pontoChave: 'Implantação em menos de 48h sem mudar o software contábil que você já usa.',
    roteiroFala: `A implantação não exige trocar nada no seu escritório: 1) Vinculamos o certificado do escritório no SAT; 2) Cadastramos a lista de CNPJs atendidos; 3) O robô roda de madrugada em segundo plano; 4) No final do período, você baixa o lote compactado e importa diretamente no seu ERP contábil habitual. E o melhor: sem cobrança de taxas por nota consultada.`,
    perguntaGatilho: `"O seu sistema contábil principal hoje é o SCI Único, Domínio ou Questor?"`,
  },
  {
    numero: 4,
    titulo: 'Segurança & LGPD: Proteção do Certificado A1',
    tempoSugerido: 'Minuto 9 a 12',
    imagemUrl: './materiais/post-04-1.png',
    pontoChave: 'Criptografia assimétrica em repouso e escopo restrito à SEF/SC.',
    roteiroFala: `Sabemos que o certificado digital é o bem mais precioso do escritório. Por isso construímos uma arquitetura blindada: as chaves são criptografadas em repouso, a senha não é armazenada em texto puro, e o escopo do robô é restrito à captura de documentos na SEF/SC — ele não tem acesso a movimentações bancárias nem a serviços federais. Tudo com trilha de auditoria em conformidade com as diretrizes da LGPD.`,
    perguntaGatilho: `"Para nós, segurança não é diferencial, é pré-requisito fundamental."`,
  },
  {
    numero: 5,
    titulo: 'Proposta: Programa Piloto Sem Custo Inicial',
    tempoSugerido: 'Minuto 12 a 15',
    imagemUrl: './materiais/post-09.png',
    pontoChave: 'Teste assistido com 2 ou 3 empresas para o contador ver o resultado na tela.',
    roteiroFala: `Nós estamos abrindo o Programa Piloto do NotaSync para um grupo seleto de escritórios aqui de Tubarão e região. Eu mesmo faço a parametrização inicial com vocês, colocamos 2 ou 3 empresas mais problemáticas para rodar neste mês, e sua equipe avalia a economia real de tempo. Se fizer sentido, nós conversamos sobre a mensalidade do escritório; se não fizer, vocês não pagam nada e já ficam com os XMLs capturados. Vamos testar?`,
    perguntaGatilho: `"Qual é o primeiro cliente de comércio que você gostaria de colocar no teste para não precisar mais cobrar XML dele?"`,
  },
];
