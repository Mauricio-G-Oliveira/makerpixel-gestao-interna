export interface ManualEstudo {
  id: string;
  numero: string;
  titulo: string;
  subtitulo: string;
  categoria: 'engenharia' | 'rotina-fiscal' | 'objecoes' | 'vendas' | 'auditor-reforma';
  tempoLeitura: string;
  resumo: string;
  topicos: {
    titulo: string;
    conteudo: string;
    destaques?: string[];
    alerta?: string;
  }[];
  conclusoesChave: string[];
}

export const MANUAIS_ESTUDOS: ManualEstudo[] = [
  {
    id: 'manual-notasync-sefsc',
    numero: 'MANUAL 01',
    titulo: 'Engenharia do NotaSync & SEF/SC (SAT Estadual)',
    subtitulo: 'Como funciona a captura noturna de NFC-e (mod. 65) via certificado A1 do contabilista',
    categoria: 'engenharia',
    tempoLeitura: '8 min',
    resumo: 'Guia técnico sobre o funcionamento do SAT de Santa Catarina, a prerrogativa do contador vinculado e como o robô do NotaSync baixa cupons fiscais às 03:00 sem cobrar por CNPJ.',
    topicos: [
      {
        titulo: '1. O que é o SAT/SC e o Papel do Contabilista',
        conteudo: `O Sistema de Administração Tributária (SAT) da Secretaria de Estado da Fazenda de Santa Catarina (SEF/SC) é a plataforma onde todos os contribuintes do estado possuem suas inscrições estaduais ativas e vinculam seus contabilistas responsáveis.
Quando um escritório contábil assume uma empresa em SC, o contabilista é formalmente cadastrado perante o fisco estadual como o responsável técnico pelas declarações e escrituração. Isso confere ao certificado digital A1 do escritório (ou do contador responsável) a permissão legal e técnica de consultar documentos fiscais autorizados para aquele CNPJ.`,
        destaques: [
          'Vínculo no SAT: 1 único certificado do escritório tem autorização para consultar todas as empresas da carteira.',
          'Dispensa certificados individuais de cada cliente para a rotina de NFC-e.',
          'Usa o serviço da SEF/SC disponível para o contador vinculado no SAT.'
        ]
      },
      {
        titulo: '2. NFC-e (Mod. 65) vs. NF-e (Mod. 55) Nacional',
        conteudo: `Muitos contadores confundem os ambientes de autorização:
- NF-e (Modelo 55 - Notas de Produtos/Atacado/Indústria): É autorizada nacionalmente (Ambiente Nacional RFB / SVRS) e pode ser consultada via webservice nacional de Distribuição DFe.
- NFC-e (Modelo 65 - Nota Fiscal de Consumidor Eletrônica / Varejo): Fica hospedada nos servidores da SEF/SC. O webservice nacional da Receita Federal não distribui XMLs completos de NFC-e para terceiros.
Por isso, soluções genéricas de mercado exigem que o cliente do escritório instale um programa no caixa PDV da loja para enviar a nota. Se o cliente desliga o computador ou a internet cai, o contador fica sem o XML.`,
        alerta: 'O diferencial do NotaSync: ele busca direto na fonte estadual da SEF/SC, dispensando aplicativo na máquina do cliente final.'
      },
      {
        titulo: '3. A Rotina Noturna das 03:00 e Gestão de Cancelamentos',
        conteudo: `O robô do NotaSync foi projetado para operar no horário de menor tráfego dos servidores da SEF/SC:
1. Disparo Automático: Toda madrugada às 03:00, o serviço itera sobre a lista de CNPJs cadastrados no escritório.
2. Consulta Incremental: O robô solicita as notas emitidas e cruza com a base local para baixar novos XMLs.
3. Tratamento de Eventos de Cancelamento: Quando um caixa emite um cupom e cancela em seguida, o NotaSync rastreia os eventos de cancelamento na SEF/SC e sinaliza o XML no pacote, evitando tributar notas anuladas.
4. Pacote Mensal ZIP: No fechamento do mês, o sistema organiza os XMLs em pastas por CNPJ e competência, prontos para importar no sistema contábil.`,
        destaques: [
          'Processo automático sem intervenção manual diária.',
          'Identificação de cupons cancelados.',
          'Organização de diretórios por competência e empresa.'
        ]
      },
      {
        titulo: '4. Modelo por Plano sem Cobrança por CNPJ',
        conteudo: `Cobrar taxa adicional por cada CNPJ ativo adicionado eleva o custo conforme a carteira do escritório cresce.
Na MakerPixel, o valor é estabelecido pelo plano do escritório (Essencial, Escritório ou Escritório+), permitindo que o contador atenda seus clientes comerciais dentro dos limites do plano sem cobranças surpresa por documento consultado.`,
        destaques: [
          'Previsibilidade de custos para o titular do escritório.',
          'Planos dimensionados pelo porte da equipe.',
          'Argumento claro contra modelos com cobrança por nota ou por CNPJ adicional.'
        ]
      }
    ],
    conclusoesChave: [
      'NFC-e mod. 65 em SC fica disponível na SEF/SC, não no ambiente nacional.',
      'O certificado A1 vinculado no SAT dá acesso às empresas da carteira.',
      'O NotaSync roda de madrugada, identifica cancelamentos e organiza os ZIPs mensais.',
      'Modelo por plano do escritório, sem cobrança avulsa por nota.'
    ]
  },
  {
    id: 'manual-rotina-fiscal-sc',
    numero: 'MANUAL 02',
    titulo: 'Rotina do Escritório Contábil & Calendário Fiscal em SC',
    subtitulo: 'Entenda os prazos, o fluxo dos fechamentos e onde o NotaSync apoia o contador',
    categoria: 'rotina-fiscal',
    tempoLeitura: '7 min',
    resumo: 'Mapeamento das rotinas de DIME, SPED Fiscal, DAS Simples Nacional e o fluxo dos dias 01 a 05 quando o contador precisa reunir os XMLs para apuração.',
    topicos: [
      {
        titulo: '1. O Calendário de Fechamento do Setor Fiscal',
        conteudo: `Para conversar com propriedade com um contador, é fundamental conhecer as datas críticas do setor fiscal:
- Dias 01 a 05 do mês: Período de recolhimento de documentos. A equipe fiscal gasta tempo contatando clientes para solicitar os arquivos fiscais do mês anterior.
- Dia 10: Vencimento do ICMS normal e ICMS-ST em Santa Catarina para empresas do regime normal.
- Dia 15 a 20: Vencimento do DAS (Documento de Arrecadação do Simples Nacional). Para calcular a receita e gerar a guia no PGDAS-D, a equipe precisa de todas as notas emitidas apuradas.
- Dias 20 a 25: Prazos de entrega da DIME (Declaração de ICMS e do Movimento Econômico de SC) e SPED Fiscal (EFD ICMS/IPI).`,
        destaques: [
          'O dia 20 é um marco importante: atrasos na apuração podem gerar juros e retrabalho.',
          'Se o comerciante enviar o XML com atraso, a equipe precisa acelerar a conferência sob pressão.'
        ]
      },
      {
        titulo: '2. Riscos de Divergências na SEF/SC',
        conteudo: `A Fazenda de Santa Catarina cruza dados das notas fiscais com informações prestadas por operadoras de cartão e instituições de pagamento (PIX):
- Omissão de NFC-e: Se houve venda no cartão ou PIX e a nota correspondente não foi escriturada no período, o fisco pode emitir notificação de inconsistência.
- Obrigações Acessórias: Declarar fora do prazo ou com omissões acarreta penalidades previstas no regulamento do ICMS de SC.
- Manutenção do Regime: Pendências reiteradas podem comprometer a regularidade fiscal da empresa atendida.`,
        alerta: 'Ter os XMLs da SEF/SC organizados no início do mês ajuda a equipe a apurar com segurança e evitar notificações fiscais.'
      },
      {
        titulo: '3. Onde o NotaSync Apoia o Setor Fiscal',
        conteudo: `Ao utilizar o NotaSync, a rotina dos primeiros dias do mês ganha previsibilidade:
No primeiro dia útil, os XMLs das empresas de comércio monitoradas já foram baixados e estão organizados por pasta de empresa e competência, com as notas canceladas separadas.
O analista fiscal importa os arquivos diretamente no sistema contábil para iniciar a apuração sem depender do envio manual por parte do cliente.`,
        destaques: [
          'Redução do tempo gasto solicitando arquivos a lojistas.',
          'Menos correria na primeira quinzena do mês.',
          'Mais tempo para a equipe focar na conferência fiscal e orientação ao cliente.'
        ]
      }
    ],
    conclusoesChave: [
      'O setor fiscal trabalha com prazos regulamentares rígidos (dias 10, 15 e 20).',
      'A falta de XMLs no início do mês atrasa a apuração do Simples Nacional e do ICMS.',
      'Cruzamentos entre meios de pagamento e documentos fiscais exigem atenção na escrituração.',
      'O NotaSync disponibiliza os XMLs no início do mês para importação no ERP contábil.'
    ]
  },
  {
    id: 'manual-matriz-objecoes',
    numero: 'MANUAL 03',
    titulo: 'Matriz de Objeções Reais & Argumentação Comercial',
    subtitulo: 'Como responder com clareza técnica às principais dúvidas dos contadores',
    categoria: 'objecoes',
    tempoLeitura: '9 min',
    resumo: 'Respostas fundamentadas para dúvidas sobre soluções de mercado (SIEG/Arquivei), guarda do certificado A1, rotina de clientes e proposta de valor.',
    topicos: [
      {
        titulo: 'Objeção 1: "Já usamos o SIEG / Arquivei / Busca XML e nos atende"',
        conteudo: `Por que o contador fala isso: Ele já utiliza uma ferramenta para NF-e nacional e quer entender se há duplicidade.
Como responder:
"O SIEG e o Arquivei são ferramentas estabelecidas para NF-e modelo 55 em nível nacional. No entanto, para comércio varejista em Santa Catarina — estabelecimentos que emitem NFC-e modelo 65 —, o documento fica nos servidores da SEF/SC.
Geralmente essas soluções dependem de um aplicativo instalado no computador do cliente ou do envio manual de arquivos.
O NotaSync atua especificamente nessa necessidade: busca a NFC-e modelo 65 direto na SEF/SC por meio do certificado A1 vinculado no SAT estadual, sem exigir instalação de aplicativo no lojista. E sem acréscimo de taxa por cada CNPJ atendido."`,
        destaques: [
          'Reconheça o papel da ferramenta atual para NF-e nacional.',
          'Aponte a diferença técnica da NFC-e mod. 65 em Santa Catarina.',
          'Destaque que o lojista não precisa instalar nada no caixa.'
        ]
      },
      {
        titulo: 'Objeção 2: "É seguro utilizar o certificado digital A1 no sistema?"',
        conteudo: `Por que o contador fala isso: O certificado do escritório é o instrumento de assinatura das obrigações fiscais e exige zelo rigoroso.
Como responder:
"A segurança do certificado é prioridade no desenho do sistema:
1) Criptografia: O arquivo e a senha são protegidos em repouso com chaves assimétricas; a senha não fica exposta em texto puro.
2) Escopo Restrito: O certificado é utilizado exclusivamente na comunicação com o webservice de consulta da SEF/SC. O sistema não acessa contas bancárias, Receita Federal ou e-CAC.
3) Trilha de Auditoria: As consultas registram data, hora e retorno do serviço estadual, em conformidade com as diretrizes da LGPD. Podemos iniciar um teste com empresas selecionadas para acompanhamento técnico."`,
        destaques: [
          'Transmita segurança técnica com serenidade.',
          'Esclareça que o escopo limita-se à consulta na SEF/SC.',
          'Ofereça início gradual com poucas empresas para validação.'
        ]
      },
      {
        titulo: 'Objeção 3: "Meus clientes enviam os arquivos todo mês"',
        conteudo: `Por que o contador fala isso: O sócio muitas vezes não acompanha o dia a dia da triagem de e-mails da bancada fiscal.
Como responder:
"É excelente quando os clientes mantêm o envio em dia. Contudo, mesmo em carteiras organizadas, conferir se todas as notas do período chegaram, verificar cupons de finais de semana e identificar notas canceladas na SEF/SC toma tempo da equipe.
Com o NotaSync, no dia 01 os arquivos já estão reunidos e verificados na pasta de cada empresa, liberando a equipe para focar na apuração."`,
        destaques: [
          'Valorize a disciplina dos clientes do escritório.',
          'Lembre a necessidade de conferir notas canceladas e períodos completos.',
          'Ressalte o ganho de tempo na rotina interna da equipe.'
        ]
      },
      {
        titulo: 'Objeção 4: "Quanto custa? Não pretendemos aumentar custos no momento"',
        conteudo: `Por que o contador fala isso: Decisões financeiras avaliam a relação entre benefício operacional e valor contratado.
Como responder:
"Cobrar XML cliente por cliente toma horas da equipe fiscal todo mês. O NotaSync trabalha com planos estruturados pelo tamanho da equipe (Essencial, Escritório e Escritório+), com acompanhamento na configuração inicial.
O objetivo é que o ganho de produtividade já compense a contratação desde o primeiro fechamento. Podemos agendar uma demonstração curta pelo Google Meet para você ver o painel com os seus próprios critérios?"`,
        destaques: [
          'Foque na redução de tempo e de retrabalho da equipe.',
          'Proponha demonstração objetiva sem compromisso.'
        ]
      }
    ],
    conclusoesChave: [
      'Apresente os diferenciais com clareza e respeito às ferramentas que o contador já usa.',
      'O ponto central em SC é a captura direta de NFC-e 65 na SEF/SC.',
      'Explique a proteção do certificado A1: criptografia, escopo SEF/SC e LGPD.',
      'Conduza a conversa para uma demonstração prática ou período de teste.'
    ]
  },
  {
    id: 'manual-roteiro-vendas-15min',
    numero: 'MANUAL 04',
    titulo: 'Roteiro de Demonstração & Apresentação (15 Minutos)',
    subtitulo: 'Estrutura objetiva para reuniões de apresentação do produto a escritórios contábeis',
    categoria: 'vendas',
    tempoLeitura: '8 min',
    resumo: 'Passo a passo objetivo para apresentar o NotaSync, o Auditor IBS/CBS e o Em Dia ao titular ou gestor do escritório, com foco em diagnóstico e próximos passos.',
    topicos: [
      {
        titulo: '00:00 às 02:30 - Abertura, Contexto Local & Objetividade',
        conteudo: `Objetivo: Apresentar-se com clareza, contextualizar o foco no fisco catarinense e alinhar a duração da conversa.
O que falar:
"Olá [Nome do Contador], tudo bem? Obrigado pelo seu tempo. Sou o Maurício da MakerPixel, aqui de Tubarão / Santa Catarina.
Somos de Santa Catarina e o produto foi feito para a rotina da SEF/SC e os desafios do setor fiscal no estado.
Reservei 15 minutos para ser direto ao ponto: vou te mostrar como o NotaSync, o Auditor IBS/CBS e o Em Dia auxiliam a rotina fiscal do escritório. Tudo bem?"`,
        destaques: [
          'Contexto regional: empresa catarinense focada nas regras da SEF/SC.',
          'Respeito ao tempo do contador com reunião cronometrada em 15 minutos.'
        ]
      },
      {
        titulo: '02:30 às 05:30 - Perguntas de Diagnóstico (Entender a Rotina Atual)',
        conteudo: `Objetivo: Ouvir o contador sobre como o escritório lida com a captura de notas e com os novos desafios fiscais.
Perguntas para a conversa:
1. "Como funciona hoje a recepção de NFC-e (modelo 65) dos clientes de varejo? A equipe precisa solicitar os arquivos no fechamento?"
2. "Vocês já identificaram divergências decorrentes de notas canceladas que o cliente não comunicou ao escritório?"
3. "O seu sistema contábil principal hoje é o SCI Único, Domínio ou Questor?"
4. "E em relação à Reforma Tributária, como vocês pretendem conferir as alíquotas de IBS e CBS das notas recebidas?"
Escute com atenção as respostas para direcionar os pontos de maior interesse na demonstração.`,
        alerta: 'Nesta etapa, priorize ouvir as necessidades do escritório antes de detalhar as telas.'
      },
      {
        titulo: '05:30 às 09:00 - Demonstração Prática do NotaSync',
        conteudo: `Objetivo: Apresentar o funcionamento da busca noturna e a organização dos arquivos.
O que apresentar:
"Este é o painel do NotaSync.
A conexão utiliza o certificado digital A1 cadastrado perante o SAT da Fazenda Estadual. A lista de empresas atendidas é informada no sistema.
Diariamente, às 03:00 da madrugada, o robô consulta as notas autorizadas na SEF/SC, identifica cancelamentos e mantém a base atualizada.
No fechamento, o analista fiscal gera o arquivo ZIP com os XML organizados por empresa e competência, para importar no seu sistema contábil habitual, sem depender do envio manual pelo comerciante."`,
        destaques: [
          'Exiba o painel e a listagem de empresas.',
          'Mostre a identificação de cancelamentos de cupons.',
          'Destaque que o cliente final não precisa operar nenhum aplicativo.'
        ]
      },
      {
        titulo: '09:00 às 12:00 - Auditor IBS/CBS & Gestão de Rotinas (Em Dia)',
        conteudo: `Objetivo: Mostrar os recursos complementares de auditoria da Reforma Tributária e acompanhamento operacional.
O que falar:
"Além da captura de documentos, a plataforma traz dois módulos essenciais:
1) Auditor IBS/CBS: Confere com a calculadora da Receita Federal (serviço público em piloto) a tributação de IBS e CBS nas notas emitidas e recebidas, considerando o limite do NCM cadastrado na nota.
2) Módulo Em Dia: Organiza o checklist operacional de entregas fiscais e contábeis por competência, facilitando o acompanhamento das rotinas da equipe."`,
        destaques: [
          'Conferência de IBS/CBS baseada na calculadora da Receita Federal (serviço público em piloto) considerando o limite do NCM cadastrado.',
          'Controle de rotinas operacionais no Em Dia.',
          'Ambiente integrado para o setor fiscal.'
        ]
      },
      {
        titulo: '12:00 às 15:00 - Proposta de Teste Piloto & Próximos Passos',
        conteudo: `Objetivo: Concluir com uma proposta prática de avaliação assistida.
O que falar:
"[Nome do Contador], para que você e sua equipe possam avaliar na prática:
Podemos selecionar 2 ou 3 empresas da sua carteira para um período de teste assistido neste fechamento.
Fazemos a configuração inicial juntos em poucos minutos. A equipe acompanha a rotina de download e avalia a facilidade no dia a dia.
Qual seria um bom momento para iniciarmos essa configuração: amanhã à tarde ou depois de amanhã?"`,
        destaques: [
          'Proposta de teste com empresas selecionadas.',
          'Acompanhamento direto na configuração inicial.',
          'Definição clara do próximo passo.'
        ]
      }
    ],
    conclusoesChave: [
      'Mantenha a apresentação focada em 15 minutos.',
      'Faça perguntas de diagnóstico para compreender a rotina do escritório.',
      'Demonstre o NotaSync, o Auditor IBS/CBS e o Em Dia de forma objetiva.',
      'Finalize com o convite para um teste com empresas selecionadas.'
    ]
  }
];
