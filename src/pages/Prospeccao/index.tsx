import React, { useState, useEffect } from 'react';
import {
  Target,
  Send,
  MessageSquare,
  Copy,
  Clock,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  ChevronRight,
  Flame,
  Award,
  Ban,
  Check,
  Download,
  RotateCcw,
  Power,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { ExportadorContatosModal } from '../../components/common/ExportadorContatosModal';
import { useAppData } from '../../store/storage';
import { useAuth } from '../../store/authContext';
import { LeadProspeccao, EtapaLead, Cliente } from '../../types';
import { formatarTelefone, formatarData } from '../../lib/utils';
import { CONTATOS_TUBARAO_RAW } from '../../store/contatosTubarao';

export const ProspeccaoPage: React.FC = () => {
  const { usuario } = useAuth();
  const {
    leads,
    clientes,
    parametros,
    moverEtapaLead,
    registrarEnvioProspeccao,
    importarContatosEmMassa,
  } = useAppData();

  const [leadModal, setLeadModal] = useState<LeadProspeccao | null>(null);
  const [modalPerdaAberto, setModalPerdaAberto] = useState(false);
  const [motivoPerda, setMotivoPerda] = useState('');
  const [tipoPerda, setTipoPerda] = useState<'PERDIDO' | 'SAIU_DA_LISTA'>('PERDIDO');
  const [modalExportadorAberto, setModalExportadorAberto] = useState(false);

  // Copiloto Semanal (Modo Seguro no WhatsApp Business - Máx 10/semana)
  const [copilotoAtivo, setCopilotoAtivo] = useState<boolean>(() => {
    const salvo = localStorage.getItem('mp_copiloto_ativo');
    return salvo === null ? true : salvo === 'true';
  });

  const toggleCopiloto = () => {
    setCopilotoAtivo(prev => {
      const novo = !prev;
      localStorage.setItem('mp_copiloto_ativo', String(novo));
      return novo;
    });
  };

  // Modelos de Mensagem com Variáveis (Baseados na Central Contábil v4.1.4)
  const [modeloSelecionado, setModeloSelecionado] = useState<'apresentacao' | 'lembrete' | 'demonstracao'>('apresentacao');
  const [mensagemEditada, setMensagemEditada] = useState('');
  const [copiadoToast, setCopiadoToast] = useState(false);

  const variacoesApresentacao = [
    'Olá, tudo bem? Aqui é o {autor}, desenvolvedor da MakerPixel aqui de Tubarão/SC.\n\nDesenvolvi a *Central Contábil* para escritórios de SC que perdem tempo cobrando XML de NFC-e dos clientes todo fim de mês: o *NotaSync* busca as notas e cancelamentos direto na SEF/SC de madrugada pelo certificado A1 do escritório no SAT, e ainda entrega *Auditor IBS/CBS* (com a Calculadora RTC da Receita), *DANFSe no navegador*, *Conversor XML → Excel* e o módulo *Em Dia*.\n\nPosso te enviar uma prévia rápida ou agendar 10 min para você ver funcionando na prática para a {empresa}?',
    'Olá, tudo bem? Sou o {autor}, da MakerPixel (Tubarão/SC).\n\nEstou entrando em contato com escritórios de {cidade} que querem eliminar a cobrança manual de NFC-e (mod. 65) no fechamento. Na *Central Contábil*, o *NotaSync* baixa as notas e cancelamentos direto da SEF/SC usando o certificado A1 do próprio escritório no SAT — sem instalar nada no cliente — e já prepara o ZIP organizado por competência, além de incluir *Auditor IBS/CBS (LC 214/2025)* e *Em Dia*.\n\nTeria 10 minutinhos nesta semana para eu te mostrar na tela?',
    'Olá! Tudo bem com a equipe da {empresa}?\n\nMe chamo {autor}, sou desenvolvedor aqui em SC e criei a *Central Contábil* focada na rotina fiscal catarinense: captura automática de NFC-e/NF-e/CT-e na SEF/SC (*NotaSync*), auditoria contínua de *IBS/CBS* integrada à calculadora da Receita Federal, gerador de *DANFSe* e *XML → Excel*.\n\nEstamos abrindo vagas para teste assistido com 2 ou 3 empresas da sua carteira sem compromisso. Faz sentido conversarmos 10 minutos?',
  ];

  const modelosMensagem = {
    apresentacao: {
      titulo: '1ª Abordagem - Central Contábil v4.1.4',
      corpo: variacoesApresentacao[0],
    },
    lembrete: {
      titulo: 'Lembrete Amigável (após 3 dias sem resposta)',
      corpo: 'Olá, tudo bem? Passando só para confirmar se você conseguiu ver minha mensagem sobre o *NotaSync* (captura de NFC-e direto da SEF/SC pelo certificado do contador no SAT) e o *Auditor IBS/CBS* para a {empresa} em {cidade}.\n\nSe quiser, te mando um resumo em 2 minutos sem compromisso.',
    },
    demonstracao: {
      titulo: 'Convite para Demonstração Prática (15 min)',
      corpo: 'Que ótimo conversar com você! Podemos fazer uma demonstração rápida de 15 minutos pelo Google Meet para eu mostrar o *NotaSync*, o *Auditor IBS/CBS* e o *Em Dia* rodando na prática para a equipe da {empresa}?\n\nQual horário fica melhor para você amanhã ou depois?',
    },
  };

  const respostasRapidas: { id: string; label: string; texto: string }[] = [
    {
      id: 'sieg',
      label: 'Já uso SIEG / Arquivei',
      texto: 'Entendo perfeitamente! O SIEG e o Arquivei são ótimos para NF-e nacional (mod. 55). O diferencial da Central Contábil aqui em SC é a *NFC-e (mod. 65)* de comércio/varejo: o NotaSync busca direto na SEF/SC usando o certificado A1 do próprio escritório vinculado no SAT (Boletim Técnico 2026/003), sem instalar aplicativo no caixa do cliente e sem cobrar taxa por CNPJ adicional. Posso te mostrar em 10 min?',
    },
    {
      id: 'como-funciona',
      label: 'Como funciona / Instala no cliente?',
      texto: 'Não precisa instalar absolutamente nada no computador do cliente! Você sobe o certificado A1 do próprio escritório no cofre criptografado (AES-256-GCM), cadastra os CNPJs vinculados no SAT e o robô busca as NFC-e, NF-e, CT-e e cancelamentos direto na SEF/SC. Depois é só baixar o ZIP organizado por empresa e competência e importar no seu sistema contábil.',
    },
    {
      id: 'seguranca',
      label: 'Segurança do Certificado A1',
      texto: 'Segurança foi nossa prioridade nº 1: o arquivo A1 e a senha ficam em cofre criptografado com AES-256-GCM (Envelope Encryption), com escopo exclusivo para consulta na SEF/SC e conformidade total com a LGPD (inclusive com portabilidade em ZIP e exclusão definitiva se um dia cancelar). Podemos começar testando com apenas 2 empresas para sua equipe validar.',
    },
    {
      id: 'valores',
      label: 'Qual o valor / Planos?',
      texto: 'Trabalhamos com 3 planos sem trava de módulos (todos incluem NotaSync, Auditor IBS/CBS, DANFSe, XML→Excel e Em Dia): *Essencial* (até 2 usuários / 30 empresas — R$ 349/mês), *Escritório* (até 5 usuários / 80 empresas — R$ 649/mês) e *Escritório+* (ilimitado — R$ 1.149/mês). Antes de qualquer contratação, fazemos um teste assistido com 2–3 empresas para você validar na prática. Vamos agendar?',
    },
  ];

  const FRASE_SAIDA = 'Se não fizer sentido agora, é só me avisar que não volto a escrever.';

  // Controle rígido do teto semanal (máx 10 envios/semana para proteger o chip oficial)
  const limiteSemanalCopiloto = Math.min(parametros.limiteLeadSemana || 10, 10);
  const hoje = new Date();
  const inicioSemana = new Date(hoje);
  const diaSemana = hoje.getDay(); // 0 = dom, 1 = seg...
  const diffSegunda = diaSemana === 0 ? -6 : 1 - diaSemana;
  inicioSemana.setDate(hoje.getDate() + diffSegunda);
  inicioSemana.setHours(0, 0, 0, 0);

  const enviosSemanaAtual = leads.filter(l => {
    if (!l.dataPrimeiroContato) return false;
    return new Date(l.dataPrimeiroContato) >= inicioSemana;
  }).length;
  const limiteSemanalAtingido = enviosSemanaAtual >= limiteSemanalCopiloto;

  // Regra de priorização da Fila da Semana (máx 10 leads configurável)
  // 1º mesma região (cidade Tubarão/SC), 2º nunca contatados, 3º mais antigos
  const limiteFila = limiteSemanalCopiloto;

  const leadsFilaSemana = leads
    .filter(l => {
      // Regra de exclusão: SAIU_DA_LISTA nunca aparece na fila
      if (l.etapa === 'SAIU_DA_LISTA' || l.etapa === 'GANHO' || l.etapa === 'PERDIDO') return false;

      // Regra de quarentena: se tiver quarentena ativa, não aparece na fila até vencer os 90 dias
      if (l.quarentenaAte) {
        const dataFimQuarentena = new Date(l.quarentenaAte);
        if (dataFimQuarentena > hoje) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const cliA = clientes.find(c => c.id === a.clienteId);
      const cliB = clientes.find(c => c.id === b.clienteId);

      // Prioridade 1: Mesma região
      const aMesmaRegiao = cliA?.cidade?.toLowerCase() === parametros.cidadeSede?.toLowerCase();
      const bMesmaRegiao = cliB?.cidade?.toLowerCase() === parametros.cidadeSede?.toLowerCase();
      if (aMesmaRegiao && !bMesmaRegiao) return -1;
      if (!aMesmaRegiao && bMesmaRegiao) return 1;

      // Prioridade 2: Nunca contatados primeiro
      const aNunca = !a.dataPrimeiroContato;
      const bNunca = !b.dataPrimeiroContato;
      if (aNunca && !bNunca) return -1;
      if (!aNunca && bNunca) return 1;

      return (a.prioridadeFila || 99) - (b.prioridadeFila || 99);
    })
    .slice(0, limiteFila);

  // Placar Semanal
  const totalContatados = leads.filter(l => l.dataPrimeiroContato).length;
  const totalRespostas = leads.filter(l => l.dataResposta || l.etapa === 'RESPONDEU' || l.etapa === 'DEMONSTRACAO' || l.etapa === 'PROPOSTA' || l.etapa === 'GANHO').length;
  const totalDemonstracoes = leads.filter(l => l.etapa === 'DEMONSTRACAO' || l.etapa === 'PROPOSTA' || l.etapa === 'GANHO').length;
  const taxaResposta = totalContatados > 0 ? Math.round((totalRespostas / totalContatados) * 100) : 0;

  // Montagem da mensagem interpolada com variação automática para não repetir texto idêntico
  const montarMensagemPronta = (lead: LeadProspeccao | null) => {
    if (!lead) return '';
    const cli = clientes.find(c => c.id === lead.clienteId);
    const corpoBase =
      modeloSelecionado === 'apresentacao'
        ? variacoesApresentacao[(lead.prioridadeFila || 0) % variacoesApresentacao.length]
        : modelosMensagem[modeloSelecionado].corpo;

    const texto = corpoBase
      .replace(/{nome}/g, cli?.contato?.split(' ')[0] || 'Parceiro(a)')
      .replace(/{empresa}/g, cli?.nomeFantasia || cli?.razaoSocial || 'Escritório')
      .replace(/{cidade}/g, cli?.cidade || 'sua região')
      .replace(/{autor}/g, usuario.nome.split(' ')[0]);

    return `${texto}\n\n${FRASE_SAIDA}`;
  };

  useEffect(() => {
    if (leadModal) {
      setMensagemEditada(montarMensagemPronta(leadModal));
    }
  }, [leadModal?.id, modeloSelecionado]);

  const handleCopiarEmail = (texto: string) => {
    navigator.clipboard.writeText(texto);
    setCopiadoToast(true);
    setTimeout(() => setCopiadoToast(false), 2500);
    if (leadModal) {
      registrarEnvioProspeccao(leadModal.id, 'EMAIL', modelosMensagem[modeloSelecionado].titulo, usuario.nome);
    }
  };

  const handleConfirmarPerda = () => {
    if (!leadModal) return;
    if (!motivoPerda.trim()) {
      alert('O motivo é obrigatório.');
      return;
    }
    moverEtapaLead(leadModal.id, tipoPerda, motivoPerda);
    setModalPerdaAberto(false);
    setLeadModal(null);
    setMotivoPerda('');
  };

  const etapasKanban: { etapa: EtapaLead; titulo: string; cor: string }[] = [
    { etapa: 'NOVO', titulo: 'Novos Leads', cor: 'border-slate-300' },
    { etapa: 'CONTATADO', titulo: '1º Contato Enviado', cor: 'border-blue-400' },
    { etapa: 'LEMBRETE_ENVIADO', titulo: 'Lembrete Enviado', cor: 'border-amber-400' },
    { etapa: 'RESPONDEU', titulo: 'Respondeu', cor: 'border-emerald-400' },
    { etapa: 'DEMONSTRACAO', titulo: 'Demonstração Agendada', cor: 'border-indigo-400' },
    { etapa: 'PROPOSTA', titulo: 'Proposta Comercial', cor: 'border-purple-400' },
    { etapa: 'GANHO', titulo: 'Ganho (Fechou!)', cor: 'border-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Header e Placar Semanal */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-maker-primary" /> Prospecção & Funil de Vendas
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Fila semanal priorizada de até 10 leads, cadência inteligente, quarentena de 90 dias e disparo assistido via WhatsApp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          {/* Botão de Exportador em Massa */}
          <button
            onClick={() => setModalExportadorAberto(true)}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-maker-primary hover:bg-maker-primaryHover text-white text-xs font-bold shadow-md shadow-maker-primary/20 flex items-center gap-2 transition-colors"
            title="Abrir Central de Exportação e Importação em Massa (CSV, WhatsApp, vCard, JSON)"
          >
            <Download className="w-4 h-4" /> Exportador em Massa ({CONTATOS_TUBARAO_RAW.length} Escritórios)
          </button>

          {/* Placar Semanal */}
          <div className="flex items-center gap-3 bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[12px] p-3 shadow-sm">
          <div className="px-3 border-r border-slate-200 dark:border-slate-700 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Contatados</span>
            <span className="text-base font-extrabold text-slate-900 dark:text-white">
              {totalContatados}
            </span>
          </div>
          <div className="px-3 border-r border-slate-200 dark:border-slate-700 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Respostas</span>
            <span className="text-base font-extrabold text-maker-primary">
              {totalRespostas}
            </span>
          </div>
          <div className="px-3 border-r border-slate-200 dark:border-slate-700 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Demonstrações</span>
            <span className="text-base font-extrabold text-amber-500">
              {totalDemonstracoes}
            </span>
          </div>
            <div className="px-3 text-center">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Taxa Resposta</span>
              <span className="text-base font-extrabold text-maker-success">
                {taxaResposta}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* PAINEL COPILOTO SEMANAL (WHATSAPP BUSINESS SEGURO - MÁX 10/SEMANA) */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-[14px] p-4 sm:p-5 border border-slate-700/70 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                <ShieldCheck className="w-3.5 h-3.5" /> Modo Copiloto • Chip Único Seguro
              </span>
              <span className="text-[11px] text-slate-300">
                R$ 0 de custo • Variação automática de texto • Central Contábil v4.1.4
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-2xl">
              {limiteSemanalAtingido
                ? 'Limite semanal de 10 envios atingido. O Copiloto pausou novos disparos até segunda-feira para proteger seu WhatsApp Business.'
                : copilotoAtivo
                  ? 'Copiloto ativo! Clique em "Disparar Próximo" para abrir seu WhatsApp Business com a mensagem personalizada pronta.'
                  : 'Copiloto pausado. Ative quando quiser iniciar ou retomar os envios da semana.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Progresso Semanal */}
            <div className="bg-slate-950/60 border border-slate-700 rounded-xl px-3.5 py-2 min-w-[165px]">
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-400 font-semibold">Envios da semana</span>
                <span className={`font-extrabold ${limiteSemanalAtingido ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {enviosSemanaAtual} / {limiteSemanalCopiloto}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${limiteSemanalAtingido ? 'bg-amber-400' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.min(100, (enviosSemanaAtual / limiteSemanalCopiloto) * 100)}%` }}
                />
              </div>
            </div>

            {/* Botão Ativar / Pausar */}
            <button
              type="button"
              onClick={toggleCopiloto}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-colors ${
                copilotoAtivo
                  ? 'bg-emerald-600/20 border-emerald-500/50 text-emerald-300 hover:bg-emerald-600/30'
                  : 'bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Power className="w-4 h-4" />
              {copilotoAtivo ? 'Copiloto Ativo' : 'Ativar Copiloto'}
            </button>

            {/* Botão Próximo da Fila */}
            <button
              type="button"
              disabled={!copilotoAtivo || limiteSemanalAtingido || leadsFilaSemana.length === 0}
              onClick={() => {
                const proximo = leadsFilaSemana.find(l => !l.dataPrimeiroContato) || leadsFilaSemana[0];
                if (proximo) setLeadModal(proximo);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold bg-maker-primary hover:bg-maker-primaryHover disabled:opacity-40 disabled:cursor-not-allowed text-white shadow-md shadow-maker-primary/30 flex items-center gap-2 transition-colors"
            >
              <Play className="w-4 h-4" />
              {limiteSemanalAtingido ? 'Teto Semanal Atingido' : 'Disparar Próximo'}
            </button>
          </div>
        </div>
      </div>

      {/* FILA DA SEMANA (MÁXIMO 10 LEADS PRIORITÁRIOS) */}
      <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[12px] p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Fila Prioritária da Semana ({leadsFilaSemana.length} de {limiteFila} leads)
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Critério: Tubarão/SC primeiro ➔ Sem contato prévio ➔ Mais antigos
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {leadsFilaSemana.map((lead, idx) => {
            const cli = clientes.find(c => c.id === lead.clienteId);
            const isTubarão = cli?.cidade?.toLowerCase() === 'tubarão';

            return (
              <div
                key={lead.id}
                onClick={() => setLeadModal(lead)}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 hover:border-maker-primary/40 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1.5">
                    <span className="font-mono font-bold text-slate-400">#{idx + 1}</span>
                    {isTubarão && (
                      <Badge variant="primary" size="sm">
                        📍 Mesma Região
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                    {cli?.nomeFantasia || cli?.razaoSocial}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Contato: {cli?.contato || 'Responsável'} • {cli?.cidade}/{cli?.uf}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <Badge variant={lead.etapa === 'NOVO' ? 'neutral' : 'warning'} size="sm">
                    {lead.etapa}
                  </Badge>
                  <span className="text-[11px] font-bold text-maker-primary hover:underline flex items-center gap-0.5">
                    Disparar Mensagem <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PIPELINE / KANBAN COMPLETO */}
      <div className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Pipeline de Oportunidades
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-3 overflow-x-auto pb-4">
          {etapasKanban.map(col => {
            const leadsNestaEtapa = leads.filter(l => l.etapa === col.etapa);
            return (
              <div
                key={col.etapa}
                className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[12px] p-3 min-w-[210px] flex flex-col shadow-sm"
              >
                <div className={`pb-2.5 mb-2.5 border-b-2 ${col.cor} flex justify-between items-center`}>
                  <span className="text-xs font-bold text-slate-800 dark:text-white">
                    {col.titulo}
                  </span>
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {leadsNestaEtapa.length}
                  </span>
                </div>

                <div className="space-y-2 flex-1">
                  {leadsNestaEtapa.map(lead => {
                    const cli = clientes.find(c => c.id === lead.clienteId);
                    return (
                      <div
                        key={lead.id}
                        onClick={() => setLeadModal(lead)}
                        className="p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer text-xs transition-colors"
                      >
                        <p className="font-bold text-slate-800 dark:text-white truncate">
                          {cli?.nomeFantasia}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">{cli?.cidade} / {cli?.uf}</p>
                        {lead.dataPrimeiroContato && (
                          <span className="text-[10px] text-slate-400 block mt-1">
                            1º contato: {formatarData(lead.dataPrimeiroContato)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MODAL DE DISPARO ASSISTIDO & DETALHES DO LEAD */}
      {leadModal && (
        <Modal
          isOpen={Boolean(leadModal)}
          onClose={() => setLeadModal(null)}
          title="Cadência de Prospecção Assistida"
          subtitle={clientes.find(c => c.id === leadModal.clienteId)?.razaoSocial}
          maxWidth="xl"
        >
          {(() => {
            const cli = clientes.find(c => c.id === leadModal.clienteId);
            const mensagemAtual = mensagemEditada;
            const waLink = `https://wa.me/55${(cli?.telefone || '').replace(/\D/g, '')}?text=${encodeURIComponent(mensagemAtual)}`;

            return (
              <div className="space-y-5">
                {/* Seleção do Modelo de Mensagem */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Escolha o Modelo de Abordagem:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setModeloSelecionado('apresentacao')}
                      className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                        modeloSelecionado === 'apresentacao'
                          ? 'border-maker-primary bg-blue-50 dark:bg-blue-950/40 text-maker-primary font-bold shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className="block font-semibold">1. Central Contábil</span>
                      <span className="text-[10px] opacity-75">1º contato (variação automática)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setModeloSelecionado('lembrete')}
                      className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                        modeloSelecionado === 'lembrete'
                          ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className="block font-semibold">2. Lembrete (3 dias)</span>
                      <span className="text-[10px] opacity-75">Cadência amigável</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setModeloSelecionado('demonstracao')}
                      className={`p-2.5 rounded-xl text-left border text-xs transition-all ${
                        modeloSelecionado === 'demonstracao'
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className="block font-semibold">3. Agendar Demo</span>
                      <span className="text-[10px] opacity-75">Após resposta</span>
                    </button>
                  </div>
                </div>

                {/* Assistente de Resposta Rápida (Quando o Cliente Responder) */}
                <div>
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Assistente de Resposta (se o cliente responder uma objeção):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {respostasRapidas.map(resp => (
                      <button
                        key={resp.id}
                        type="button"
                        onClick={() => setMensagemEditada(resp.texto)}
                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 hover:border-maker-primary hover:text-maker-primary transition-colors"
                      >
                        {resp.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mensagem Editável */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Mensagem Personalizada ({cli?.contato || 'Contato'} • {cli?.cidade}) — editável:
                    </label>
                    <button
                      type="button"
                      onClick={() => setMensagemEditada(montarMensagemPronta(leadModal))}
                      className="text-[11px] font-semibold text-maker-primary hover:underline flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Restaurar modelo
                    </button>
                  </div>
                  <textarea
                    rows={7}
                    value={mensagemEditada}
                    onChange={e => setMensagemEditada(e.target.value)}
                    placeholder="Edite a mensagem antes de copiar ou abrir no WhatsApp..."
                    className="w-full text-xs p-3.5 rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-maker-primary font-mono"
                  />
                </div>

                {/* Ações Assistidas (WhatsApp wa.me e Copiar E-mail) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-maker-border dark:border-maker-darkBorder">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setTipoPerda('PERDIDO');
                        setModalPerdaAberto(true);
                      }}
                      className="px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded-xl"
                    >
                      Marcar Perdido
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTipoPerda('SAIU_DA_LISTA');
                        setModalPerdaAberto(true);
                      }}
                      className="px-3 py-2 text-xs text-slate-500 hover:bg-slate-100 rounded-xl"
                    >
                      Pediu para Sair da Lista
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopiarEmail(mensagemAtual)}
                      className="min-h-[44px] px-4 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 flex items-center gap-2"
                    >
                      {copiadoToast ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      {copiadoToast ? 'Copiado!' : 'Copiar E-mail'}
                    </button>

                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        registrarEnvioProspeccao(
                          leadModal.id,
                          'WHATSAPP',
                          modelosMensagem[modeloSelecionado].titulo,
                          usuario.nome
                        );
                        setLeadModal(null);
                      }}
                      className="min-h-[44px] px-5 py-2.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2 shadow-md shadow-emerald-600/20"
                    >
                      <Send className="w-4 h-4" /> Abrir no WhatsApp
                    </a>
                  </div>
                </div>

                {/* Histórico de Envios Anteriores */}
                {leadModal.historicoEnvios.length > 0 && (
                  <div className="pt-3 border-t border-maker-border dark:border-maker-darkBorder text-xs">
                    <h4 className="font-bold text-slate-500 uppercase text-[10px] mb-2">
                      Histórico de Envios deste Lead
                    </h4>
                    <div className="space-y-1.5">
                      {leadModal.historicoEnvios.map((env, i) => (
                        <div
                          key={i}
                          className="flex justify-between items-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-[11px]"
                        >
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {env.canal}: {env.modelo}
                          </span>
                          <span className="text-slate-400">{formatarData(env.data)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </Modal>
      )}

      {/* MODAL DE MOTIVO OBRIGATÓRIO DE PERDA / SAIU DA LISTA */}
      <Modal
        isOpen={modalPerdaAberto}
        onClose={() => setModalPerdaAberto(false)}
        title={tipoPerda === 'SAIU_DA_LISTA' ? 'Adicionar à Lista de Exclusão' : 'Desqualificar Lead (Perdido)'}
        subtitle="O motivo é obrigatório para alimentar o histórico de auditoria e prospecção"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {tipoPerda === 'SAIU_DA_LISTA'
              ? 'Leads que pedem para sair da lista nunca mais aparecerão na fila da semana nem em importações futuras (bloqueio por documento e telefone).'
              : 'Informe a razão pela qual este lead não avançou (ex: já possui solução, sem orçamento, não atende no momento).'}
          </p>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Motivo Obrigatório *
            </label>
            <textarea
              required
              rows={3}
              value={motivoPerda}
              onChange={e => setMotivoPerda(e.target.value)}
              placeholder="Descreva o motivo..."
              className="w-full p-3 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setModalPerdaAberto(false)}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirmarPerda}
              className="min-h-[44px] px-5 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm"
            >
              Confirmar
            </button>
          </div>
        </div>
      </Modal>

      {/* MODAL EXPORTADOR & GERENCIADOR DE CONTATOS EM MASSA */}
      <ExportadorContatosModal
        isOpen={modalExportadorAberto}
        onClose={() => setModalExportadorAberto(false)}
        onImportarNovos={importarContatosEmMassa}
      />
    </div>
  );
};
