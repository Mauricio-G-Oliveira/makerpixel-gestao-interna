import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Award,
  Calendar,
  Clock,
  Printer,
  BookOpen,
  Search,
  CheckCircle2,
  Download,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Lightbulb,
  CheckSquare,
  Square,
  Sparkles,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { useAppData } from '../../store/storage';
import { TurmaTreinamento, AlunoTreinamento } from '../../types';
import { formatarDataHora, formatarData } from '../../lib/utils';
import { MakerPixelLogo } from '../../components/visual/MakerPixelLogo';
import { MANUAIS_ESTUDOS, ManualEstudo } from './dadosEstudos';

export const TreinamentosPage: React.FC = () => {
  const { treinamentos, clientes, atualizarPresencaAluno, emitirCertificadoAluno } = useAppData();

  // Controle de Abas Principais
  const [abaAtiva, setAbaAtiva] = useState<'estudos' | 'turmas'>('estudos');

  // Estados da Aba de Turmas
  const [turmaSelecionada, setTurmaSelecionada] = useState<TurmaTreinamento | null>(treinamentos[0] || null);
  const [alunoCertificado, setAlunoCertificado] = useState<{
    aluno: AlunoTreinamento;
    turma: TurmaTreinamento;
  } | null>(null);

  // Estados da Central de Estudos do Maurício
  const [buscaEstudos, setBuscaEstudos] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>('todos');
  const [manualAbertoId, setManualAbertoId] = useState<string | null>(MANUAIS_ESTUDOS[0]?.id || null);
  const [manuaisConcluidos, setManuaisConcluidos] = useState<string[]>(() => {
    try {
      const salvo = localStorage.getItem('makerpixel_estudos_concluidos');
      return salvo ? JSON.parse(salvo) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('makerpixel_estudos_concluidos', JSON.stringify(manuaisConcluidos));
    } catch {
      // ignore
    }
  }, [manuaisConcluidos]);

  const toggleManualConcluido = (id: string) => {
    setManuaisConcluidos(prev =>
      prev.includes(id) ? prev.filter(mId => mId !== id) : [...prev, id]
    );
  };

  const handleBaixarManualMd = (manual: ManualEstudo) => {
    const mdLines: string[] = [
      `# ${manual.numero}: ${manual.titulo}`,
      `> ${manual.subtitulo}`,
      ``,
      `**Categoria:** ${manual.categoria.toUpperCase()} | **Tempo estimado:** ${manual.tempoLeitura}`,
      `**Autor:** Maurício Goulart de Oliveira • MakerPixel Techsystem Contábil`,
      `**Data de Referência:** Novembro de 2026`,
      ``,
      `---`,
      ``,
      `## Resumo Executivo`,
      manual.resumo,
      ``,
      `---`,
      ``,
      `## Tópicos Detalhados`,
      ``,
    ];

    manual.topicos.forEach(t => {
      mdLines.push(`### ${t.titulo}`);
      mdLines.push(``);
      mdLines.push(t.conteudo);
      mdLines.push(``);
      if (t.destaques && t.destaques.length > 0) {
        mdLines.push(`**Pontos de Destaque:**`);
        t.destaques.forEach(d => mdLines.push(`- ${d}`));
        mdLines.push(``);
      }
      if (t.alerta) {
        mdLines.push(`> ⚠️ **Atenção:** ${t.alerta}`);
        mdLines.push(``);
      }
    });

    mdLines.push(`---`);
    mdLines.push(`## Conclusões-Chave para o Titular`);
    manual.conclusoesChave.forEach(c => mdLines.push(`- [x] ${c}`));
    mdLines.push(``);
    mdLines.push(`_Material de uso interno exclusivo de Maurício Goulart de Oliveira • MakerPixel Techsystem_`);

    const blob = new Blob([mdLines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${manual.id}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const manuaisFiltrados = MANUAIS_ESTUDOS.filter(m => {
    const matchesCat = categoriaFiltro === 'todos' || m.categoria === categoriaFiltro;
    const q = buscaEstudos.toLowerCase().trim();
    const matchesBusca =
      !q ||
      m.titulo.toLowerCase().includes(q) ||
      m.subtitulo.toLowerCase().includes(q) ||
      m.resumo.toLowerCase().includes(q) ||
      m.topicos.some(t => t.titulo.toLowerCase().includes(q) || t.conteudo.toLowerCase().includes(q));
    return matchesCat && matchesBusca;
  });

  const turmaAtual = treinamentos.find(t => t.id === (turmaSelecionada?.id || treinamentos[0]?.id)) || treinamentos[0];
  const clienteTurma = clientes.find(c => c.id === turmaAtual?.clienteId);

  const handleEmitirCertificado = (aluno: AlunoTreinamento) => {
    if (!turmaAtual) return;
    if (aluno.percentualPresenca < 75) {
      alert(`Certificado Bloqueado: O aluno possui apenas ${aluno.percentualPresenca}% de frequência. A regra exige no mínimo 75% da carga horária.`);
      return;
    }
    emitirCertificadoAluno(turmaAtual.id, aluno.id);
    setAlunoCertificado({ aluno, turma: turmaAtual });
  };

  return (
    <div className="space-y-6">
      {/* Header com Navegação de Abas */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-maker-primary" /> Treinamentos & Centro de Conhecimento
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Central de estudos técnicos e comerciais para o titular <strong>Maurício</strong> e capacitação de escritórios clientes.
          </p>
        </div>

        {/* Alternador de Abas */}
        <div className="flex items-center bg-slate-100 dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-xl p-1">
          <button
            onClick={() => setAbaAtiva('estudos')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 min-h-[38px] ${
              abaAtiva === 'estudos'
                ? 'bg-maker-primary text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> 📚 Central de Estudos (Maurício)
          </button>
          <button
            onClick={() => setAbaAtiva('turmas')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 min-h-[38px] ${
              abaAtiva === 'turmas'
                ? 'bg-maker-primary text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Award className="w-3.5 h-3.5" /> 🎓 Turmas & Certificados
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ABA 1: CENTRAL DE ESTUDOS TÉCNICOS & COMERCIAIS (MAURÍCIO) */}
      {/* ========================================================================= */}
      {abaAtiva === 'estudos' && (
        <div className="space-y-6">
          {/* Banner de Status de Estudos e Metas */}
          <div className="bg-gradient-to-r from-[#0E1726] to-[#1E293B] text-white rounded-[16px] p-6 shadow-md border border-slate-700/50">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Badge variant="primary" size="sm" className="bg-blue-500/20 text-blue-300 border-blue-400/30">
                    Estudo Autônomo • Titular Único
                  </Badge>
                  <span className="text-xs text-slate-300 font-mono">
                    {manuaisConcluidos.length} de {MANUAIS_ESTUDOS.length} manuais dominados
                  </span>
                </div>
                <h2 className="text-lg font-extrabold tracking-tight">
                  Manuais Técnicos do NotaSync, SEF/SC & Script de Vendas
                </h2>
                <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                  Arquivos preparados para você dominar a tecnologia, o webservice da Fazenda de SC, a rotina de partidas dobradas no SCI Único e conduzir reuniões comerciais com contadores de igual para igual.
                </p>
              </div>

              {/* Barra de Progresso Circular/Linear */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl p-3 w-full md:w-60 text-center">
                <div className="text-[11px] text-slate-300 uppercase font-semibold tracking-wider">
                  Progresso de Domínio
                </div>
                <div className="text-2xl font-black text-maker-accent mt-0.5 font-mono">
                  {Math.round((manuaisConcluidos.length / MANUAIS_ESTUDOS.length) * 100)}%
                </div>
                <div className="w-full bg-slate-700 h-2 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-maker-primary h-full transition-all duration-500"
                    style={{
                      width: `${(manuaisConcluidos.length / MANUAIS_ESTUDOS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Filtros e Busca */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'todos', label: 'Todos os Manuais' },
                { id: 'engenharia', label: 'SEF/SC & SAT' },
                { id: 'sci-unico', label: 'SCI Único & Bancos' },
                { id: 'rotina-fiscal', label: 'Calendário Fiscal SC' },
                { id: 'objecoes', label: 'Matriz de Objeções' },
                { id: 'vendas', label: 'Roteiro 15 Minutos' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategoriaFiltro(cat.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all min-h-[38px] ${
                    categoriaFiltro === cat.id
                      ? 'bg-maker-primary text-white shadow-sm'
                      : 'bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar conceitos (ex: A1, 03:00, SCI, DAS)..."
                value={buscaEstudos}
                onChange={e => setBuscaEstudos(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkCard text-slate-900 dark:text-white placeholder:text-slate-400 min-h-[38px]"
              />
            </div>
          </div>

          {/* Lista de Manuais (Acordeom Interativo com Download em Markdown) */}
          <div className="space-y-4">
            {manuaisFiltrados.map(manual => {
              const estaAberto = manualAbertoId === manual.id;
              const estaConcluido = manuaisConcluidos.includes(manual.id);

              return (
                <div
                  key={manual.id}
                  className={`bg-white dark:bg-maker-darkCard border rounded-[14px] transition-all overflow-hidden ${
                    estaConcluido
                      ? 'border-emerald-300 dark:border-emerald-800/60 shadow-sm'
                      : 'border-maker-border dark:border-maker-darkBorder shadow-sm'
                  }`}
                >
                  {/* Cabeçalho do Card */}
                  <div
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    onClick={() => setManualAbertoId(estaAberto ? null : manual.id)}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-extrabold px-2 py-0.5 rounded bg-maker-primary/10 text-maker-primary">
                          {manual.numero}
                        </span>
                        <Badge
                          variant={
                            manual.categoria === 'engenharia'
                              ? 'primary'
                              : manual.categoria === 'sci-unico'
                              ? 'warning'
                              : manual.categoria === 'rotina-fiscal'
                              ? 'danger'
                              : manual.categoria === 'objecoes'
                              ? 'neutral'
                              : 'success'
                          }
                          size="sm"
                        >
                          {manual.categoria.toUpperCase()}
                        </Badge>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {manual.tempoLeitura} de leitura
                        </span>
                        {estaConcluido && (
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Estudado & Dominado
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {manual.titulo}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {manual.subtitulo}
                      </p>
                    </div>

                    {/* Botões de Ação Rápida */}
                    <div
                      className="flex items-center gap-2 self-start md:self-auto"
                      onClick={e => e.stopPropagation()}
                    >
                      {/* Checkbox de Estudado */}
                      <button
                        onClick={() => toggleManualConcluido(manual.id)}
                        className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-xl border flex items-center gap-1.5 transition-all ${
                          estaConcluido
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200'
                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-maker-border dark:border-maker-darkBorder hover:bg-slate-50'
                        }`}
                        title="Marcar como Estudado"
                      >
                        {estaConcluido ? (
                          <>
                            <CheckSquare className="w-4 h-4 text-emerald-600" /> Dominado
                          </>
                        ) : (
                          <>
                            <Square className="w-4 h-4 text-slate-400" /> Marcar Estudado
                          </>
                        )}
                      </button>

                      {/* Download .MD */}
                      <button
                        onClick={() => handleBaixarManualMd(manual)}
                        className="min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 flex items-center gap-1.5"
                        title="Baixar Manual completo em Markdown para ler no Obsidian / VS Code ou offline"
                      >
                        <Download className="w-4 h-4 text-slate-500" /> Baixar .md
                      </button>

                      {/* Indicador de Expandir */}
                      <button
                        onClick={() => setManualAbertoId(estaAberto ? null : manual.id)}
                        className="w-10 h-10 rounded-xl border border-maker-border dark:border-maker-darkBorder flex items-center justify-center text-slate-500 hover:bg-slate-50"
                      >
                        {estaAberto ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Conteúdo Expandido do Manual */}
                  {estaAberto && (
                    <div className="p-6 border-t border-maker-border dark:border-maker-darkBorder bg-slate-50/40 dark:bg-slate-900/40 space-y-6">
                      {/* Resumo */}
                      <div className="bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 rounded-xl p-4 text-xs text-blue-900 dark:text-blue-200 leading-relaxed flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-bold block mb-1">Resumo do Módulo:</strong>
                          {manual.resumo}
                        </div>
                      </div>

                      {/* Tópicos */}
                      <div className="space-y-5">
                        {manual.topicos.map((topico, idx) => (
                          <div
                            key={idx}
                            className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-xl p-5 space-y-3 shadow-xs"
                          >
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-maker-primary" /> {topico.titulo}
                            </h4>

                            <div className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                              {topico.conteudo}
                            </div>

                            {/* Destaques em Bullet Points */}
                            {topico.destaques && topico.destaques.length > 0 && (
                              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                                  Destaques & Boas Práticas:
                                </span>
                                <ul className="space-y-1.5">
                                  {topico.destaques.map((d, dIdx) => (
                                    <li key={dIdx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-maker-primary mt-1.5 shrink-0" />
                                      <span>{d}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Alerta / Atenção */}
                            {topico.alerta && (
                              <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 rounded-lg text-xs text-amber-900 dark:text-amber-300 flex items-start gap-2">
                                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                <div>{topico.alerta}</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Conclusões-Chave */}
                      <div className="bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/50 rounded-xl p-5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-2 mb-3">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Conclusões-Chave para o Titular Maurício:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {manual.conclusoesChave.map((c, cIdx) => (
                            <div
                              key={cIdx}
                              className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-emerald-200/60 dark:border-emerald-900/40 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{c}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA 2: TURMAS & ALUNOS CONTÁBEIS (ORIGINAL PRESERVADA) */}
      {/* ========================================================================= */}
      {abaAtiva === 'turmas' && (
        <div className="space-y-6">
          {/* Seletor de Turma */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-xl p-4">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Gestão de Capacitação & Emissão de Certificados
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Selecione a turma de treinamento ministrada para escritórios contábeis clientes.
              </p>
            </div>

            {treinamentos.length > 0 && (
              <select
                value={turmaAtual?.id}
                onChange={e => {
                  const t = treinamentos.find(item => item.id === e.target.value);
                  if (t) setTurmaSelecionada(t);
                }}
                className="px-3 py-2 text-xs font-bold rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkCard text-slate-800 dark:text-white min-h-[44px]"
              >
                {treinamentos.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.tema}
                  </option>
                ))}
              </select>
            )}
          </div>

          {!turmaAtual ? (
            <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[12px] p-12 text-center shadow-sm">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4 text-slate-400">
                <GraduationCap className="w-8 h-8 text-maker-primary" />
              </div>
              <h2 className="text-base font-bold text-slate-800 dark:text-white">
                Nenhuma turma de treinamento agendada
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-2">
                Quando um escritório contábil contratar capacitação técnica ou implantação do <strong>MakerPixel Contábil</strong>, o controle de presença e certificados oficiais de conclusão aparecerão aqui.
              </p>
            </div>
          ) : (
            <div className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[12px] p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-4 border-b border-maker-border dark:border-maker-darkBorder">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="primary" size="sm">
                      {turmaAtual.modalidade}
                    </Badge>
                    <Badge variant="neutral" size="sm">
                      {turmaAtual.tipo === 'CONTRATO' ? 'Incluso no Contrato' : 'Turma Avulsa'}
                    </Badge>
                  </div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                    {turmaAtual.tema}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Cliente: {clienteTurma?.nomeFantasia || 'Turma Aberta'} • {clienteTurma?.cidade}/{clienteTurma?.uf}
                  </p>
                </div>

                <div className="text-right text-xs space-y-1">
                  <span className="text-slate-500 block">
                    <Calendar className="w-3.5 h-3.5 inline mr-1 text-slate-400" />
                    {formatarDataHora(turmaAtual.dataHora)}
                  </span>
                  <span className="text-slate-500 block">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-slate-400" /> Carga Horária: {turmaAtual.cargaHorariaHoras}h
                  </span>
                </div>
              </div>

              {/* Tabela de Alunos / Presença e Emissão de Certificados */}
              <div className="mt-5 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Controle de Frequência & Alunos Inscritos
                  </h3>
                  <span className="text-xs text-slate-500 font-semibold">
                    Regra: Certificado liberado apenas com &gt;= 75% de presença
                  </span>
                </div>

                <div className="border border-maker-border dark:border-maker-darkBorder rounded-xl overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-500 font-semibold text-[11px] border-b border-maker-border dark:border-maker-darkBorder">
                        <th className="py-3 px-4">Nome do Aluno</th>
                        <th className="py-3 px-4">CPF / Documento</th>
                        <th className="py-3 px-4">E-mail</th>
                        <th className="py-3 px-4">Frequência (%)</th>
                        <th className="py-3 px-4 text-right">Certificado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-maker-border dark:divide-maker-darkBorder">
                      {turmaAtual.alunos.map(aluno => {
                        const atendeRequisito = aluno.percentualPresenca >= 75;

                        return (
                          <tr key={aluno.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                            <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                              {aluno.nome}
                            </td>
                            <td className="py-3 px-4 text-slate-500 font-mono">{aluno.cpf}</td>
                            <td className="py-3 px-4 text-slate-500">{aluno.email}</td>

                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2">
                                <input
                                  type="range"
                                  min="0"
                                  max="100"
                                  step="5"
                                  value={aluno.percentualPresenca}
                                  onChange={e =>
                                    atualizarPresencaAluno(
                                      turmaAtual.id,
                                      aluno.id,
                                      Number(e.target.value)
                                    )
                                  }
                                  className="w-24 accent-maker-primary"
                                />
                                <span
                                  className={`font-bold font-mono ${
                                    atendeRequisito
                                      ? 'text-maker-success'
                                      : 'text-maker-danger'
                                  }`}
                                >
                                  {aluno.percentualPresenca}%
                                </span>
                              </div>
                            </td>

                            <td className="py-3 px-4 text-right">
                              {atendeRequisito ? (
                                <button
                                  onClick={() => handleEmitirCertificado(aluno)}
                                  className="px-3 py-1.5 rounded-lg bg-maker-primary hover:bg-maker-primaryHover text-white text-[11px] font-bold flex items-center gap-1.5 ml-auto shadow-sm"
                                >
                                  <Award className="w-3.5 h-3.5" />
                                  {aluno.certificadoEmitido ? 'Visualizar Certificado' : 'Emitir Certificado'}
                                </button>
                              ) : (
                                <span className="text-[11px] text-slate-400 italic">
                                  Abaixo de 75% (Bloqueado)
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODAL DE CERTIFICADO OFICIAL MAKERPIXEL */}
      {alunoCertificado && (
        <Modal
          isOpen={Boolean(alunoCertificado)}
          onClose={() => setAlunoCertificado(null)}
          title="Certificado Oficial MakerPixel"
          subtitle="Documento com autenticação e assinatura dos instrutores"
          maxWidth="xl"
        >
          <div className="space-y-4">
            <div className="relative p-8 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-blue-50/40 border-4 border-double border-maker-primary/40 shadow-xl text-center space-y-4 text-slate-800">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <MakerPixelLogo />
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  CÓDIGO: {alunoCertificado.aluno.codigoValidacao || 'MP-CERT-2026-7890'}
                </span>
              </div>

              <div className="space-y-2 py-4">
                <span className="text-xs uppercase font-extrabold tracking-widest text-maker-primary block">
                  CERTIFICADO DE CAPACITAÇÃO PROFISSIONAL
                </span>
                <p className="text-xs text-slate-500">Certificamos com louvor que</p>
                <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight font-serif">
                  {alunoCertificado.aluno.nome}
                </h3>
                <p className="text-xs text-slate-500">
                  portador(a) do documento CPF nº {alunoCertificado.aluno.cpf}, concluiu com êxito o treinamento
                </p>
                <h4 className="text-base font-bold text-slate-800 max-w-lg mx-auto">
                  "{alunoCertificado.turma.tema}"
                </h4>
                <p className="text-xs text-slate-500">
                  com carga horária de {alunoCertificado.turma.cargaHorariaHoras} horas e frequência de{' '}
                  <strong className="text-maker-success">
                    {alunoCertificado.aluno.percentualPresenca}%
                  </strong>
                  .
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200 flex justify-center text-xs text-slate-600">
                <div className="text-center">
                  <div className="w-48 h-0.5 bg-slate-300 mx-auto mb-1" />
                  <p className="font-bold">Maurício G. Oliveira</p>
                  <p className="text-[10px] text-slate-400">Diretor & Titular Único • MakerPixel</p>
                </div>
              </div>

              <div className="pt-2 text-[10px] text-slate-400">
                Tubarão/SC • Emitido em {formatarData(new Date())}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setAlunoCertificado(null)}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-xl text-slate-600 hover:bg-slate-100"
              >
                Fechar
              </button>
              <button
                onClick={() => window.print()}
                className="min-h-[44px] px-5 py-2 text-xs font-bold rounded-xl bg-maker-primary text-white flex items-center gap-2 shadow-sm"
              >
                <Printer className="w-4 h-4" /> Imprimir Certificado
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default TreinamentosPage;
