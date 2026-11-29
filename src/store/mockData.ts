import {
  Socio,
  ParametrosEmpresa,
  Cliente,
  Contrato,
  Fatura,
  Despesa,
  FechamentoMes,
  AdiantamentoSocio,
  Projeto,
  TurmaTreinamento,
  ChamadoSuporte,
  AuditoriaItem,
  LeadProspeccao,
  ModuloContratado,
  PlanoContabilInfo,
} from '../types';
import { CLIENTES_TUBARAO, LEADS_TUBARAO } from './contatosTubarao';

// Recursos Nativos Inclusos em 100% dos Planos da Plataforma
export const RECURSOS_PADRAO_CENTRAL_CONTABIL: string[] = [
  'Busca Contínua na SEF/SC (NFC-e 65, NF-e 55, CT-e 57 sem intermediadores)',
  'Cofre A1 com Criptografia de Ponta a Ponta AES-256-GCM',
  'Auditoria Contínua IBS/CBS (LC 214/2025 & Motor RTC)',
  'Em Dia: Gestão Diária de Obrigações & Checklist Mensal',
  'DANFSe Nacional WASM (100% no Navegador com Zero Telemetria)',
  'Conversor Universal XML → Excel Multi-Aba (Notas e Itens)',
  'Exportação Padronizada para SCI Único e outros ERPs',
  'Garantias LGPD: Portabilidade em ZIP e Expurgo Definitivo',
];

// Planos Oficiais da Plataforma Central Contábil by MakerPixel Tech
export const PLANOS_CENTRAL_CONTABIL: PlanoContabilInfo[] = [
  {
    id: 'ESSENCIAL',
    nome: 'Plano Essencial',
    tagline: 'Para contadores autônomos e pequenos escritórios',
    limiteUsuarios: 2,
    limiteUsuariosTexto: 'Até 2 usuários simultâneos',
    limiteEmpresas: 30,
    limiteEmpresasTexto: 'Até 30 empresas atendidas',
    armazenamentoTexto: '13 meses de histórico',
    precoMensalSugerido: 349,
    destaque: false,
    descricao: 'Ideal para o contador titular e 1 assistente fiscal. Inclui 100% dos módulos do sistema, sem travas funcionais.',
    recursosInclusos: RECURSOS_PADRAO_CENTRAL_CONTABIL,
  },
  {
    id: 'ESCRITORIO',
    nome: 'Plano Escritório',
    tagline: 'Para escritórios em expansão estruturarem a equipe',
    limiteUsuarios: 5,
    limiteUsuariosTexto: 'Até 5 usuários no painel',
    limiteEmpresas: 80,
    limiteEmpresasTexto: 'Até 80 empresas atendidas',
    armazenamentoTexto: '13 meses de histórico',
    precoMensalSugerido: 649,
    destaque: true,
    descricao: 'A melhor escolha para escritórios estruturados com setores Fiscal, Contábil e Pessoal. Suporte prioritário com o desenvolvedor.',
    recursosInclusos: RECURSOS_PADRAO_CENTRAL_CONTABIL,
  },
  {
    id: 'ESCRITORIO_PLUS',
    nome: 'Plano Escritório+',
    tagline: 'Para bancas contábeis com alto volume diário de NFC-e',
    limiteUsuarios: 'ILIMITADO',
    limiteUsuariosTexto: 'Usuários ilimitados',
    limiteEmpresas: 'ILIMITADO',
    limiteEmpresasTexto: 'Mais de 80 empresas atendidas',
    armazenamentoTexto: 'Estendido (24+ meses)',
    precoMensalSugerido: 1149,
    destaque: false,
    descricao: 'Sem limite de colaboradores nem de empresas. Canal VIP direto com o desenvolvedor Maurício e SLA garantido.',
    recursosInclusos: RECURSOS_PADRAO_CENTRAL_CONTABIL,
  },
];

