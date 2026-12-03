import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Unlock,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Laptop,
  Wifi,
  Server,
  Globe,
  Eye,
  EyeOff,
  Layers,
  Baby,
  GraduationCap,
  ArrowRight,
  Info
} from 'lucide-react';
import {
  NETWORK_NODES,
  PACKET_LAYERS,
  TRAFFIC_SCENARIOS,
  ScenarioId,
  WindowTabId
} from '../data/networkData';

interface NetworkSimulatorViewProps {
  vpnEnabled: boolean;
  setVpnEnabled: (v: boolean) => void;
  onNavigateTab: (tab: WindowTabId) => void;
}

export const NetworkSimulatorView: React.FC<NetworkSimulatorViewProps> = ({
  vpnEnabled,
  setVpnEnabled,
  onNavigateTab
}) => {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('wiki_article');
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isHttpLegacy, setIsHttpLegacy] = useState<boolean>(false);
  const [explainLevel, setExplainLevel] = useState<'both' | 'child' | 'adult'>('both');
  const [selectedLayerId, setSelectedLayerId] = useState<string>('dns_sni_layer');
  const [mobileInspectorTab, setMobileInspectorTab] = useState<'sniffer' | 'node' | 'matryoshka'>('sniffer');

  const scenario = TRAFFIC_SCENARIOS[scenarioId];
  const currentNode = NETWORK_NODES[activeStep];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (!vpnEnabled && prev === 2) {
          return 4;
        }
        return (prev + 1) % NETWORK_NODES.length;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, vpnEnabled]);

  const handleStepForward = () => {
    setIsAutoPlaying(false);
    setActiveStep((prev) => {
      if (!vpnEnabled && prev === 2) return 4;
      return (prev + 1) % NETWORK_NODES.length;
    });
  };

  const handleStepBack = () => {
    setIsAutoPlaying(false);
    setActiveStep((prev) => {
      if (!vpnEnabled && prev === 4) return 2;
      return (prev - 1 + NETWORK_NODES.length) % NETWORK_NODES.length;
    });
  };

  const getNodeIcon = (index: number, small = false) => {
    const cls = small ? 'w-4 h-4' : 'w-5 h-5';
    switch (index) {
      case 0:
        return <Laptop className={cls} />;
      case 1:
        return <Wifi className={cls} />;
      case 2:
        return <Server className={cls} />;
      case 3:
        return <ShieldCheck className={cls} />;
      default:
        return <Globe className={cls} />;
    }
  };

  const mobileShortNodes = [
    { num: '1', title: 'Ноутбук', sub: 'Клиент' },
    { num: '2', title: 'Wi-Fi', sub: 'ФСБ-сниффер' },
    { num: '3', title: 'Провайдер', sub: 'ТСПУ/DPI' },
    { num: '4', title: 'VPN-узел', sub: 'Туннель' },
    { num: '5', title: 'Сайт', sub: 'Сервер' }
  ];

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 1. DIAGRAM STAGE FIRST (Immediately visible above the fold on mobile & desktop!) */}
      <div className="bg-white border border-[#b8cce4] rounded p-2.5 sm:p-4 md:p-5 shadow-xs relative overflow-hidden">
        {/* Compact Top Control Strip inside the Stage */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pb-3 mb-3 border-b border-[#dbe7f4]">
          {/* Primary VPN Switch + Protocol Mode */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !vpnEnabled;
                setVpnEnabled(next);
                if (next) {
                  setIsHttpLegacy(false);
                } else if (activeStep === 3) {
                  setActiveStep(1);
                }
              }}
              className={`flex-1 sm:flex-none px-3.5 py-2 min-h-[42px] rounded font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer ${
                vpnEnabled ? 'win7-btn-emerald' : 'win7-btn-primary'
              }`}
            >
              {vpnEnabled ? (
                <>
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>VPN: ВКЛЮЧЕН (Туннель WireGuard)</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>VPN: ВЫКЛ — Включить защиту</span>
                </>
              )}
            </button>

            <div className="flex items-center bg-[#e8f0f9] p-0.5 rounded border border-[#b5c9df]">
              <button
                type="button"
                onClick={() => setIsHttpLegacy(false)}
                className={`px-2.5 py-1.5 min-h-[36px] text-[11px] sm:text-xs font-semibold rounded cursor-pointer transition-colors ${
                  !isHttpLegacy
                    ? 'bg-white text-[#0c4a6e] shadow-xs border border-[#96b5d6]'
                    : 'text-slate-600'
                }`}
              >
                HTTPS (TLS 1.3)
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsHttpLegacy(true);
                  setVpnEnabled(false);
                }}
                className={`px-2.5 py-1.5 min-h-[36px] text-[11px] sm:text-xs font-semibold rounded cursor-pointer transition-colors ${
                  isHttpLegacy
                    ? 'bg-[#fee2e2] text-[#991b1b] shadow-xs border border-[#f87171]'
                    : 'text-slate-600'
                }`}
              >
                Старый HTTP
              </button>
            </div>
          </div>

          {/* Scenario Pills: 3-column grid on mobile so zero clipping occurs */}
          <div className="grid grid-cols-3 sm:flex items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-500 shrink-0 hidden sm:inline">
              Пример:
            </span>
            {(Object.keys(TRAFFIC_SCENARIOS) as ScenarioId[]).map((id) => {
              const item = TRAFFIC_SCENARIOS[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setScenarioId(id)}
                  className={`px-2 sm:px-2.5 py-1.5 min-h-[36px] text-[11px] sm:text-xs font-semibold rounded cursor-pointer text-center truncate ${
                    scenarioId === id ? 'win7-btn-primary' : 'win7-btn'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Banner */}
        <div className="mb-2.5">
          {vpnEnabled ? (
            <div className="px-2.5 py-1.5 rounded bg-gradient-to-r from-emerald-900 via-teal-800 to-emerald-900 text-white border border-emerald-400/70 flex flex-wrap items-center justify-between gap-1 text-xs">
              <div className="flex items-center gap-1.5 font-semibold">
                <Lock className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                <span>Труба VPN активна (Узлы 1→4 скрыты от сниффера и провайдера)</span>
              </div>
              <span className="font-mono text-[10px] sm:text-[11px] text-emerald-200">
                185.220.101.44:51820 · ChaCha20
              </span>
            </div>
          ) : isHttpLegacy ? (
            <div className="px-2.5 py-1.5 rounded bg-red-50 border border-red-300 text-red-900 flex items-center gap-1.5 text-xs font-semibold">
              <Unlock className="w-3.5 h-3.5 text-red-700 shrink-0" />
              <span>Опасный старый HTTP без TLS: перехватчик в Wi-Fi читает весь текст и пароли!</span>
            </div>
          ) : (
            <div className="px-2.5 py-1.5 rounded bg-amber-50 border border-amber-300 text-amber-950 flex items-center gap-1.5 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>Обычный HTTPS без VPN: данные в сейфе TLS 1.3, но домен ({scenario.domain}) виден!</span>
            </div>
          )}
        </div>

        {/* MOBILE 5-NODE INTERACTIVE PIPELINE (< md) — Zero Truncated Words! */}
        <div className="md:hidden">
          <div className="grid grid-cols-5 gap-1">
            {mobileShortNodes.map((mNode, idx) => {
              const isActive = activeStep === idx;
              const isBypassedVpnNode = !vpnEnabled && idx === 3;
              const isInsideVpnTunnel = vpnEnabled && idx <= 3;

              return (
                <button
                  key={mNode.num}
                  type="button"
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActiveStep(idx);
                  }}
                  className={`py-2 px-0.5 rounded border flex flex-col items-center justify-between text-center cursor-pointer transition-all ${
                    isBypassedVpnNode
                      ? 'bg-slate-100 border-dashed border-slate-300 opacity-50'
                      : isActive
                      ? 'bg-[#e6f2ff] border-[#1d82e8] ring-2 ring-[#1d82e8]/40 shadow-xs'
                      : isInsideVpnTunnel
                      ? 'bg-emerald-50/90 border-emerald-400'
                      : 'bg-[#f8fafd] border-[#c5d7eb]'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded flex items-center justify-center mb-1 ${
                      isActive
                        ? 'bg-[#1d82e8] text-white'
                        : idx === 1
                        ? 'bg-amber-100 text-amber-900'
                        : isInsideVpnTunnel
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white text-[#153252] border border-[#b8cce4]'
                    }`}
                  >
                    {getNodeIcon(idx, true)}
                  </div>
                  <div className="text-[10px] font-bold text-[#0f2942] leading-none tracking-tight">
                    {mNode.title}
                  </div>
                  <div className="text-[9px] text-slate-500 leading-tight mt-0.5">
                    {isBypassedVpnNode ? 'Пропуск' : mNode.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compact Player Row right under the 5 nodes on mobile */}
          <div className="flex items-center justify-between gap-1.5 mt-2 pt-2 border-t border-[#e2ecf7]">
            <button
              type="button"
              onClick={handleStepBack}
              className="win7-btn px-2.5 py-1.5 min-h-[38px] rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" />
              <span>Шаг назад</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="win7-btn flex-1 py-1.5 min-h-[38px] rounded text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-700" />
                  <span>Пауза</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Авто-маршрут</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleStepForward}
              className="win7-btn px-2.5 py-1.5 min-h-[38px] rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>Дальше</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* DESKTOP 5-NODE GRID (>= md) */}
        <div className="hidden md:block">
          <div className="grid grid-cols-5 gap-3 relative">
            {NETWORK_NODES.map((node, idx) => {
              const isActive = activeStep === idx;
              const isBypassedVpnNode = !vpnEnabled && idx === 3;
              const isInsideVpnTunnel = vpnEnabled && idx <= 3;
              const isSnifferNode = idx === 1;

              return (
                <div
                  key={node.id}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setActiveStep(idx);
                  }}
                  className={`rounded p-3.5 border transition-all cursor-pointer relative flex flex-col justify-between ${
                    isBypassedVpnNode
                      ? 'bg-slate-100/70 border-dashed border-slate-300 opacity-60 hover:opacity-90'
                      : isActive
                      ? 'bg-[#e6f2ff] border-[#1d82e8] ring-2 ring-[#1d82e8]/30 shadow-sm'
                      : isInsideVpnTunnel
                      ? 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-500'
                      : 'bg-[#f8fafd] border-[#c5d7eb] hover:border-[#6fa3d8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-2">
                      <span
                        className={`p-1.5 rounded border ${
                          isActive
                            ? 'bg-[#1d82e8] text-white border-[#0c69c8]'
                            : isSnifferNode
                            ? 'bg-amber-100 text-amber-900 border-amber-300'
                            : 'bg-white text-[#153252] border-[#b8cce4]'
                        }`}
                      >
                        {getNodeIcon(idx)}
                      </span>

                      <span className="text-[11px] font-mono font-semibold text-slate-600">
                        {isBypassedVpnNode
                          ? 'Пропущен'
                          : isInsideVpnTunnel
                          ? 'Труба VPN'
                          : idx === 4
                          ? 'Финиш TLS'
                          : 'Прямой путь'}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#0f2942] leading-snug mb-1">
                      {node.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-2">
                      {node.subtitle}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 mt-2">
                    <div className="text-[11px] font-mono text-slate-700 truncate">
                      {node.ipLabel}
                    </div>
                    {isActive && (
                      <div className="mt-1.5 text-[11px] font-bold text-[#0954a6] flex items-center gap-1">
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        <span>Пакет сейчас здесь</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Player + Explanation Level Bar */}
          <div className="mt-3 pt-3 border-t border-[#dbe7f4] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleStepBack}
                className="win7-btn px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <SkipBack className="w-3.5 h-3.5" />
                <span>Назад</span>
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="win7-btn px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-amber-700" />
                    <span>Пауза</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Анимация маршрута</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleStepForward}
                className="win7-btn px-2.5 py-1.5 rounded text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Дальше</span>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 bg-[#e8f0f9] p-1 rounded border border-[#b5c9df]">
              <button
                type="button"
                onClick={() => setExplainLevel('both')}
                className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
                  explainLevel === 'both'
                    ? 'bg-white text-[#0c4a6e] shadow-xs border border-[#96b5d6]'
                    : 'text-slate-600'
                }`}
              >
                Метафора + Термины
              </button>
              <button
                type="button"
                onClick={() => setExplainLevel('child')}
                className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer flex items-center gap-1 ${
                  explainLevel === 'child'
                    ? 'bg-white text-[#0c4a6e] shadow-xs border border-[#96b5d6]'
                    : 'text-slate-600'
                }`}
              >
                <Baby className="w-3.5 h-3.5" />
                <span>Для ребёнка</span>
              </button>
              <button
                type="button"
                onClick={() => setExplainLevel('adult')}
                className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer flex items-center gap-1 ${
                  explainLevel === 'adult'
                    ? 'bg-white text-[#0c4a6e] shadow-xs border border-[#96b5d6]'
                    : 'text-slate-600'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Технический стек</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE SEGMENTED SWITCHER (< lg): Lets phone users switch between Sniffer, Node Info, and Packet Matryoshka right below the diagram without scrolling! */}
      <div className="lg:hidden bg-[#dfeefa] border border-[#9fc2e6] rounded p-1 grid grid-cols-3 gap-1">
        <button
          type="button"
          onClick={() => setMobileInspectorTab('sniffer')}
          className={`py-2 px-1.5 min-h-[40px] rounded text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
            mobileInspectorTab === 'sniffer'
              ? 'bg-white text-[#09386b] shadow-xs border border-[#7da8d6]'
              : 'text-slate-700'
          }`}
        >
          <Eye className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          <span>Что видит ФСБ</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileInspectorTab('node')}
          className={`py-2 px-1.5 min-h-[40px] rounded text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
            mobileInspectorTab === 'node'
              ? 'bg-white text-[#09386b] shadow-xs border border-[#7da8d6]'
              : 'text-slate-700'
          }`}
        >
          <Info className="w-3.5 h-3.5 text-[#0c69c8] shrink-0" />
          <span>Узел #{activeStep + 1}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileInspectorTab('matryoshka')}
          className={`py-2 px-1.5 min-h-[40px] rounded text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
            mobileInspectorTab === 'matryoshka'
              ? 'bg-white text-[#09386b] shadow-xs border border-[#7da8d6]'
              : 'text-slate-700'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span>Слои пакета</span>
        </button>
      </div>

      {/* ACTIVE NODE EXPLANATION (Always visible on Desktop lg:, visible when 'node' selected on Mobile) */}
      <div
        className={`${
          mobileInspectorTab === 'node' ? 'block' : 'hidden lg:block'
        } bg-white border border-[#b8cce4] rounded p-3.5 sm:p-4 shadow-xs`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wide text-[#0c4a6e]">
              {currentNode.title}
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-xs font-semibold text-slate-600">
              {currentNode.roleBadge}
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#0c4a6e]">
            {currentNode.ipLabel}
          </span>
        </div>

        <div
          className={`grid gap-3 ${
            explainLevel === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {(explainLevel === 'both' || explainLevel === 'child') && (
            <div className="bg-[#f4f9ff] border border-[#c8daee] rounded p-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0b5394] mb-1">
                <Baby className="w-4 h-4 shrink-0" />
                <span>Простыми словами (Метафора)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                {vpnEnabled
                  ? currentNode.childExplanationWithVpn
                  : currentNode.childExplanationNoVpn}
              </p>
            </div>
          )}

          {(explainLevel === 'both' || explainLevel === 'adult') && (
            <div className="bg-[#f4f9ff] border border-[#c8daee] rounded p-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0f2942] mb-1">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Взрослыми терминами (Протоколы)</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                {vpnEnabled
                  ? currentNode.adultExplanationWithVpn
                  : currentNode.adultExplanationNoVpn}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* TWO-COLUMN INSPECTOR ON DESKTOP / TAB-SELECTED ON MOBILE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        {/* Packet Encapsulation Matryoshka */}
        <div
          className={`${
            mobileInspectorTab === 'matryoshka' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-7 bg-white border border-[#b8cce4] rounded p-3.5 sm:p-5 shadow-xs flex-col justify-between min-w-0`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#0c69c8] shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-[#0f2942]">
                  Матрёшка пакета (Слои L3–L7)
                </h3>
              </div>
              <span className="text-xs text-slate-500">
                Нажмите на слой для разбора
              </span>
            </div>

            <div className="space-y-2.5">
              {PACKET_LAYERS.map((layer) => {
                const isSelected = selectedLayerId === layer.id;
                const status = vpnEnabled
                  ? layer.visibleToSnifferWithVpn
                  : layer.visibleToSnifferNoVpn;

                const isLayerActive = status !== 'not_present';

                return (
                  <div
                    key={layer.id}
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`rounded border p-3 transition-all cursor-pointer ${
                      !isLayerActive
                        ? 'bg-slate-50 border-dashed border-slate-300 opacity-65'
                        : isSelected
                        ? 'bg-[#eef6ff] border-[#1d82e8] ring-1 ring-[#1d82e8]/30'
                        : 'bg-[#fbfdff] border-[#c8daee] hover:border-[#7fb0e0]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-1.5">
                      <div className="text-xs">
                        <span className="font-mono font-bold text-[#0c4a6e]">
                          {layer.layerCode}
                        </span>
                        <span aria-hidden="true" className="text-slate-400 mx-1.5">·</span>
                        <span className="font-bold text-slate-900">
                          {explainLevel === 'child' ? layer.childTitle : layer.title}
                        </span>
                      </div>

                      <span
                        className={`self-start sm:self-auto text-[10px] sm:text-[11px] font-mono font-semibold px-2 py-0.5 rounded border shrink-0 ${
                          status === 'not_present'
                            ? 'bg-slate-100 text-slate-600 border-slate-300'
                            : status === 'hidden_inside_tunnel'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : status === 'encrypted'
                            ? isHttpLegacy && layer.id === 'tls_payload'
                              ? 'bg-red-50 text-red-800 border-red-300'
                              : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-amber-50 text-amber-900 border-amber-300'
                        }`}
                      >
                        {status === 'not_present'
                          ? 'ОТСУТСТВУЕТ (VPN ВЫКЛ)'
                          : status === 'hidden_inside_tunnel'
                          ? 'СКРЫТО В ТРУБЕ VPN'
                          : status === 'encrypted'
                          ? isHttpLegacy && layer.id === 'tls_payload'
                            ? 'ОТКРЫТЫЙ ТЕКСТ'
                            : 'ЗАШИФРОВАНО'
                          : 'ВИДНО СНИФФЕРУ'}
                      </span>
                    </div>

                    <div className="font-mono text-[11px] sm:text-xs bg-slate-900 text-slate-100 px-2.5 py-2 rounded mt-1.5 break-all leading-relaxed">
                      {vpnEnabled
                        ? layer.rawHeaderWithVpn(scenario)
                        : layer.rawHeaderNoVpn(scenario, isHttpLegacy)}
                    </div>

                    {isSelected && (
                      <div className="mt-2.5 pt-2.5 border-t border-[#cbe0f5] grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                        <div>
                          <span className="font-bold text-[#0b5394] block mb-0.5">
                            Аналогия для ребёнка:
                          </span>
                          <p className="text-slate-700 leading-relaxed">
                            {layer.childMetaphor}
                          </p>
                        </div>
                        <div>
                          <span className="font-bold text-[#0f2942] block mb-0.5">
                            По сетевому протоколу:
                          </span>
                          <p className="text-slate-700 leading-relaxed">
                            {layer.adultDefinition}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: What the FSB / Local Interceptor Sees */}
        <div
          className={`${
            mobileInspectorTab === 'sniffer' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-5 bg-white border border-[#b8cce4] rounded p-3.5 sm:p-5 shadow-xs flex-col justify-between min-w-0`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                {vpnEnabled ? (
                  <EyeOff className="w-5 h-5 text-emerald-700 shrink-0" />
                ) : (
                  <Eye className="w-5 h-5 text-amber-700 shrink-0" />
                )}
                <h3 className="text-sm sm:text-base font-bold text-[#0f2942]">
                  Экран перехватчика в том же Wi-Fi
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                Wireshark Capture
              </span>
            </div>

            <div className="bg-[#0d1926] text-slate-100 rounded border border-slate-700 p-3 font-mono text-[11px] sm:text-xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-400 border-b border-slate-800 pb-1">
                <span>IF: wlan0mon (Wi-Fi)</span>
                <span>SRC: 192.168.1.42</span>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded p-2">
                <div className="text-[11px] text-slate-400">
                  1. Прошлые и будущие сессии:
                </div>
                <div className="text-emerald-400 font-semibold mt-0.5 leading-snug">
                  [НЕДОСТУПНО: 0 пакетов] — Старые радиопакеты улетели, ключи сессий уничтожены (PFS / ECDHE).
                </div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded p-2">
                <div className="text-[11px] text-slate-400">
                  2. Домен сайта (DNS и TLS SNI):
                </div>
                {vpnEnabled ? (
                  <div className="text-emerald-400 font-semibold mt-0.5 leading-snug">
                    [СКРЫТО В VPN] — Виден только IP VPN-узла: 185.220.101.44 (UDP 51820).
                  </div>
                ) : (
                  <div className="text-amber-400 font-semibold mt-0.5 break-all leading-snug">
                    [ВИДИТ ДОМЕН!] SNI = &quot;{scenario.domain}&quot; · IP = {scenario.targetIp}
                  </div>
                )}
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded p-2">
                <div className="text-[11px] text-slate-400">
                  3. Конкретная страница (URL-путь):
                </div>
                {isHttpLegacy && !vpnEnabled ? (
                  <div className="text-red-400 font-semibold mt-0.5 break-all">
                    [ОТКРЫТЫЙ HTTP!] {scenario.urlPath}
                  </div>
                ) : (
                  <div className="text-emerald-400 font-semibold mt-0.5 leading-snug">
                    [ЗАШИФРОВАНО TLS 1.3] — Не видит, какую именно страницу вы читаете.
                  </div>
                )}
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded p-2">
                <div className="text-[11px] text-slate-400">
                  4. Текст, пароли, файлы (Payload):
                </div>
                {isHttpLegacy && !vpnEnabled ? (
                  <div className="text-red-400 font-semibold mt-0.5 break-words">
                    [ПЕРЕХВАЧЕНО!] {scenario.plaintextPayload}
                  </div>
                ) : (
                  <div className="text-emerald-400 font-semibold mt-0.5 break-all">
                    [ШИФРОТЕКСТ]: {vpnEnabled ? scenario.encryptedVpnHex : scenario.encryptedTlsHex}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#dbe7f4] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('pfs_timeline')}
              className="win7-btn w-full px-3 py-2 min-h-[42px] rounded text-xs font-semibold flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <span>Почему он не видит прошлые и будущие сессии (PFS)?</span>
              <ArrowRight className="w-4 h-4 text-[#0c69c8] shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('comparison_table')}
              className="win7-btn w-full px-3 py-2 min-h-[42px] rounded text-xs font-semibold flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <span>Открыть таблицу: Без ВПН vs С ВПН</span>
              <ArrowRight className="w-4 h-4 text-[#0c69c8] shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
