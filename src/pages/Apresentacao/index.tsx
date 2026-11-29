import React, { useState } from 'react';
import {
  Sparkles,
  ExternalLink,
  Download,
  Copy,
  Check,
  Search,
  MessageCircle,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Layers,
  HelpCircle,
  Clock,
  Send,
  X,
  Play,
  Share2,
} from 'lucide-react';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import {
  MATERIAIS_COMERCIAIS,
  SLIDES_APRESENTACAO,
  MaterialComercial,
  SlideApresentacao,
} from './dadosApresentacao';

export const ApresentacaoPage: React.FC = () => {
  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState<string>('todos');
  const [copiadoId, setCopiadoId] = useState<string | null>(null);

  // Lightbox de Imagens / Carrossel
  const [materialLightbox, setMaterialLightbox] = useState<MaterialComercial | null>(null);
  const [slideCarrosselIndex, setSlideCarrosselIndex] = useState<number>(0);

  // Modo Pitch Deck Interativo (15 minutos)
  const [pitchModalAberto, setPitchModalAberto] = useState(false);
  const [pitchSlideAtual, setPitchSlideAtual] = useState(0);

  // Filtro de materiais
  const materiaisFiltrados = MATERIAIS_COMERCIAIS.filter(item => {
    const matchesCat = categoriaAtiva === 'todos' || item.categoria === categoriaAtiva;
    const q = busca.toLowerCase().trim();
    const matchesBusca =
      !q ||
      item.titulo.toLowerCase().includes(q) ||
      item.subtitulo.toLowerCase().includes(q) ||
      item.descricao.toLowerCase().includes(q) ||
      item.tags.some(t => t.toLowerCase().includes(q));
    return matchesCat && matchesBusca;
  });

  const contagemPorCategoria: Record<string, number> = {
    todos: MATERIAIS_COMERCIAIS.length,
    mockups: MATERIAIS_COMERCIAIS.filter(m => m.categoria === 'mockups').length,
    carrossel: MATERIAIS_COMERCIAIS.filter(m => m.categoria === 'carrossel').length,
    dor: MATERIAIS_COMERCIAIS.filter(m => m.categoria === 'dor').length,
    reforma: MATERIAIS_COMERCIAIS.filter(m => m.categoria === 'reforma').length,
    stories: MATERIAIS_COMERCIAIS.filter(m => m.categoria === 'stories').length,
  };

  const copiarTextoWhatsApp = (id: string, texto: string) => {
    navigator.clipboard.writeText(texto);
    setCopiadoId(id);
    setTimeout(() => {
      setCopiadoId(null);
    }, 2500);
  };

  const baixarImagem = (url: string, nomeArquivo?: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = nomeArquivo || url.split('/').pop() || 'makerpixel-arte.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const abrirLightbox = (material: MaterialComercial, slideIndex = 0) => {
    setMaterialLightbox(material);
    setSlideCarrosselIndex(slideIndex);
  };

  return (
    <div className="space-y-6">
      {/* Header com Banner e Ações Rápidas */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-maker-primary" /> Apresentação Comercial & Kit de Prospecção
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Artes oficiais em alta resolução, mockups do software e copys prontas para envio imediato aos escritórios contábeis de Santa Catarina.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => {
              setPitchSlideAtual(0);
              setPitchModalAberto(true);
            }}
            className="min-h-[44px] px-4 py-2 text-xs font-bold rounded-xl bg-maker-primary hover:bg-maker-primaryHover text-white flex items-center gap-2 shadow-sm transition-all"
          >
            <Play className="w-4 h-4 fill-current" /> Apresentação Interativa (Roteiro 15 Min)
          </button>

          <a
            href="https://www.makerpixeltech.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 text-xs font-semibold rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkCard text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center gap-2 transition-all"
          >
            <ExternalLink className="w-4 h-4 text-slate-400" /> Acessar Portal Oficial
          </a>
        </div>
      </div>

      {/* Banner de Destaque / Estatísticas */}
      <div className="bg-gradient-to-r from-[#0E1726] to-[#1E293B] text-white rounded-[16px] p-6 shadow-md border border-slate-700/50">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded-full">
                Kit de Fechamento de Contratos
              </span>
              <span className="text-xs text-slate-300">• 30 Artes Oficiais Sincronizadas</span>
            </div>
            <h2 className="text-lg font-extrabold tracking-tight">
              Prospecção Consultiva com Material Visual de Alto Impacto
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Ao abordar o titular do escritório contábil pelo WhatsApp ou após uma ligação de qualificação, envie a imagem da tela do sistema junto com o texto correspondente. Isso gera credibilidade imediata e elimina a desconfiança de que o sistema é apenas uma ideia.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-3 shrink-0">
            <div className="text-center px-2">
              <span className="block text-2xl font-black text-maker-accent font-mono">30</span>
              <span className="text-[10px] text-slate-300 uppercase tracking-wider">Artes Prontas</span>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center px-2">
              <span className="block text-2xl font-black text-emerald-400 font-mono">1-Click</span>
              <span className="text-[10px] text-slate-300 uppercase tracking-wider">Cópia WhatsApp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de Filtros e Busca */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'todos', label: 'Todos' },
            { id: 'mockups', label: 'Mockups do Sistema' },
            { id: 'carrossel', label: 'Carrosséis Didáticos' },
            { id: 'dor', label: 'Dores de Fechamento' },
            { id: 'reforma', label: 'Reforma Tributária' },
            { id: 'stories', label: 'Stories Verticais' },
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategoriaAtiva(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all min-h-[38px] flex items-center gap-1.5 ${
                categoriaAtiva === cat.id
                  ? 'bg-maker-primary text-white shadow-sm'
                  : 'bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  categoriaAtiva === cat.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}
              >
                {contagemPorCategoria[cat.id] || 0}
              </span>
            </button>
          ))}
        </div>

        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por título, tag ou assunto..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-maker-darkCard text-slate-900 dark:text-white placeholder:text-slate-400 min-h-[38px]"
          />
        </div>
      </div>

      {/* Grid de Materiais Comerciais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materiaisFiltrados.map(material => {
          const isCopiado = copiadoId === material.id;
          const temCarrossel = Boolean(material.imagensCarrossel && material.imagensCarrossel.length > 0);

          return (
            <div
              key={material.id}
              className="bg-white dark:bg-maker-darkCard border border-maker-border dark:border-maker-darkBorder rounded-[14px] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group"
            >
              {/* Thumbnail com Overlay de Visualização */}
              <div
                className="relative aspect-square sm:aspect-video bg-slate-900 overflow-hidden cursor-pointer flex items-center justify-center group-hover:brightness-95 transition-all"
                onClick={() => abrirLightbox(material, 0)}
              >
                <img
                  src={material.imagemUrl}
                  alt={material.titulo}
                  className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Badge de Carrossel */}
                {temCarrossel && (
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-white/20">
                    <Layers className="w-3 h-3 text-maker-accent" /> {material.imagensCarrossel?.length} Lâminas
                  </span>
                )}

                {/* Botão de Zoom Hover */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3 py-1.5 rounded-xl bg-white/90 text-slate-900 text-xs font-bold flex items-center gap-1.5 shadow-lg">
                    <Maximize2 className="w-3.5 h-3.5" /> Ampliar Arte
                  </span>
                </div>
              </div>

              {/* Corpo do Card */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge
                      variant={
                        material.categoria === 'mockups'
                          ? 'primary'
                          : material.categoria === 'carrossel'
                          ? 'warning'
                          : material.categoria === 'dor'
                          ? 'danger'
                          : material.categoria === 'reforma'
                          ? 'neutral'
                          : 'success'
                      }
                      size="sm"
                    >
                      {material.categoria.toUpperCase()}
                    </Badge>
                    {material.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[10px] text-slate-400 font-mono">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {material.titulo}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {material.descricao}
                  </p>
                </div>

                {/* Caixa de Texto do WhatsApp com Botão Copiar */}
                <div className="space-y-2 pt-2 border-t border-maker-border dark:border-maker-darkBorder">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-500" /> Pitch para WhatsApp:
                    </span>
                    {isCopiado && (
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Copiado!
                      </span>
                    )}
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-maker-border dark:border-maker-darkBorder text-xs text-slate-700 dark:text-slate-300 font-sans italic line-clamp-3 select-all">
                    "{material.textoWhatsApp}"
                  </div>

                  {/* Botões de Ação */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => copiarTextoWhatsApp(material.id, material.textoWhatsApp)}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-xl border flex items-center justify-center gap-1.5 transition-all ${
                        isCopiado
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-maker-border dark:border-maker-darkBorder bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {isCopiado ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-400" /> Copiar Pitch
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => baixarImagem(material.imagemUrl, `${material.id}.png`)}
                      className="min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-xl border border-maker-border dark:border-maker-darkBorder bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Download className="w-3.5 h-3.5 text-slate-400" /> Baixar Arte
                    </button>
                  </div>

                  {/* Ação Direta WhatsApp Web */}
                  <a
                    href={`https://web.whatsapp.com/send?text=${encodeURIComponent(
                      `${material.textoWhatsApp}\n\nConheça mais: https://www.makerpixeltech.com.br`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[38px] px-3 py-1.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-1.5 shadow-xs transition-all"
                  >
                    <Send className="w-3.5 h-3.5" /> Abrir no WhatsApp Web
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: LIGHTBOX DE IMAGENS E CARROSSÉIS */}
      {/* ========================================================================= */}
      {materialLightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative max-w-4xl w-full bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header do Lightbox */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between text-white">
              <div>
                <h3 className="text-sm font-bold">{materialLightbox.titulo}</h3>
                <p className="text-xs text-slate-400">{materialLightbox.subtitulo}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    baixarImagem(
                      materialLightbox.imagensCarrossel
                        ? materialLightbox.imagensCarrossel[slideCarrosselIndex]
                        : materialLightbox.imagemUrl
                    )
                  }
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-white flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Baixar Imagem
                </button>
                <button
                  onClick={() => setMaterialLightbox(null)}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Imagem Ampliada */}
            <div className="relative flex-1 bg-black flex items-center justify-center p-4 min-h-[350px]">
              <img
                src={
                  materialLightbox.imagensCarrossel
                    ? materialLightbox.imagensCarrossel[slideCarrosselIndex]
                    : materialLightbox.imagemUrl
                }
                alt={materialLightbox.titulo}
                className="max-h-[60vh] max-w-full object-contain"
              />

              {/* Controles de Navegação de Carrossel */}
              {materialLightbox.imagensCarrossel && materialLightbox.imagensCarrossel.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setSlideCarrosselIndex(prev =>
                        prev > 0 ? prev - 1 : materialLightbox.imagensCarrossel!.length - 1
                      )
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white flex items-center justify-center shadow-lg backdrop-blur-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setSlideCarrosselIndex(prev =>
                        prev < materialLightbox.imagensCarrossel!.length - 1 ? prev + 1 : 0
                      )
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white flex items-center justify-center shadow-lg backdrop-blur-sm"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Indicadores de Slide */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-full border border-white/10">
                    {materialLightbox.imagensCarrossel.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSlideCarrosselIndex(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          slideCarrosselIndex === idx ? 'bg-maker-accent scale-125' : 'bg-slate-600'
                        }`}
                      />
                    ))}
                    <span className="text-[10px] text-slate-300 ml-1.5 font-mono">
                      {slideCarrosselIndex + 1} / {materialLightbox.imagensCarrossel.length}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Rodapé com Copy */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/90 text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="line-clamp-2 max-w-xl text-slate-300 italic">
                "{materialLightbox.textoWhatsApp}"
              </p>
              <button
                onClick={() => copiarTextoWhatsApp(materialLightbox.id, materialLightbox.textoWhatsApp)}
                className="px-4 py-2 rounded-xl bg-maker-primary text-white font-bold flex items-center gap-1.5 shrink-0"
              >
                <Copy className="w-3.5 h-3.5" /> Copiar Texto WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: APRESENTAÇÃO INTERATIVA (ROTEIRO 15 MINUTOS) */}
      {/* ========================================================================= */}
      {pitchModalAberto && (
        <Modal
          isOpen={pitchModalAberto}
          onClose={() => setPitchModalAberto(false)}
          title="Roteiro de Demonstração Comercial (15 Minutos Cronometrados)"
          subtitle="Apresente estes 5 slides para o titular do escritório contábil pelo Google Meet ou presencialmente"
          maxWidth="2xl"
        >
          {(() => {
            const slide = SLIDES_APRESENTACAO[pitchSlideAtual];

            return (
              <div className="space-y-6">
                {/* Cabeçalho do Slide com Indicador de Tempo */}
                <div className="flex items-center justify-between border-b border-maker-border dark:border-maker-darkBorder pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-lg bg-maker-primary text-white">
                      SLIDE {slide.numero} DE {SLIDES_APRESENTACAO.length}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {slide.titulo}
                    </h3>
                  </div>

                  <span className="text-xs font-bold text-maker-accent bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full flex items-center gap-1.5 font-mono">
                    <Clock className="w-3.5 h-3.5" /> Tempo: {slide.tempoSugerido}
                  </span>
                </div>

                {/* Conteúdo do Slide: Imagem + Script */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  {/* Visual do Slide */}
                  <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 p-2 flex items-center justify-center aspect-video shadow-inner">
                    <img
                      src={slide.imagemUrl}
                      alt={slide.titulo}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Roteiro e Argumentos para o Maurício */}
                  <div className="space-y-4">
                    {/* Ponto-Chave */}
                    <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 rounded-xl p-3.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-maker-primary dark:text-blue-300 block mb-1">
                        🎯 Ponto-Chave do Slide:
                      </span>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {slide.pontoChave}
                      </p>
                    </div>

                    {/* O Que Falar */}
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                        🗣️ O Que Falar (Script Pronto):
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-maker-border dark:border-maker-darkBorder leading-relaxed italic">
                        "{slide.roteiroFala}"
                      </p>
                    </div>

                    {/* Pergunta-Gatilho */}
                    <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 rounded-xl p-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 block mb-1">
                        ❓ Pergunta-Gatilho para o Contador:
                      </span>
                      <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                        {slide.perguntaGatilho}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Controles de Navegação */}
                <div className="flex items-center justify-between border-t border-maker-border dark:border-maker-darkBorder pt-4">
                  <button
                    disabled={pitchSlideAtual === 0}
                    onClick={() => setPitchSlideAtual(prev => Math.max(0, prev - 1))}
                    className="min-h-[44px] px-4 py-2 text-xs font-bold rounded-xl border border-maker-border dark:border-maker-darkBorder text-slate-700 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1.5"
                  >
                    <ChevronLeft className="w-4 h-4" /> Slide Anterior
                  </button>

                  <div className="flex items-center gap-2">
                    {SLIDES_APRESENTACAO.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setPitchSlideAtual(idx)}
                        className={`w-3 h-3 rounded-full transition-all ${
                          pitchSlideAtual === idx
                            ? 'bg-maker-primary scale-125'
                            : 'bg-slate-300 dark:bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>

                  {pitchSlideAtual < SLIDES_APRESENTACAO.length - 1 ? (
                    <button
                      onClick={() => setPitchSlideAtual(prev => prev + 1)}
                      className="min-h-[44px] px-5 py-2 text-xs font-bold rounded-xl bg-maker-primary hover:bg-maker-primaryHover text-white flex items-center gap-1.5 shadow-sm"
                    >
                      Próximo Slide <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setPitchModalAberto(false)}
                      className="min-h-[44px] px-5 py-2 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5 shadow-sm"
                    >
                      Concluir Demonstração <Check className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </Modal>
      )}
    </div>
  );
};

export default ApresentacaoPage;
