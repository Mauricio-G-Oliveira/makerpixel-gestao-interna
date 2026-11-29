export interface ManualEstudo {
  id: string;
  numero: string;
  titulo: string;
  subtitulo: string;
  categoria: 'engenharia' | 'sci-unico' | 'rotina-fiscal' | 'objecoes' | 'vendas';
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
    resumo: 'Guia técnico aprofundado sobre o funcionamento do SAT de Santa Catarina, a prerrogativa do contador vinculado e como o robô do NotaSync baixa cupons fiscais às 03:00 sem cobrar por CNPJ.',
    topicos: [
      {
        titulo: '1. O que é o SAT/SC e o Papel do Contabilista',
        conteudo: `O Sistema de Administração Tributária (SAT) da Secretaria de Estado da Fazenda de Santa Catarina (SEF/SC) é a plataforma onde todos os contribuintes do estado possuem suas inscrições estaduais ativas e vinculam seus contabilistas responsáveis.
Quando um escritório contábil assume uma empresa em SC, o contabilista é formally cadastrado perante o fisco estadual como o responsável técnico pelas declarações e escrituração. Isso confere ao certificado digital A1 do escritório (ou do contador responsável) a permissão legal e técnica de consultar documentos fiscais autorizados para aquele CNPJ.`,
        destaques: [
          'Vínculo no SAT: 1 único certificado do escritório tem autorização para consultar todas as empresas da carteira.',
          'Dispensa certificados individuais de cada cliente para a rotina de NFC-e.',
          'Em conformidade estrita com as portarias SEF/SC e a legislação tributária estadual.'
        ]
      },
      {
        titulo: '2. NFC-e (Mod. 65) vs. NF-e (Mod. 55) Nacional',
        conteudo: `Muitos contadores confundem os ambientes de autorização:
- NF-e (Modelo 55 - Notas de Produtos/Atacado/Indústria): É autorizada nacionalmente (Ambiente Nacional RFB / SVRS) e pode ser consultada via webservice nacional de Distribuição DFe.
- NFC-e (Modelo 65 - Nota Fiscal de Consumidor Eletrônica / Varejo): Fica hospedada EXCLUSIVAMENTE nos servidores da SEF/SC. O webservice nacional da Receita Federal NÃO distribui XMLs completos de NFC-e para terceiros.
É exatamente por isso que softwares genéricos de mercado (como SIEG ou Arquivei) falham ou exigem que o cliente do escritório instale um programa no caixa PDV da loja para enviar a nota. Se o cliente desliga o computador ou a internet cai, o contador fica sem o XML!`,
        alerta: 'O grande diferencial do NotaSync: ele busca direto na fonte estadual da SEF/SC, dispensando qualquer aplicativo na máquina do cliente final.'
      },
      {
        titulo: '3. A Rotina Noturna das 03:00 e Gestão de Cancelamentos',
        conteudo: `O robô do NotaSync foi projetado para operar no horário de menor tráfego e latência dos servidores da SEF/SC:
1. Disparo Automático: Pontualmente às 03:00 da manhã, o serviço de background acorda e itera sobre a lista de CNPJs cadastrados no escritório.
2. Consulta Incremental: O robô solicita as notas emitidas nas últimas 24 a 72 horas e cruza com a base local para baixar apenas novos XMLs.
3. Tratamento de Eventos de Cancelamento: Muitas vezes um caixa emite um cupom por engano e cancela 10 minutos depois. O NotaSync rastreia os eventos de cancelamento na SEF/SC e marca o XML como cancelado no pacote, impedindo que o escritório tribute notas anuladas.
4. Pacote Mensal ZIP: No fechamento do mês, o sistema compacta todos os XMLs válidos organizados por pasta de CNPJ e competência (Ex: 2026-11/CNPJ_XXX/NFCe/), prontos para importar no sistema contábil.`,
        destaques: [
          'Zero intervenção humana diária.',
          'Detecção precisa de cupons cancelados.',
          'Organização padronizada de diretórios por competência e filial.'
        ]
      },
      {
        titulo: '4. Por que não Cobramos por CNPJ (Diferencial Competitivo)',
        conteudo: `A maioria dos concorrentes de mercado fatura sobre o contador cobrando uma taxa mensal para cada CNPJ ativo adicionado (ex: R$ 15 a R$ 30 por empresa). Para um escritório com 100 empresas de comércio, isso representa R$ 1.500 a R$ 3.000 todo mês só de taxas de XML!
Na MakerPixel Techsystem, nossa infraestrutura é otimizada. Cobramos pelo plano do escritório, permitindo que o contador atenda todos os seus clientes comerciais sem se preocupar com estouro de cota ou cobranças surpresa na fatura.`,
        destaques: [
          'Previsibilidade total de custos para o titular do escritório.',
          'Margem financeira muito superior para a contabilidade.',
          'Argumento matador de vendas contra plataformas tradicionais.'
        ]
      }
    ],
    conclusoesChave: [
      'NFC-e mod. 65 em SC só está disponível na SEF/SC, não no ambiente nacional.',
      'O A1 do escritório vinculado no SAT dá acesso a todas as empresas vinculadas.',
      'O NotaSync roda às 03:00, traz cancelamentos e organiza os ZIPs mensais.',
      'Sem taxa por CNPJ: economia imediata de milhares de reais ao ano.'
    ]
  },
  {
    id: 'manual-sci-unico-partidas',
    numero: 'MANUAL 02',
    titulo: 'Integração SCI Único & Partidas Dobradas',
    subtitulo: 'Como a Central Contábil automatiza a conciliação bancária e exporta lotes para o ERP contábil',
    categoria: 'sci-unico',
    tempoLeitura: '9 min',
    resumo: 'Passo a passo sobre as regras de conciliação bancária, extração de extratos OFX/PDF, motor de de/para e geração de arquivos no leiaute do SCI Único (Visual Sucessor) sem digitação manual.',
    topicos: [
      {
        titulo: '1. O Gargalo da Conciliação Bancária nos Escritórios',
        conteudo: `A conciliação bancária é um dos trabalhos mais repetitivos e caros de uma empresa contábil. Todo mês o cliente manda extratos bancários (em PDF ou até foto de celular) com centenas de linhas: PIX enviados, PIX recebidos, tarifas de TED/DOC, pagamento de fornecedores, maquininhas de cartão (Cielo, Rede, Stone) e juros.
Se o assistente contábil for digitar lançamento por lançamento na tela do sistema contábil, ele perde de 3 a 5 dias úteis por cliente grande! Além disso, a chance de errar dígitos de centavos e desbalancear o balancete é altíssima.`,
        alerta: 'Nosso objetivo: transformar 4 dias de digitação maçante em 10 minutos de conferência e 1 clique de exportação.'
      },
      {
        titulo: '2. Importação Inteligente de Extratos (OFX e PDF com OCR)',
        conteudo: `A Central Contábil da MakerPixel aceita os formatos mais comuns disponibilizados pelos bancos:
- OFX (Open Financial Exchange): Formato estruturado padrão de quase todas as instituições financeiras (Banco do Brasil, Bradesco, Itaú, Santander, Caixa, Sicredi, Sicoob, Nubank, Inter). O sistema faz a leitura nativa dos registros <STMTTRN>, identificando data, valor (positivo/negativo), número de documento e descrição do extrato.
- PDF Nativo / OCR: Para clientes que só sabem tirar PDF do internet banking, a plataforma extrai os lançamentos tabulares com validação de saldo inicial + movimentações = saldo final.`,
        destaques: [
          'Suporte a bancos tradicionais e cooperativas de crédito (Sicoob / Sicredi muito fortes em SC).',
          'Validação matemática automática do saldo entre o primeiro e o último dia do mês.'
        ]
      },
      {
        titulo: '3. Motor de Regras De/Para (Históricos e Contas Contábeis)',
        conteudo: `O segredo da conciliação rápida é o motor de regras reutilizável:
Quando o extrato traz "TAR BANCARIA", o sistema identifica a regra cadastrada:
- Conta Débito: 3.1.3.01.0005 (Despesas Bancárias)
- Conta Crédito: 1.1.1.02.0001 (Banco Conta Movimento)
- Código de Histórico Padrão: 104 ("Tarifa bancária referente a...")
Quando surge um lançamento novo sem regra, o operador seleciona a contrapartida UMA ÚNICA VEZ e clica em "Salvar Regra para Lançamentos Futuros". A partir do mês seguinte, o robô concilia aquele tipo de lançamento automaticamente!`,
        destaques: [
          'Aprendizado contínuo: quanto mais tempo o escritório usa, mais inteligente fica a automação.',
          'Respeito rigoroso ao plano de contas cadastrado no SCI Único.',
          'Partidas dobradas balanceadas (Soma dos Débitos = Soma dos Créditos).'
        ]
      },
      {
        titulo: '4. Geração do Arquivo de Integração para o SCI Único',
        conteudo: `O SCI Único (Visual Sucessor e Sucessor Web) possui um módulo de importação de lançamentos em lote via arquivo de texto (.txt / .csv) com posições ou delimitadores pré-definidos:
- Data do Lançamento (DD/MM/AAAA)
- Código da Conta Débito
- Código da Conta Crédito
- Valor do Lançamento
- Código do Histórico Padrão
- Complemento do Histórico (ex: Nome do fornecedor ou chave PIX extraída do extrato)
A Central Contábil exporta o arquivo exatamente na sintaxe esperada pelo layout padrão da SCI. O usuário entra no SCI Único > Módulo Contábil > Integrações > Importar Lote, seleciona o arquivo e pronto: centenas de lançamentos entram no sistema em 2 segundos, com balancete fechado e auditado.`,
        destaques: [
          'Sem necessidade de redigitação.',
          'Auditoria prévia antes da exportação: alerta em vermelho se houver linha desbalanceada.',
          'Compatibilidade comprovada com a rotina contábil de escritórios de SC.'
        ]
      }
    ],
    conclusoesChave: [
      'A conciliação bancária manual consome até 40% do tempo do setor contábil.',
      'O motor de De/Para memoriza contas e históricos, tornando os meses seguintes automáticos.',
      'Exportação 100% compatível com o leiaute de lote do SCI Único.',
      'O contador ganha precisão milimétrica e entrega o balancete no prazo sem hora extra.'
    ]
  },
  {
    id: 'manual-rotina-fiscal-sc',
    numero: 'MANUAL 03',
    titulo: 'Rotina do Escritório Contábil & Calendário Fiscal em SC',
    subtitulo: 'Entenda os prazos, o estresse dos fechamentos e onde o NotaSync salva a pele do contador',
    categoria: 'rotina-fiscal',
    tempoLeitura: '7 min',
    resumo: 'Mapeamento detalhado dos prazos de DIME, SPED Fiscal, DAS Simples Nacional, multas da SEF/SC e o caos dos dias 01 a 05 quando o contador precisa de todos os XMLs na mesa.',
    topicos: [
      {
        titulo: '1. O Calendário de Fechamento do Setor Fiscal',
        conteudo: `Para vender com autoridade para um contador, você precisa falar a língua dele e sentir a mesma dor que ele sente nas seguintes datas:
- Dias 01 a 05 do mês: O "inferno dos XMLs". A equipe fiscal para tudo o que está fazendo para ligar, mandar WhatsApp e mandar e-mail cobrando os clientes para enviarem os arquivos fiscais do mês anterior.
- Dia 10: Vencimento do ICMS normal e ICMS-ST em Santa Catarina. Escritórios precisam ter apurado o imposto das empresas do regime normal (Lucro Presumido e Real).
- Dia 15 a 20: Vencimento do DAS (Documento de Arrecadação do Simples Nacional). Mais de 80% dos clientes de comércio de um escritório são optantes pelo Simples. Para calcular o faturamento e gerar a guia no PGDAS-D, o escritório precisa de 100% das notas emitidas!
- Dias 20 a 25: Entrega da DIME (Declaração de ICMS e do Movimento Econômico de SC) e SPED Fiscal (EFD ICMS/IPI).`,
        destaques: [
          'Dia 20 é a data mais temida: qualquer atraso no envio do Simples ou DIME gera multa automática.',
          'Se o cliente do comércio mandar o XML dia 18, o assistente fiscal precisa fazer hora extra e virar a noite.'
        ]
      },
      {
        titulo: '2. Multas e Riscos Tributários da SEF/SC',
        conteudo: `A Fazenda de Santa Catarina possui um dos cruzamentos fiscais mais modernos do Brasil (Malha Fiscal Estadual e cruzamento com operadoras de cartão / PIX):
- Omissão de NFC-e: Se um lojista passou cartão na maquininha ou recebeu PIX na conta jurídica, mas o escritório contábil não escriturou a NFC-e porque não recebeu o arquivo a tempo, a SEF/SC dispara uma notificação de divergência (cartão x nota).
- Multa por Atraso na Entrega de Obrigações: Entregar a DIME fora do prazo pode gerar multas de no mínimo R$ 500 a R$ 2.000 por declaração.
- Perda do Simples Nacional: O não pagamento reiterado do DAS ou falta de declaração de faturamento pode levar à exclusão do regime tributário do Simples Nacional no final do ano, causando prejuízos milionários para o cliente.`,
        alerta: 'Quando um cliente toma multa, ele sempre culpa o escritório contábil. Ter a garantia de que todas as notas da SEF/SC estão salvas protege a reputação do escritório!'
      },
      {
        titulo: '3. Onde o NotaSync Transforma a Vida do Setor Fiscal',
        conteudo: `Ao implantar o NotaSync, a rotina dos dias 01 a 05 muda radicalmente:
No dia 01 às 08:00 da manhã, o assistente fiscal não liga para NINGUÉM.
Ele simplesmente abre o painel do NotaSync, clica em "Baixar Pacote do Mês Anterior" e todos os XMLs de todas as 50 empresas de comércio já estão lá, com notas canceladas devidamente identificadas e separadas.
Ele importa tudo no ERP contábil e até o dia 03 a apuração preliminar do imposto já está pronta para o cliente programar o fluxo de caixa dele.`,
        destaques: [
          'Fim da perseguição e desgaste com clientes de varejo.',
          'Eliminação de horas extras exaustivas na primeira quinzena.',
          'Escritório visto como consultor ágil e pontual, nunca atrasado.'
        ]
      }
    ],
    conclusoesChave: [
      'O setor fiscal vive sob a espada de prazos rígidos (dias 10, 15, 20).',
      'A falta de XMLs no início do mês trava o cálculo do Simples Nacional e do ICMS.',
      'Divergência entre cartão/PIX e notas omitidas gera multas pesadas na SEF/SC.',
      'O NotaSync entrega os XMLs prontos no dia 01 às 08h, sem depender do comerciante.'
    ]
  },
  {
    id: 'manual-matriz-objecoes',
    numero: 'MANUAL 04',
    titulo: 'Matriz de Objeções Reais & Argumentação Imbatível',
    subtitulo: 'Como contornar as dúvidas mais frequentes dos contadores e sócios de escritórios',
    categoria: 'objecoes',
    tempoLeitura: '10 min',
    resumo: 'Respostas prontas, racionais e empáticas para as principais barreiras: concorrência (SIEG/Arquivei), segurança de senhas de A1, inércia do escritório e custo de implantação.',
    topicos: [
      {
        titulo: 'Objeção 1: "Já usamos o SIEG / Arquivei / Busca XML e nos atende bem"',
        conteudo: `Por que o contador fala isso: Ele já tem um sistema rodando e não quer mais um software para gerenciar se achar que é apenas um duplicador de função.
Como responder com maestria:
"Entendo perfeitamente, o SIEG e o Arquivei são ferramentas consolidadas no mercado para NF-e modelo 55 em nível nacional. Mas deixe eu te fazer uma pergunta rápida:
Quando se trata de comércio varejista aqui em Santa Catarina — mercados, padarias, restaurantes, lojas de roupas que emitem NFC-e modelo 65 —, como a sua equipe puxa esses cupons hoje?
Geralmente você precisa que o cliente instale um robô no computador do caixa, ou fica dependendo dele te mandar um arquivo ZIP no dia 30, certo?
O NotaSync resolve exatamente essa lacuna: nós puxamos o cupom modelo 65 direto da SEF/SC através do seu certificado A1 vinculado no SAT estadual, sem nenhum robô na máquina do lojista. E tem outro ponto crucial: você não paga taxa mensal por cada CNPJ ativo que cadastra. Quanto você gasta hoje só de taxas por volume de empresas?"`,
        destaques: [
          'Elogie a ferramenta existente (não ataque o fornecedor atual).',
          'Aponte a falha técnica específica: NFC-e 65 em SC e cobrança por CNPJ.',
          'Abra os olhos dele para o custo invisível por empresa.'
        ]
      },
      {
        titulo: 'Objeção 2: "É seguro deixar o certificado digital A1 do escritório no sistema?"',
        conteudo: `Por que o contador fala isso: O certificado A1 do escritório assina declarações fiscais e é o ativo mais valioso de segurança do contador. Ele tem pavor de vazamentos.
Como responder com maestria:
"Essa é a preocupação mais importante e é exatamente por isso que desenvolvemos uma arquitetura blindada em conformidade com a LGPD:
1º) Criptografia Assimétrica: O arquivo do certificado e a senha são criptografados em repouso com chaves exclusivas. A senha nunca fica salva em texto puro em nenhum banco de dados.
2º) Escopo Estritamente Estadual: O certificado é utilizado única e exclusivamente na requisição SOAP com o webservice de consulta da SEF/SC. Nosso sistema não tem acesso e nem comunica com Receita Federal, bancos, e-CAC ou órgãos de procuração.
3º) Trilha de Auditoria: Toda requisição feita gera um log auditável com carimbo de tempo, CNPJ consultado e resposta do fisco. Se quiser, podemos rodar um teste com um certificado específico para você ver o funcionamento."`,
        destaques: [
          'Transmita autoridade técnica com calma e clareza.',
          'Mostre que o escopo é limitado à consulta da SEF/SC.',
          'Ofereça transparência e logs de auditoria.'
        ]
      },
      {
        titulo: 'Objeção 3: "Meus clientes mandam os arquivos todo mês certinho, não vejo necessidade"',
        conteudo: `Por que o contador fala isso: Geralmente o sócio do escritório está na gestão estratégica e quem sofre com os arquivos atrasados é o analista fiscal na ponta.
Como responder com maestria:
"Que ótimo que vocês têm uma carteira disciplinada! Mas posso te fazer um convite rápido?
Chame o seu coordenador ou analista fiscal e pergunte quantas horas eles gastam entre o dia 01 e o dia 05 conferindo se todos os XMLs chegaram, se não faltou nenhum dia de cupom de sábado/domingo e se não há notas canceladas na SEF/SC que o cliente esqueceu de avisar.
Mesmo no melhor cliente, o processo manual gera estresse e risco de omissão fiscal. Com o NotaSync, no dia 01 às 08h da manhã o pacote completo já está pronto na pasta, sem a sua equipe gastar 1 minuto de telefone. A equipe fiscal fica livre para fazer consultoria tributária em vez de ser 'catadora de notas'."`,
        destaques: [
          'Conecte o sócio com a realidade da bancada fiscal.',
          'Destaque o valor humano: tirar a equipe de tarefas braçais e maçantes.',
          'Frise a segurança contra notas canceladas que o cliente não avisa.'
        ]
      },
      {
        titulo: 'Objeção 4: "Quanto custa? Não estamos no momento de aumentar custos"',
        conteudo: `Por que o contador fala isso: Todo empresário tenta segurar despesas se enxergar a ferramenta como custo em vez de investimento com retorno líquido.
Como responder com maestria:
"Não veja o NotaSync como um custo a mais, mas sim como um redutor direto de despesas:
Se você somar o custo por CNPJ cobrado por outras plataformas, mais 30 horas mensais que a sua equipe fiscal perde cobrando e conferindo XMLs, você gasta hoje no mínimo R$ 1.500 a R$ 2.500 por mês só nesse atrito.
O NotaSync entra com planos por porte do escritório, com implantação acompanhada diretamente por mim. Ele se paga logo no primeiro fechamento fiscal. Vamos fazer uma demonstração de 15 minutos pelo Google Meet para você ver a economia real na sua carteira?"`,
        destaques: [
          'Calcule o custo da ineficiência atual antes de falar de preço.',
          'Proponha uma demonstração rápida de 15 minutos sem compromisso.'
        ]
      }
    ],
    conclusoesChave: [
      'Nunca debata agressivamente: reconheça a preocupação e mostre o diferencial em SC.',
      'O ponto fraco dos concorrentes em SC é a NFC-e 65 e a cobrança abusiva por CNPJ.',
      'Segurança do A1 é inegociável: destaque criptografia, escopo SEF/SC e LGPD.',
      'O sócio foca em ROI e produtividade da equipe fiscal.'
    ]
  },
  {
    id: 'manual-roteiro-vendas-15min',
    numero: 'MANUAL 05',
    titulo: 'Roteiro de Demonstração & Fechamento (15 Minutos)',
    subtitulo: 'Script cronometrado passo a passo para reuniões de prospecção e demonstração técnica',
    categoria: 'vendas',
    tempoLeitura: '8 min',
    resumo: 'O roteiro ideal para conduzir uma reunião remota (Google Meet) ou presencial com o titular ou sócio do escritório contábil, mantendo o controle da conversa do início ao fechamento.',
    topicos: [
      {
        titulo: '00:00 às 02:30 - Abertura, Rapport & Contexto Local',
        conteudo: `Objetivo: Criar conexão imediata, quebrar o gelo e posicionar a MakerPixel como uma empresa catarinense especializada em contabilidade.
O que falar:
"Olá [Nome do Contador], tudo bem? Obrigado pelo seu tempo! Sou o Maurício da MakerPixel Techsystem, aqui de Tubarão / Santa Catarina.
Como somos daqui do estado e temos contato direto com diversos escritórios contábeis que usam SCI Único e outros sistemas, desenvolvemos nossas soluções focando 100% nas particularidades do fisco catarinense (SEF/SC) e na rotina puxada do setor fiscal.
Prometo ser muito objetivo com o seu tempo: reservei 15 minutos para te mostrar exatamente onde os escritórios estão economizando de 20 a 40 horas no fechamento fiscal e na conciliação bancária todo mês. Tudo bem?"`,
        destaques: [
          'Gatilho de Autoridade Local: "Desenvolvedores de Tubarão / SC focados no fisco catarinense".',
          'Promessa de Brevidade: "15 minutos cronometrados e objetivos".'
        ]
      },
      {
        titulo: '02:30 às 05:30 - Pergunta de Diagnóstico (Fazer o Contador Falar da Dor)',
        conteudo: `Objetivo: Fazer o próprio contador admitir o estresse do início do mês antes de você mostrar a solução.
Perguntas-Gatilho para usar:
1. "Me conta uma coisa: como funciona hoje o recebimento de NFC-e (modelo 65) dos seus clientes de comércio varejista (mercados, lojas, restaurantes)? Sua equipe ainda precisa cobrar o arquivo no início do mês?"
2. "Vocês já tiveram algum caso de cliente que esqueceu de mandar os cupons do fim de semana, ou mandou o arquivo corrompido em cima do prazo do Simples Nacional?"
3. "E na conciliação bancária, vocês perdem muito tempo digitando lançamentos repetitivos de extrato bancário no SCI Único?"
Escute com atenção: anote as dores que ele mencionar (ex: "tem 3 clientes que sempre atrasam", "meu assistente reclama direto"). Use essas palavras exatas na demonstração!`,
        alerta: 'Regra de Ouro: Quem fala mais na fase de diagnóstico é o contador. Você apenas guia as perguntas.'
      },
      {
        titulo: '05:30 às 09:00 - Demonstração Prática do NotaSync (O Impacto Visual)',
        conteudo: `Objetivo: Mostrar a tela do painel e a facilidade do processo.
O que mostrar e falar:
"Olha como é simples: este é o painel do NotaSync.
Aqui nós conectamos o seu certificado A1 que já está cadastrado no SAT da Fazenda Estadual. Você cadastra a relação de CNPJs uma única vez.
Todas as noites, pontualmente às 03:00 da madrugada, o robô faz uma varredura completa na SEF/SC. Se um lojista emitiu 200 cupons ontem e cancelou 3, o robô baixa tudo e já classifica os cancelamentos.
No dia 01 do mês, seu analista fiscal entra aqui e clica em 'Baixar ZIP do Mês'. O pacote já vem organizado por pasta de empresa e pronto para importar no SCI Único.
Zero chamadas no WhatsApp do comerciante, zero dependência de funcionário de loja mandar arquivo."`,
        destaques: [
          'Mostre o mockup ou o painel rodando.',
          'Frise a separação automática de cupons cancelados.',
          'Destaque que o cliente final não precisa fazer nada.'
        ]
      },
      {
        titulo: '09:00 às 12:00 - A Central Contábil & Importação no SCI Único',
        conteudo: `Objetivo: Mostrar a suíte completa de automação (conciliação bancária + partidas dobradas).
O que falar:
"E para fechar o ciclo, temos o módulo da Central Contábil:
Quando o cliente manda o extrato OFX do banco ou PDF, nós carregamos aqui na plataforma. O motor de regras identifica as tarifas bancárias, os pagamentos de fornecedores e gera os lançamentos com débito, crédito e histórico padrão do seu plano de contas.
Em vez de passar 3 dias digitando lançamentos no módulo contábil do SCI Único, você clica em 'Exportar Lote', importa direto no sistema e fecha o balancete com precisão milimétrica."`,
        destaques: [
          'Mostre o De/Para memorizado.',
          'Frise o alinhamento com os leiautes oficiais do SCI Único.'
        ]
      },
      {
        titulo: '12:00 às 15:00 - Proposta de Piloto Sem Risco & Próximo Passo',
        conteudo: `Objetivo: Fechar a reunião com uma ação concreta (agendamento do teste piloto).
O que falar:
"[Nome do Contador], para você comprovar tudo isso na prática com a sua própria equipe sem nenhum risco:
O que você acha de selecionarmos 3 a 5 empresas da sua carteira que mais dão dor de cabeça no envio de NFC-e para rodarmos um piloto no fechamento deste mês?
Eu mesmo faço a configuração inicial com você em 10 minutos. Se a sua equipe economizar tempo e aprovar a facilidade, nós formalizamos o plano do escritório. Se achar que não fez diferença, você não tem nenhum custo nem fidelidade.
Qual é o melhor dia para a gente cadastrar essas 3 empresas: amanhã à tarde ou depois de amanhã?"`,
        destaques: [
          'Fechamento por Alternativa: "Amanhã à tarde ou depois de amanhã?"',
          'Eliminação de Risco: "Piloto com as empresas mais difíceis para provar o valor".',
          'Acompanhamento VIP direto com o desenvolvedor Maurício.'
        ]
      }
    ],
    conclusoesChave: [
      'Mantenha o foco em 15 minutos: contadores são extremamente ocupados.',
      'Faça perguntas de diagnóstico primeiro para despertar a dor do dia 01 a 05.',
      'Mostre a facilidade do download noturno e da conciliação no SCI Único.',
      'Termine sempre com um próximo passo claro: agendamento do piloto com 3 a 5 empresas.'
    ]
  }
];
