import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  TrendingUp,
  PauseCircle,
  PlayCircle,
  XCircle,
  Calendar,
  CheckCircle2,
  Eye,
  Users,
  Building2,
  Layers,
  ShieldCheck,
  Sparkles,
  DollarSign,
  Briefcase,
} from 'lucide-react';
import { Badge, BadgeVariant } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { ContratoFormModal } from './ContratoFormModal';
import { ReajusteModal } from './ReajusteModal';
import { useAppData } from '../../store/storage';
import { useAuth } from '../../store/authContext';
import { Contrato, SituacaoContrato, TipoPlanoContrato } from '../../types';
import { formatarMoeda, formatarData } from '../../lib/utils';
import { PLANOS_CENTRAL_CONTABIL } from '../../store/mockData';

export const ContratosPage: React.FC = () => {
  const { usuario } = useAuth();
  const {
    contratos,
    clientes,
    faturas,
    salvarContrato,
    aplicarReajusteContrato,
    alterarSituacaoContrato,
  } = useAppData();

  const [busca, setBusca] = useState('');
  const [filtroPlano, setFiltroPlano] = useState<string>('TODOS');
  const [filtroSituacao, setFiltroSituacao] = useState<string>('TODOS');

  const [modalNovoAberto, setModalNovoAberto] = useState(false);
  const [contratoParaEditar, setContratoParaEditar] = useState<Contrato | null>(null);
  const [contratoParaReajuste, setContratoParaReajuste] = useState<Contrato | null>(null);
  const [contratoParaDetalhes, setContratoParaDetalhes] = useState<Contrato | null>(null);

  // Modal Encerramento / Suspensão
  const [modalEncerramentoAberto, setModalEncerramentoAberto] = useState(false);
  const [contratoParaEncerrar, setContratoParaEncerrar] = useState<Contrato | null>(null);
  const [motivoEncerramento, setMotivoEncerramento] = useState('');

  // Filtros aplicados
  const contratosFiltrados = contratos.filter(c => {
    const cli = clientes.find(cl => cl.id === c.clienteId);
    const textoMatch =
      c.numero.toLowerCase().includes(busca.toLowerCase()) ||
      (cli?.nomeFantasia || '').toLowerCase().includes(busca.toLowerCase()) ||
      (cli?.razaoSocial || '').toLowerCase().includes(busca.toLowerCase()) ||
      (cli?.cidade || '').toLowerCase().includes(busca.toLowerCase());

    const planoMatch = filtroPlano === 'TODOS' || (c.plano || 'ESCRITORIO') === filtroPlano;
    const situacaoMatch = filtroSituacao === 'TODOS' || c.situacao === filtroSituacao;
    return textoMatch && planoMatch && situacaoMatch;
  });

  // Métricas de contratos
  const contratosAtivos = contratos.filter(c => c.situacao === 'ATIVO');
  const mrrTotal = contratosAtivos.reduce((acc, c) => acc + c.valorTotal, 0);

  const totalEssencial = contratosAtivos.filter(c => (c.plano || 'ESCRITORIO') === 'ESSENCIAL').length;
  const totalEscritorio = contratosAtivos.filter(c => (c.plano || 'ESCRITORIO') === 'ESCRITORIO').length;
  const totalEscritorioPlus = contratosAtivos.filter(c => (c.plano || 'ESCRITORIO') === 'ESCRITORIO_PLUS').length;

  const getBadgeSituacao = (sit: SituacaoContrato): { variant: BadgeVariant; label: string } => {
    switch (sit) {
      case 'ATIVO':
        return { variant: 'success', label: 'Ativo' };
      case 'PROPOSTA':
        return { variant: 'warning', label: 'Proposta' };
      case 'SUSPENSO':
        return { variant: 'danger', label: 'Suspenso' };
      case 'ENCERRADO':
        return { variant: 'neutral', label: 'Encerrado' };
    }
  };

  const getBadgePlano = (plano?: TipoPlanoContrato) => {
    switch (plano) {
      case 'ESSENCIAL':
        return {
          label: 'Plano Essencial',
          usuariosTexto: 'Até 2 usuários',
          empresasTexto: 'Até 30 empresas',
          bg: 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800',
        };
      case 'ESCRITORIO_PLUS':
        return {
          label: 'Plano Escritório+',
          usuariosTexto: 'Usuários Ilimitados',
          empresasTexto: '> 80 empresas',
          bg: 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
        };
      case 'ESCRITORIO':
      default:
        return {
          label: 'Plano Escritório',
          usuariosTexto: 'Até 5 usuários',
          empresasTexto: 'Até 80 empresas',
          bg: 'bg-blue-50 dark:bg-blue-950/40 text-maker-primary dark:text-blue-300 border-blue-200 dark:border-blue-800',
        };
    }
  };

  const handleConfirmarEncerramento = () => {
    if (!contratoParaEncerrar || !motivoEncerramento.trim()) {
      alert('Informe o motivo do encerramento.');
      return;
    }
    alterarSituacaoContrato(contratoParaEncerrar.id, 'ENCERRADO', motivoEncerramento, usuario.nome);
    setModalEncerramentoAberto(false);
    setContratoParaEncerrar(null);
    setMotivoEncerramento('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-maker-primary" /> Contratos da Central Contábil
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Gestão de planos (<strong>Essencial</strong>, <strong>Escritório</strong> e <strong>Escritório+</strong>), dimensionamento de funcionários/usuários e reajustes pelo IPCA.
          </p>
        </div>

        <button
          onClick={() => {
            setContratoParaEditar(null);
            setModalNovoAberto(true);
          }}
          className="min-h-[44px] px-5 py-2.5 bg-maker-primary hover:bg-maker-primaryHover text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-maker-primary/20 flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Novo Contrato
        </button>
      </div>

      {/* Cards de Métricas Operacionais e Distribuição de Planos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[14px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Contratos Ativos</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-maker-primary flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1 font-mono">
            {contratosAtivos.length}
          </div>
          <span className="text-[11px] text-slate-400 mt-0.5 block">
            Escritórios sob contrato vigente
          </span>
        </div>

        <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[14px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">MRR (Recorrência Mensal)</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
            {formatarMoeda(mrrTotal)}
          </div>
          <span className="text-[11px] text-slate-400 mt-0.5 block">
            Mensalidades faturadas no mês
          </span>
        </div>

        <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[14px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Distribuição dos Planos</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs font-bold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded" title="Plano Essencial (Até 2 usuários)">
              {totalEssencial} Essenc.
            </span>
            <span className="text-xs font-bold text-maker-primary bg-blue-50 px-2 py-0.5 rounded" title="Plano Escritório (Até 5 usuários)">
              {totalEscritorio} Escrit.
            </span>
            <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded" title="Plano Escritório+ (Ilimitado)">
              {totalEscritorioPlus} Plus
            </span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">
            100% dos recursos inclusos em todos
          </span>
        </div>

        <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[14px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Revisão & Reajustes</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1 font-mono">
            IPCA
          </div>
          <span className="text-[11px] text-slate-400 mt-0.5 block">
            Reajuste anual com notificação automática
          </span>
        </div>
      </div>

      {/* Barra de Busca e Filtros */}
      <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[14px] p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={busca}
            onChange={e => setBusca(e.target.value)}
            placeholder="Buscar por número do contrato, cliente ou cidade..."
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-slate-50 dark:bg-maker-darkBg text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-maker-primary/30 min-h-[44px]"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto flex-wrap sm:flex-nowrap">
          {/* Filtro por Plano */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Layers className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={filtroPlano}
              onChange={e => setFiltroPlano(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-slate-50 dark:bg-maker-darkBg text-slate-700 dark:text-slate-300 min-h-[44px]"
            >
              <option value="TODOS">Todos os Planos</option>
              <option value="ESSENCIAL">Plano Essencial (Até 2 usuários)</option>
              <option value="ESCRITORIO">Plano Escritório (Até 5 usuários)</option>
              <option value="ESCRITORIO_PLUS">Plano Escritório+ (Ilimitado)</option>
            </select>
          </div>

          {/* Filtro por Situação */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={filtroSituacao}
              onChange={e => setFiltroSituacao(e.target.value)}
              className="w-full sm:w-auto px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-slate-50 dark:bg-maker-darkBg text-slate-700 dark:text-slate-300 min-h-[44px]"
            >
              <option value="TODOS">Todas as Situações</option>
              <option value="ATIVO">Ativo</option>
              <option value="PROPOSTA">Proposta (Piloto)</option>
              <option value="SUSPENSO">Suspenso</option>
              <option value="ENCERRADO">Encerrado</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabela de Contratos */}
      <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[14px] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-maker-border dark:border-maker-darkBorder bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">Contrato</th>
                <th className="py-3.5 px-4">Escritório Contábil</th>
                <th className="py-3.5 px-4">Plano & Funcionários</th>
                <th className="py-3.5 px-4">Vencimento</th>
                <th className="py-3.5 px-4">Mensalidade</th>
                <th className="py-3.5 px-4">Situação</th>
                <th className="py-3.5 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-maker-border dark:divide-maker-darkBorder">
              {contratosFiltrados.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400">
                    <FileText className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                    <p className="font-semibold text-slate-700 dark:text-slate-300">Nenhum contrato encontrado</p>
                    <p className="text-[11px] text-slate-400 mt-1 max-w-sm mx-auto">
                      Cadastre o contrato de mensalidade da Central Contábil selecionando o <strong>Plano Essencial</strong>, <strong>Escritório</strong> ou <strong>Escritório+</strong>.
                    </p>
                  </td>
                </tr>
              ) : (
                contratosFiltrados.map(c => {
                  const cli = clientes.find(cl => cl.id === c.clienteId);
                  const badge = getBadgeSituacao(c.situacao);
                  const planoBadge = getBadgePlano(c.plano);

                  // Verifica se tem fatura vencida há > 30 dias
                  const faturaVencida30d = faturas.some(
                    f => f.contratoId === c.id && f.situacao === 'VENCIDA'
                  );

                  // Verifica mês de aniversário de vigência (reajuste anual)
                  const mesAniversario = c.inicio.includes('-11-');

                  return (
                    <tr key={c.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900 dark:text-white font-mono block">
                          {c.numero}
                        </span>
                        <span className="text-[11px] text-slate-400">{c.tipo}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-800 dark:text-white">
                          {cli?.nomeFantasia || cli?.razaoSocial}
                        </p>
                        <p className="text-[11px] text-slate-400">{cli?.cidade} / {cli?.uf}</p>
                      </td>

                      {/* Plano & Capacidade de Usuários */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold ${planoBadge.bg}`}
                        >
                          <Users className="w-3.5 h-3.5" />
                          {planoBadge.label}
                        </span>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                          <span>
                            {c.limiteUsuarios === 'ILIMITADO'
                              ? 'Usuários Ilimitados'
                              : `Até ${c.limiteUsuarios || 5} funcionários`}
                          </span>
                          <span>•</span>
                          <span>
                            {c.limiteEmpresas === 'ILIMITADO'
                              ? '> 80 empresas'
                              : `Até ${c.limiteEmpresas || 80} empresas`}
                          </span>
                        </div>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                          <CheckCircle2 className="w-3 h-3" /> Todos os módulos inclusos
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        Dia {c.diaVencimento}
                        <span className="text-[11px] text-slate-400 block">
                          Início: {formatarData(c.inicio)}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm block font-mono">
                          {formatarMoeda(c.valorTotal)}
                        </span>
                        {c.desconto > 0 && (
                          <span className="text-[10px] text-emerald-600">
                            Desc. {formatarMoeda(c.desconto)}
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <Badge variant={badge.variant} size="sm" dot>
                          {badge.label}
                        </Badge>

                        {/* Alerta de suspensão sugerida caso fatura > 30d */}
                        {c.situacao === 'ATIVO' && faturaVencida30d && (
                          <div className="mt-1 flex items-center gap-1 text-[10px] text-rose-600 font-bold">
                            <AlertTriangle className="w-3 h-3" /> Fatura atrasada
                          </div>
                        )}

                        {/* Alerta de reajuste anual */}
                        {c.situacao === 'ATIVO' && mesAniversario && (
                          <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-600 font-bold">
                            <TrendingUp className="w-3 h-3" /> Aniversário IPCA
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setContratoParaDetalhes(c)}
                            className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 rounded-lg"
                            title="Visualizar detalhes do contrato"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {c.situacao === 'ATIVO' && (
                            <button
                              onClick={() => setContratoParaReajuste(c)}
                              className="px-2.5 py-1 text-[11px] font-bold text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-lg flex items-center gap-1"
                              title="Reajustar valor anual pelo IPCA"
                            >
                              <TrendingUp className="w-3.5 h-3.5" /> Reajuste
                            </button>
                          )}

                          {c.situacao === 'ATIVO' && (
                            <button
                              onClick={() =>
                                alterarSituacaoContrato(
                                  c.id,
                                  'SUSPENSO',
                                  'Suspensão manual por deliberação do titular Maurício',
                                  usuario.nome
                                )
                              }
                              className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"
                              title="Suspender contrato"
                            >
                              <PauseCircle className="w-4 h-4" />
                            </button>
                          )}

                          {c.situacao === 'SUSPENSO' && (
                            <button
                              onClick={() =>
                                alterarSituacaoContrato(
                                  c.id,
                                  'ATIVO',
                                  'Reativação após regularização',
                                  usuario.nome
                                )
                              }
                              className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                              title="Reativar contrato"
                            >
                              <PlayCircle className="w-4 h-4" />
                            </button>
                          )}

                          {c.situacao !== 'ENCERRADO' && (
                            <button
                              onClick={() => {
                                setContratoParaEncerrar(c);
                                setModalEncerramentoAberto(true);
                              }}
                              className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                              title="Encerrar contrato"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            onClick={() => {
                              setContratoParaEditar(c);
                              setModalNovoAberto(true);
                            }}
                            className="px-2.5 py-1 text-[11px] font-bold text-maker-primary hover:underline"
                          >
                            Editar
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DE NOVO/EDITAR CONTRATO */}
      <ContratoFormModal
        isOpen={modalNovoAberto}
        onClose={() => setModalNovoAberto(false)}
        contratoParaEditar={contratoParaEditar}
        onSalvar={salvarContrato}
      />

      {/* MODAL DE DETALHES DO CONTRATO */}
      {contratoParaDetalhes && (
        <Modal
          isOpen={Boolean(contratoParaDetalhes)}
          onClose={() => setContratoParaDetalhes(null)}
          title={`Ficha do Contrato ${contratoParaDetalhes.numero}`}
          subtitle="Especificação de plano, equipe, limites e condições contratuais"
          maxWidth="lg"
        >
          {(() => {
            const cli = clientes.find(cl => cl.id === contratoParaDetalhes.clienteId);
            const planoBadge = getBadgePlano(contratoParaDetalhes.plano);
            const defPlano = PLANOS_CENTRAL_CONTABIL.find(p => p.id === (contratoParaDetalhes.plano || 'ESCRITORIO'));

            return (
              <div className="space-y-4 text-xs">
                {/* Cabeçalho do Cliente */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-maker-border dark:border-maker-darkBorder flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      Cliente Contratante
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {cli?.nomeFantasia || cli?.razaoSocial}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      CNPJ: {cli?.documento} • {cli?.cidade}/{cli?.uf}
                    </p>
                  </div>
                  <Badge variant={getBadgeSituacao(contratoParaDetalhes.situacao).variant} size="md">
                    {getBadgeSituacao(contratoParaDetalhes.situacao).label}
                  </Badge>
                </div>

                {/* Especificação do Plano */}
                <div className="p-4 rounded-xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/50 dark:bg-blue-950/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-maker-primary text-sm flex items-center gap-1.5">
                      <Layers className="w-4 h-4" /> {planoBadge.label}
                    </span>
                    <span className="font-mono font-extrabold text-sm text-maker-primary">
                      {formatarMoeda(contratoParaDetalhes.valorTotal)}/mês
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-xs">
                    {defPlano?.descricao}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-blue-200/60 dark:border-blue-900/40">
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <Users className="w-3.5 h-3.5 text-maker-primary" />
                      <span>
                        {contratoParaDetalhes.limiteUsuarios === 'ILIMITADO'
                          ? 'Usuários Ilimitados'
                          : `Até ${contratoParaDetalhes.limiteUsuarios || 5} acessos`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <Building2 className="w-3.5 h-3.5 text-maker-primary" />
                      <span>
                        {contratoParaDetalhes.limiteEmpresas === 'ILIMITADO'
                          ? 'Empresas Ilimitadas'
                          : `Até ${contratoParaDetalhes.limiteEmpresas || 80} empresas`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Recursos inclusos */}
                <div className="p-4 bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-xl space-y-2">
                  <span className="font-bold text-slate-800 dark:text-white block flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Recursos Nativos Ativos (100% Inclusos):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                    {defPlano?.recursosInclusos.map((rec, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Condições de Vigência e Pagamento */}
                <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Início</span>
                    <span className="font-bold text-slate-800 dark:text-white">
                      {formatarData(contratoParaDetalhes.inicio)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Vencimento</span>
                    <span className="font-bold text-slate-800 dark:text-white">
                      Todo dia {contratoParaDetalhes.diaVencimento}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Reajuste</span>
                    <span className="font-bold text-slate-800 dark:text-white">
                      {contratoParaDetalhes.indiceReajuste || 'IPCA'}
                    </span>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setContratoParaDetalhes(null)}
                    className="min-h-[40px] px-5 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                  >
                    Fechar Detalhes
                  </button>
                </div>
              </div>
            );
          })()}
        </Modal>
      )}

      {/* MODAL DE REAJUSTE ANUAL */}
      {contratoParaReajuste && (
        <ReajusteModal
          isOpen={Boolean(contratoParaReajuste)}
          onClose={() => setContratoParaReajuste(null)}
          contrato={contratoParaReajuste}
          onAplicarReajuste={aplicarReajusteContrato}
        />
      )}

      {/* MODAL DE ENCERRAMENTO COM MOTIVO OBRIGATÓRIO */}
      <Modal
        isOpen={modalEncerramentoAberto}
        onClose={() => setModalEncerramentoAberto(false)}
        title="Encerrar Contrato"
        subtitle={`Contrato ${contratoParaEncerrar?.numero}`}
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Regra: Encerrar não apaga o registro. Para de gerar faturas a partir do mês seguinte. As faturas já geradas permanecem em aberto para cobrança.
          </p>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Motivo do Encerramento *
            </label>
            <textarea
              required
              rows={3}
              value={motivoEncerramento}
              onChange={e => setMotivoEncerramento(e.target.value)}
              placeholder="Descreva o motivo pelo qual o contrato está sendo encerrado..."
              className="w-full p-3 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setModalEncerramentoAberto(false)}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirmarEncerramento}
              className="min-h-[44px] px-5 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white shadow-sm"
            >
              Confirmar Encerramento
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ContratosPage;