// Serviços Adicionais Opcionais para Contrato
export const SERVICOS_ADICIONAIS_CONTRATO: ModuloContratado[] = [
  { id: 'srv-implantacao', nome: 'Implantação & Onboarding Guiado (Configuração A1/SAT)', preco: 450 },
  { id: 'srv-treinamento', nome: 'Treinamento Técnico com Certificado Oficial (Equipe Fiscal)', preco: 350 },
  { id: 'srv-usuario-extra', nome: 'Acesso / Usuário Adicional Avulso (Mensal)', preco: 60 },
];

// Compatibilidade retroativa
export const MODULOS_DISPONIVEIS: ModuloContratado[] = [
  { id: 'plano-essencial', nome: 'Assinatura Central Contábil - Plano Essencial (Até 2 usuários)', preco: 349 },
  { id: 'plano-escritorio', nome: 'Assinatura Central Contábil - Plano Escritório (Até 5 usuários)', preco: 649 },
  { id: 'plano-escritorio-plus', nome: 'Assinatura Central Contábil - Plano Escritório+ (Ilimitado)', preco: 1149 },
  ...SERVICOS_ADICIONAIS_CONTRATO,
];

// Estrutura Societária Oficial - Titular Único (100% Maurício G. Oliveira)
export const SOCIOS_INICIAIS: Socio[] = [
  {
    id: 'socio-1',
    nome: 'Maurício G. Oliveira',
    email: 'mauricio@makerpixel.com.br',
    participacao: 100, // Titular Único - 100% das Quotas
    vigenciaInicio: '2024-01',
    chavePix: 'mauricio@makerpixel.com.br',
    proLaboreMensal: 8000,
  },
];

// Parâmetros Fiscais e Operacionais da Empresa
export const PARAMETROS_INICIAIS: ParametrosEmpresa = {
  reservaPercentual: 20,
  reservaVigencia: '2024-01',
  multaAtrasoPercentual: 2,
  jurosMesPercentual: 1,
  indiceReajustePadrao: 'IPCA',
  aliquotaSimples: {
    '2026-10': 6.2,
    '2026-11': 6.5,
  },
  limiteLeadSemana: 10,
  cidadeSede: 'Tubarão',
  ufSede: 'SC',
};

// Base Real: 47 Escritórios Contábeis de Tubarão/SC (Zero dados de teste)
export const CLIENTES_INICIAIS: Cliente[] = [
  ...CLIENTES_TUBARAO,
];

// Fila Real de Prospecção (47 leads, zero contatos enviados até o momento)
export const LEADS_INICIAIS: LeadProspeccao[] = [
  ...LEADS_TUBARAO,
];

// Contratos: Inicia vazio para a operação real
export const CONTRATOS_INICIAIS: Contrato[] = [];

// Faturas: Inicia vazio para a operação real
export const FATURAS_INICIAIS: Fatura[] = [];

// Despesas: Inicia vazio para a operação real
export const DESPESAS_INICIAIS: Despesa[] = [];

// Fechamentos Mensais: Inicia vazio para a operação real
export const FECHAMENTOS_INICIAIS: FechamentoMes[] = [];

// Adiantamentos: Inicia vazio
export const ADIANTAMENTOS_INICIAIS: AdiantamentoSocio[] = [];

// Projetos de Implantação: Inicia vazio
export const PROJETOS_INICIAIS: Projeto[] = [];

// Turmas de Treinamento: Inicia vazio
export const TREINAMENTOS_INICIAIS: TurmaTreinamento[] = [];

// Chamados de Suporte: Inicia vazio
export const CHAMADOS_INICIAIS: ChamadoSuporte[] = [];

// Registro de Auditoria Inicial do Sistema
export const AUDITORIA_INICIAL: AuditoriaItem[] = [
  {
    id: 'aud-1',
    quando: '2026-11-20T20:00:00Z',
    quem: 'Maurício G. Oliveira',
    entidade: 'Sistema',
    entidadeId: 'makerpixel-init',
    acao: 'CRIAR',
    resumo: 'Inicialização oficial do sistema MakerPixel Gestão Interna (Titular Único 100% Maurício G. Oliveira). Base real de 47 escritórios contábeis de Tubarão/SC carregada.',
  },
];
