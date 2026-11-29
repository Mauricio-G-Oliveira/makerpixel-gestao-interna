import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Users,
  Building2,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  HelpCircle,
  Layers,
  Wrench,
} from 'lucide-react';
import { Modal } from '../../components/common/Modal';
import {
  Contrato,
  TipoContrato,
  SituacaoContrato,
  ModuloContratado,
  TipoPlanoContrato,
} from '../../types';
import {
  PLANOS_CENTRAL_CONTABIL,
  SERVICOS_ADICIONAIS_CONTRATO,
  RECURSOS_PADRAO_CENTRAL_CONTABIL,
} from '../../store/mockData';
import { formatarMoeda } from '../../lib/utils';
import { useAppData } from '../../store/storage';

interface ContratoFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  contratoParaEditar?: Contrato | null;
  onSalvar: (dados: Omit<Contrato, 'id' | 'historicoReajustes'> & { id?: string }) => void;
}

export const ContratoFormModal: React.FC<ContratoFormModalProps> = ({
  isOpen,
  onClose,
  contratoParaEditar,
  onSalvar,
}) => {
  const { clientes, contratos } = useAppData();

  const [clienteId, setClienteId] = useState('');
  const [tipo, setTipo] = useState<TipoContrato>('MENSALIDADE');
  const [planoSelecionado, setPlanoSelecionado] = useState<TipoPlanoContrato>('ESCRITORIO');

  // Dimensionamento por quantidade de usuários e empresas
  const [limiteUsuarios, setLimiteUsuarios] = useState<number | 'ILIMITADO'>(5);
  const [limiteEmpresas, setLimiteEmpresas] = useState<number | 'ILIMITADO'>(80);

  // Valor base da mensalidade do plano (editável para negociações)
  const [valorMensalidadePlano, setValorMensalidadePlano] = useState<number>(649);

  // Serviços adicionais opcionais contratados (implantação, capacitação, etc.)
  const [servicosSelecionados, setServicosSelecionados] = useState<ModuloContratado[]>([]);

  const [desconto, setDesconto] = useState<number>(0);
  const [inicio, setInicio] = useState(new Date().toISOString().substring(0, 10));
  const [vigenciaMeses, setVigenciaMeses] = useState<number>(12);
  const [diaVencimento, setDiaVencimento] = useState<number>(10);
  const [indiceReajuste, setIndiceReajuste] = useState('IPCA');
  const [situacao, setSituacao] = useState<SituacaoContrato>('ATIVO');
  const [erro, setErro] = useState<string | null>(null);

  // Ao abrir o modal ou carregar contrato para edição
  useEffect(() => {
    if (contratoParaEditar) {
      setClienteId(contratoParaEditar.clienteId);
      setTipo(contratoParaEditar.tipo);
      const planoId = contratoParaEditar.plano || 'ESCRITORIO';
      setPlanoSelecionado(planoId);
      setLimiteUsuarios(contratoParaEditar.limiteUsuarios ?? (planoId === 'ESSENCIAL' ? 2 : planoId === 'ESCRITORIO' ? 5 : 'ILIMITADO'));
      setLimiteEmpresas(contratoParaEditar.limiteEmpresas ?? (planoId === 'ESSENCIAL' ? 30 : planoId === 'ESCRITORIO' ? 80 : 'ILIMITADO'));
      setValorMensalidadePlano(contratoParaEditar.valorTotal + (contratoParaEditar.desconto || 0));
      setServicosSelecionados(contratoParaEditar.modulos.filter(m => m.id.startsWith('srv-')));
      setDesconto(contratoParaEditar.desconto || 0);
      setInicio(contratoParaEditar.inicio);
      setVigenciaMeses(contratoParaEditar.vigenciaMeses);
      setDiaVencimento(contratoParaEditar.diaVencimento);
      setIndiceReajuste(contratoParaEditar.indiceReajuste);
      setSituacao(contratoParaEditar.situacao);
    } else {
      setClienteId(clientes[0]?.id || '');
      setTipo('MENSALIDADE');
      const planoPadrao = PLANOS_CENTRAL_CONTABIL.find(p => p.id === 'ESCRITORIO') || PLANOS_CENTRAL_CONTABIL[1];
      setPlanoSelecionado('ESCRITORIO');
      setLimiteUsuarios(planoPadrao.limiteUsuarios);
      setLimiteEmpresas(planoPadrao.limiteEmpresas);
      setValorMensalidadePlano(planoPadrao.precoMensalSugerido);
      setServicosSelecionados([]);
      setDesconto(0);
      setInicio(new Date().toISOString().substring(0, 10));
      setVigenciaMeses(12);
      setDiaVencimento(10);
      setIndiceReajuste('IPCA');
      setSituacao('ATIVO');
    }
    setErro(null);
  }, [contratoParaEditar, isOpen, clientes]);

  const handleMudarPlano = (novoPlanoId: TipoPlanoContrato) => {
    setPlanoSelecionado(novoPlanoId);
    const def = PLANOS_CENTRAL_CONTABIL.find(p => p.id === novoPlanoId);
    if (def) {
      setLimiteUsuarios(def.limiteUsuarios);
      setLimiteEmpresas(def.limiteEmpresas);
      setValorMensalidadePlano(def.precoMensalSugerido);
    }
  };

  const handleToggleServico = (servico: ModuloContratado) => {
    setServicosSelecionados(prev => {
      const existe = prev.some(s => s.id === servico.id);
      if (existe) {
        return prev.filter(s => s.id !== servico.id);
      } else {
        return [...prev, servico];
      }
    });
  };

  // Cálculo financeiro
  const totalServicosAdicionais = servicosSelecionados.reduce((acc, s) => acc + s.preco, 0);
  const subtotalBruto = Number(valorMensalidadePlano || 0) + totalServicosAdicionais;
  const valorTotal = Math.max(0, subtotalBruto - (desconto || 0));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);

    if (!clienteId) {
      setErro('Selecione um cliente / escritório contábil.');
      return;
    }
    if (situacao === 'ATIVO' && valorTotal <= 0) {
      setErro('Contratos ativos exigem valor total maior que zero.');
      return;
    }
    if (diaVencimento < 1 || diaVencimento > 28) {
      setErro('O dia de vencimento deve estar entre 1 e 28.');
      return;
    }

    const numero =
      contratoParaEditar?.numero ||
      `CTR-${new Date().getFullYear()}-${String(contratos.length + 1).padStart(3, '0')}`;

    const defPlano = PLANOS_CENTRAL_CONTABIL.find(p => p.id === planoSelecionado);

    // Módulos gravados: Plano contratado + serviços adicionais
    const modulosFinais: ModuloContratado[] = [
      {
        id: `plano-${planoSelecionado.toLowerCase()}`,
        nome: `${defPlano?.nome || 'Plano Central Contábil'} (${
          limiteUsuarios === 'ILIMITADO' ? 'Usuários Ilimitados' : `Até ${limiteUsuarios} usuários`
        } • ${
          limiteEmpresas === 'ILIMITADO' ? 'Empresas Ilimitadas' : `Até ${limiteEmpresas} empresas`
        })`,
        preco: Number(valorMensalidadePlano || 0),
      },
      ...servicosSelecionados,
    ];

    onSalvar({
      id: contratoParaEditar?.id,
      numero,
      clienteId,
      tipo,
      plano: planoSelecionado,
      limiteUsuarios,
      limiteEmpresas,
      modulos: modulosFinais,
      desconto,
      valorTotal,
      inicio,
      vigenciaMeses,
      diaVencimento,
      indiceReajuste,
      situacao,
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={contratoParaEditar ? 'Editar Contrato de Serviços' : 'Novo Contrato Central Contábil'}
      subtitle="Definição de plano, quantidade de funcionários/usuários, vigência e valores"
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {erro && (
          <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{erro}</span>
          </div>
        )}

        {/* 1. Cliente e Modalidade */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Escritório Contábil Contratante *
            </label>
            <select
              value={clienteId}
              onChange={e => setClienteId(e.target.value)}
              required
              className="w-full px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white min-h-[44px] focus:outline-none"
            >
              <option value="">Selecione um escritório...</option>
              {clientes.map(c => (
                <option key={c.id} value={c.id}>
                  {c.nomeFantasia || c.razaoSocial} ({c.cidade}/{c.uf})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Tipo do Contrato *
            </label>
            <select
              value={tipo}
              onChange={e => setTipo(e.target.value as TipoContrato)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white min-h-[44px] focus:outline-none"
            >
              <option value="MENSALIDADE">MENSALIDADE (SaaS Recorrência Mensal)</option>
              <option value="IMPLANTACAO">PILOTO COM ADESÃO (Piloto Validado)</option>
              <option value="SOB_MEDIDA">SOB MEDIDA (Banca Contábil Especial)</option>
              <option value="TREINAMENTO">CAPACITAÇÃO TÉCNICA (Treinamento Avulso)</option>
            </select>
          </div>
        </div>

        {/* 2. Seleção de Plano: Essencial, Escritório ou Escritório+ */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-maker-primary" /> Escolha o Plano da Central Contábil *
            </label>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Todos os módulos inclusos em todos os planos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {PLANOS_CENTRAL_CONTABIL.map(p => {
              const isSelected = planoSelecionado === p.id;

              return (
                <div
                  key={p.id}
                  onClick={() => handleMudarPlano(p.id)}
                  className={`relative p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'border-maker-primary bg-blue-50/70 dark:bg-blue-950/40 ring-2 ring-maker-primary/30 shadow-md'
                      : 'border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkCard hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                  }`}
                >
                  {p.destaque && (
                    <span className="absolute -top-2.5 right-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                      Mais Escolhido
                    </span>
                  )}

                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {p.nome}
                      </span>
                      <input
                        type="radio"
                        name="plano-radio"
                        checked={isSelected}
                        onChange={() => handleMudarPlano(p.id)}
                        className="accent-maker-primary w-4 h-4 cursor-pointer"
                      />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                      {p.tagline}
                    </p>
                  </div>

                  {/* Dimensionamento de Usuários */}
                  <div className="bg-white/80 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-white">
                      <Users className="w-3.5 h-3.5 text-maker-primary" />
                      <span>{p.limiteUsuariosTexto}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 text-[11px]">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>{p.limiteEmpresasTexto}</span>
                    </div>
                  </div>

                  <div className="pt-1 border-t border-slate-200/60 dark:border-slate-800 flex items-baseline justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Mensalidade:</span>
                    <span className="font-extrabold text-sm text-maker-primary font-mono">
                      {formatarMoeda(p.precoMensalSugerido)}/mês
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Caixa de Confirmação: Recursos Inclusos em 100% dos Planos */}
        <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 rounded-xl p-3.5 text-xs space-y-2">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Módulos Ativos no Contrato (Sem Custo Extra por Módulo):</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
            {RECURSOS_PADRAO_CENTRAL_CONTABIL.map((rec, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="truncate">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Ajuste de Dimensionamento e Preço Base da Mensalidade */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-blue-50/40 dark:bg-blue-950/20 rounded-xl border border-blue-200/60 dark:border-blue-900/40 text-xs">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 text-[11px] font-bold mb-1">
              Usuários / Acessos Equipe:
            </label>
            <input
              type="text"
              value={limiteUsuarios === 'ILIMITADO' ? 'Ilimitado' : limiteUsuarios}
              onChange={e => {
                const val = e.target.value.trim().toLowerCase();
                if (val === 'ilimitado' || val === '0') {
                  setLimiteUsuarios('ILIMITADO');
                } else {
                  setLimiteUsuarios(Number(e.target.value) || 1);
                }
              }}
              className="w-full px-3 py-2 text-xs rounded-lg border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block">Ex: 2, 5 ou Ilimitado</span>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 text-[11px] font-bold mb-1">
              Empresas / CNPJs no SAT:
            </label>
            <input
              type="text"
              value={limiteEmpresas === 'ILIMITADO' ? 'Ilimitado' : limiteEmpresas}
              onChange={e => {
                const val = e.target.value.trim().toLowerCase();
                if (val === 'ilimitado' || val === '0') {
                  setLimiteEmpresas('ILIMITADO');
                } else {
                  setLimiteEmpresas(Number(e.target.value) || 10);
                }
              }}
              className="w-full px-3 py-2 text-xs rounded-lg border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block">Ex: 30, 80 ou Ilimitado</span>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 text-[11px] font-bold mb-1">
              Valor Mensalidade Plano (R$):
            </label>
            <input
              type="number"
              step="10"
              required
              min="0"
              value={valorMensalidadePlano}
              onChange={e => setValorMensalidadePlano(Number(e.target.value) || 0)}
              className="w-full px-3 py-2 text-xs font-bold rounded-lg border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-maker-primary font-mono"
            />
            <span className="text-[10px] text-slate-400 mt-0.5 block">Editável p/ negociação</span>
          </div>
        </div>

        {/* 4. Serviços Adicionais Opcionais */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-maker-primary" /> Serviços Adicionais / Setup (Opcional):
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SERVICOS_ADICIONAIS_CONTRATO.map(srv => {
              const selecionado = servicosSelecionados.some(s => s.id === srv.id);

              return (
                <button
                  type="button"
                  key={srv.id}
                  onClick={() => handleToggleServico(srv)}
                  className={`p-2.5 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                    selecionado
                      ? 'border-maker-primary bg-blue-50 dark:bg-blue-950/40 text-maker-primary font-bold shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate pr-2">
                    <input
                      type="checkbox"
                      checked={selecionado}
                      onChange={() => {}}
                      className="accent-maker-primary"
                    />
                    <span className="truncate">{srv.nome}</span>
                  </div>
                  <span className="font-mono font-bold flex-shrink-0">
                    +{formatarMoeda(srv.preco)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Linha Financeira e Desconto */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-xs">
          <div>
            <span className="text-slate-500 block text-[11px]">Subtotal (Plano + Serviços):</span>
            <span className="font-bold text-slate-800 dark:text-white text-sm font-mono">
              {formatarMoeda(subtotalBruto)}
            </span>
          </div>

          <div>
            <label className="block text-slate-500 text-[11px] font-bold">Desconto Negociado (R$):</label>
            <input
              type="number"
              min="0"
              step="10"
              value={desconto}
              onChange={e => setDesconto(Number(e.target.value) || 0)}
              className="w-full mt-1 px-3 py-1.5 text-xs rounded-lg border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white"
            />
          </div>

          <div>
            <span className="text-slate-500 block text-[11px]">Valor Líquido do Contrato:</span>
            <span className="font-extrabold text-maker-primary text-base font-mono">
              {formatarMoeda(valorTotal)}
            </span>
          </div>
        </div>

        {/* 6. Parâmetros Contratuais */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Data de Início *
            </label>
            <input
              type="date"
              required
              value={inicio}
              onChange={e => setInicio(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white min-h-[44px] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Vigência (meses)
            </label>
            <input
              type="number"
              min="1"
              value={vigenciaMeses}
              onChange={e => setVigenciaMeses(Number(e.target.value) || 12)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white min-h-[44px] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Dia Vencimento (1 a 28) *
            </label>
            <input
              type="number"
              min="1"
              max="28"
              required
              value={diaVencimento}
              onChange={e => setDiaVencimento(Number(e.target.value) || 10)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white min-h-[44px] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Índice Reajuste
            </label>
            <select
              value={indiceReajuste}
              onChange={e => setIndiceReajuste(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white min-h-[44px] focus:outline-none"
            >
              <option value="IPCA">IPCA (Padrão)</option>
              <option value="IGP-M">IGP-M</option>
              <option value="INPC">INPC</option>
            </select>
          </div>
        </div>

        {/* 7. Situação */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Situação do Contrato
          </label>
          <select
            value={situacao}
            onChange={e => setSituacao(e.target.value as SituacaoContrato)}
            className="w-full px-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkBg text-slate-800 dark:text-white min-h-[44px] focus:outline-none"
          >
            <option value="ATIVO">ATIVO (Vigente & Gera Faturas)</option>
            <option value="PROPOSTA">PROPOSTA (Em negociação / Período Piloto)</option>
            <option value="SUSPENSO">SUSPENSO (Pausa temporária ou inadimplência)</option>
            <option value="ENCERRADO">ENCERRADO</option>
          </select>
        </div>

        {/* Botões de Ação */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-maker-border dark:border-maker-darkBorder">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="min-h-[44px] px-6 py-2.5 text-xs font-bold rounded-xl bg-maker-primary hover:bg-maker-primaryHover text-white shadow-md shadow-maker-primary/20"
          >
            Salvar Contrato
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ContratoFormModal;
