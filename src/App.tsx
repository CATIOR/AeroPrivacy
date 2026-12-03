import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Network,
  Clock,
  Table2,
  Compass,
  Minus,
  Square,
  X,
  Wifi,
  Volume2,
  ChevronRight,
  HelpCircle,
  Lock,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import { WindowTabId } from './data/networkData';
import { NetworkSimulatorView } from './components/NetworkSimulatorView';
import { PfsTimeMachineView } from './components/PfsTimeMachineView';
import { ComparisonMatrixView } from './components/ComparisonMatrixView';
import { InternetBasicsView } from './components/InternetBasicsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<WindowTabId>('simulator');
  const [vpnEnabled, setVpnEnabled] = useState<boolean>(false);
  const [isWindowMinimized, setIsWindowMinimized] = useState<boolean>(false);
  const [isWindowMaximized, setIsWindowMaximized] = useState<boolean>(false);
  const [startMenuOpen, setStartMenuOpen] = useState<boolean>(false);
  const [trayFlyoutOpen, setTrayFlyoutOpen] = useState<boolean>(false);
  const [quickSummaryOpen, setQuickSummaryOpen] = useState<boolean>(false);

  const navItems: {
    id: WindowTabId;
    label: string;
    mobileLabel: string;
    breadcrumb: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'simulator',
      label: 'Симулятор VPN и Пакетов',
      mobileLabel: 'Схема VPN',
      breadcrumb: 'Интерактивная схема маршрута и сниффер',
      icon: <Network className="w-4 h-4" />
    },
    {
      id: 'pfs_timeline',
      label: 'Прошлые и будущие сессии (PFS)',
      mobileLabel: 'Сессии PFS',
      breadcrumb: 'Почему нельзя взломать старые и будущие подключения',
      icon: <Clock className="w-4 h-4" />
    },
    {
      id: 'comparison_table',
      label: 'Таблица: Без VPN vs С VPN',
      mobileLabel: 'Таблица',
      breadcrumb: 'Матрица видимости для перехватчика в одной сети',
      icon: <Table2 className="w-4 h-4" />
    },
    {
      id: 'internet_basics',
      label: 'Как устроен Интернет',
      mobileLabel: 'Основы',
      breadcrumb: 'DNS, IP, TLS 1.3 и словарь терминов простыми словами',
      icon: <Compass className="w-4 h-4" />
    }
  ];

  const currentNav = navItems.find((n) => n.id === activeTab) || navItems[0];

  const handleOpenModule = (tab: WindowTabId) => {
    setActiveTab(tab);
    setIsWindowMinimized(false);
    setStartMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen win7-desktop-bg flex flex-col justify-between relative overflow-x-clip"
      onClick={() => {
        if (startMenuOpen) setStartMenuOpen(false);
        if (trayFlyoutOpen) setTrayFlyoutOpen(false);
      }}
    >
      {/* Decorative Frutiger Aero SVG Light Aurora Waves */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-100 620 C 320 420, 740 820, 1540 380 L 1540 950 L -100 950 Z"
          fill="url(#aeroWave1)"
        />
        <path
          d="M-100 220 C 420 520, 980 40, 1540 340 L 1540 0 L -100 0 Z"
          fill="url(#aeroWave2)"
        />
        <defs>
          <linearGradient id="aeroWave1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="aeroWave2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#2dd4bf" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* MAIN DESKTOP / MOBILE WORKSPACE AREA */}
      <div className="flex-1 flex items-start gap-4 p-1 sm:p-3 md:p-5 pb-16 md:pb-16 relative z-10 max-w-[1520px] w-full mx-auto min-w-0">
        {/* Left Column: Windows 7 Desktop Shortcut Icons (Desktop XL or when minimized) */}
        <aside
          className={`${
            isWindowMaximized
              ? 'hidden'
              : isWindowMinimized
              ? 'grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-4'
              : 'hidden xl:flex xl:flex-col gap-3 w-28 shrink-0'
          }`}
        >
          {navItems.map((item, idx) => {
            const colors = [
              'from-sky-300 to-blue-700',
              'from-emerald-300 to-teal-700',
              'from-amber-300 to-orange-600',
              'from-indigo-300 to-blue-800'
            ];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenModule(item.id)}
                className={`group flex flex-col items-center text-center p-2.5 rounded border transition-all cursor-pointer min-h-[44px] ${
                  activeTab === item.id && !isWindowMinimized
                    ? 'bg-sky-200/35 border-sky-200/70 shadow-xs'
                    : 'border-transparent hover:bg-white/15 hover:border-white/35'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-lg bg-gradient-to-b ${colors[idx]} border border-white/80 shadow-md flex items-center justify-center text-white mb-1`}
                >
                  {item.icon}
                </div>
                <span className="text-xs font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] leading-tight">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Minimized State Restore Card */}
        {isWindowMinimized ? (
          <div className="aero-window-frame p-5 sm:p-6 max-w-lg mx-auto my-8 sm:my-12 text-center w-full">
            <h2 className="text-base sm:text-lg font-bold win7-title-glow mb-2">
              Окно AeroNet Lab свёрнуто
            </h2>
            <p className="text-xs text-slate-900 mb-4">
              Нажмите на любой ярлык или кнопку ниже, чтобы развернуть интерактивную схему.
            </p>
            <button
              type="button"
              onClick={() => setIsWindowMinimized(false)}
              className="win7-btn-primary px-4 py-2.5 min-h-[44px] rounded text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Развернуть окно AeroNet Lab</span>
            </button>
          </div>
        ) : (
          /* PRIMARY WINDOWS 7 AERO GLASS APPLICATION WINDOW */
          <main className="flex-1 min-w-0 aero-window-frame p-1 sm:p-2 md:p-2.5 overflow-hidden relative">
            {/* Diagonal Aero Glass Sheen Overlay */}
            <div className="absolute inset-0 aero-glass-sheen rounded-lg" />

            {/* Windows 7 Title Bar — Single Compact Bar on Mobile (< md), Classic Title Bar on Desktop */}
            <div className="relative z-10 flex items-center justify-between gap-1.5 px-1.5 sm:px-2 pb-1.5 sm:pb-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-5 h-5 rounded bg-gradient-to-b from-sky-400 to-blue-700 border border-white/80 shadow-xs flex items-center justify-center text-white shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm font-bold win7-title-glow truncate">
                  AeroNet Lab
                </span>
                <span className="hidden sm:inline text-xs font-semibold win7-title-glow truncate">
                  — {currentNav.label}
                </span>
              </div>

              {/* Mobile Single-Row Action Control (30s Summary) */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuickSummaryOpen(!quickSummaryOpen)}
                  className="md:hidden win7-btn px-2.5 py-1 min-h-[34px] rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#0c69c8]" />
                  <span>Шпаргалка 30с</span>
                </button>

                {/* Desktop Windows 7 Caption Control Buttons */}
                <div className="hidden md:flex win7-caption-group items-center overflow-hidden shrink-0 -mt-2">
                  <button
                    type="button"
                    onClick={() => setIsWindowMinimized(true)}
                    className="px-3 py-1 text-slate-800 hover:bg-white/45 transition-colors cursor-pointer"
                    title="Свернуть окно в панель задач"
                    aria-label="Свернуть окно"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsWindowMaximized(!isWindowMaximized)}
                    className="px-3 py-1 text-slate-800 hover:bg-white/45 transition-colors border-l border-slate-400/50 cursor-pointer"
                    title="Развернуть на весь экран"
                    aria-label="Развернуть окно"
                  >
                    <Square className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickSummaryOpen(true)}
                    className="win7-close-btn px-4 py-1 transition-all border-l border-red-900/40 cursor-pointer"
                    title="Краткий итог: Главная шпаргалка"
                    aria-label="Открыть итоговую шпаргалку"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Windows 7 Explorer Address & Breadcrumb Bar (Desktop only) */}
            <div className="hidden md:flex relative z-10 flex-wrap items-center justify-between gap-2 px-2 pb-2">
              <div className="flex-1 min-w-[260px] bg-white/85 border border-[#7da2ce] rounded px-3 py-1 shadow-inner flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-slate-700 truncate">
                  <Lock className="w-3.5 h-3.5 text-[#0c69c8] shrink-0" />
                  <span className="font-semibold text-[#0f2942]">Панель управления</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="font-semibold text-[#0f2942]">{currentNav.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden lg:inline" />
                  <span className="text-slate-500 truncate hidden lg:inline">
                    {currentNav.breadcrumb}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[#0c4a6e] shrink-0">
                  TLS 1.3 · ECDHE · PFS
                </span>
              </div>

              <button
                type="button"
                onClick={() => setQuickSummaryOpen(!quickSummaryOpen)}
                className="win7-btn px-3 py-1 rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#0c69c8]" />
                <span>Шпаргалка за 30 секунд</span>
              </button>
            </div>

            {/* INNER CLIENT AREA */}
            <div className="relative z-10 aero-client-area overflow-hidden">
              {/* Top Navigation Bar (Desktop 3-Zone Contract; hidden on mobile since mobile uses bottom thumb bar + top Aero title bar) */}
              <header className="hidden md:flex win7-command-bar items-center justify-between gap-8 px-5 py-3">
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('simulator');
                  }}
                  className="text-base font-bold tracking-tight text-[#0f2942] whitespace-nowrap shrink-0"
                >
                  AeroNet Схемы
                </a>

                <nav className="flex items-center gap-5 text-xs lg:text-sm font-semibold text-[#153252] overflow-x-auto">
                  {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`py-1 cursor-pointer transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                          isActive
                            ? 'text-[#00509e] border-[#00509e]'
                            : 'text-slate-700 border-transparent hover:text-[#00509e] hover:border-[#84b3e2]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </nav>

                <div className="flex items-center shrink-0">
                  <button
                    type="button"
                    onClick={() => setVpnEnabled(!vpnEnabled)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded cursor-pointer whitespace-nowrap shrink-0 ${
                      vpnEnabled ? 'win7-btn-emerald' : 'win7-btn-primary'
                    }`}
                  >
                    {vpnEnabled ? 'VPN: Активен' : 'Включить VPN'}
                  </button>
                </div>
              </header>

              {/* Collapsible 30-Second Executive Summary Banner */}
              {quickSummaryOpen && (
                <div className="bg-gradient-to-r from-[#e6f3ff] via-[#f0f8ff] to-[#e6f3ff] border-b border-[#9cc2e8] p-3 sm:p-4">
                  <div className="space-y-2 text-xs text-slate-800">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-bold text-xs sm:text-sm text-[#09386b]">
                        Короткий ответ за 30 секунд:
                      </div>
                      <button
                        type="button"
                        onClick={() => setQuickSummaryOpen(false)}
                        className="win7-btn px-2.5 py-1 rounded text-xs font-semibold cursor-pointer shrink-0"
                      >
                        Закрыть
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      <div className="bg-white border border-[#bcd6f0] rounded p-2.5">
                        <strong className="text-[#0c4a6e] block mb-0.5">
                          1. Прошлые и будущие сессии:
                        </strong>
                        Старые пакеты уже улетели из Wi-Fi. А ключи сессий <strong>ECDHE (PFS)</strong> создаются на один раз в ОЗУ и сразу стираются.
                      </div>
                      <div className="bg-white border border-[#bcd6f0] rounded p-2.5">
                        <strong className="text-amber-900 block mb-0.5">
                          2. БЕЗ ВПН (обычный HTTPS):
                        </strong>
                        Видит только <strong>домен сайта</strong> (<code className="font-mono">wikipedia.org</code> в DNS и SNI). Пароли, текст и конкретную страницу <strong>НЕ видит</strong> (сейф TLS 1.3).
                      </div>
                      <div className="bg-white border border-[#bcd6f0] rounded p-2.5">
                        <strong className="text-emerald-900 block mb-0.5">
                          3. С ВКЛЮЧЁННЫМ ВПН:
                        </strong>
                        Не видит даже домен сайта. Весь трафик (включая DNS и SNI) спрятан внутри трубы до VPN-сервера.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Active View Workspace Content */}
              <div className="p-2 sm:p-4 md:p-5">
                {activeTab === 'simulator' && (
                  <NetworkSimulatorView
                    vpnEnabled={vpnEnabled}
                    setVpnEnabled={setVpnEnabled}
                    onNavigateTab={(tab) => handleOpenModule(tab)}
                  />
                )}

                {activeTab === 'pfs_timeline' && <PfsTimeMachineView />}

                {activeTab === 'comparison_table' && <ComparisonMatrixView />}

                {activeTab === 'internet_basics' && <InternetBasicsView />}
              </div>
            </div>
          </main>
        )}
      </div>

      {/* MOBILE THUMB-FIRST BOTTOM AERO TASKBAR (< md) */}
      <nav
        aria-label="Мобильная навигация"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 win7-superbar pb-safe"
      >
        <div className="grid grid-cols-4 h-14 items-center px-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenModule(item.id)}
                className={`h-12 mx-0.5 rounded flex flex-col items-center justify-center gap-0.5 px-1 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-white/25 border border-white/55 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
                    : 'text-slate-200 hover:bg-white/10 border border-transparent'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="text-[11px] font-semibold leading-none truncate max-w-full">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* DESKTOP WINDOWS 7 SUPERBAR TASKBAR (>= md) */}
      <div className="hidden md:flex fixed bottom-0 inset-x-0 h-11 win7-superbar z-40 items-center justify-between px-2">
        <div className="flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setStartMenuOpen(!startMenuOpen);
              setTrayFlyoutOpen(false);
            }}
            className="h-9 px-3.5 rounded-full bg-gradient-to-b from-[#3b99fc] via-[#1366ba] to-[#083d77] border border-sky-200/80 shadow-[0_0_10px_rgba(56,189,248,0.65)] text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0 hover:brightness-110"
          >
            <Sparkles className="w-4 h-4 text-sky-200" />
            <span>Пуск</span>
          </button>

          {navItems.map((item) => {
            const isActive = activeTab === item.id && !isWindowMinimized;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenModule(item.id)}
                className={`h-8 px-3 rounded border text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-white/25 border-white/60 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]'
                    : 'bg-white/10 border-white/20 text-slate-200 hover:bg-white/20'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setTrayFlyoutOpen(!trayFlyoutOpen);
              setStartMenuOpen(false);
            }}
            className="h-8 px-2.5 rounded bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            title="Открыть статус сети и VPN"
          >
            {vpnEnabled ? (
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-amber-300" />
            )}
            <Wifi className="w-3.5 h-3.5 text-sky-200" />
            <Volume2 className="w-3.5 h-3.5 text-slate-300 hidden sm:inline" />
            <span className="font-mono text-[11px]">
              {vpnEnabled ? 'VPN ВКЛ' : 'БЕЗ VPN'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsWindowMinimized(!isWindowMinimized)}
            className="w-3 h-11 border-l border-white/40 bg-white/10 hover:bg-sky-300/40 transition-colors cursor-pointer"
            title="Свернуть все окна (Aero Peek)"
            aria-label="Свернуть все окна"
          />
        </div>
      </div>
    </div>
  );
}
