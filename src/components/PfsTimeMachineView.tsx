import React, { useState } from 'react';
import {
  Clock,
  KeyRound,
  ShieldCheck,
  AlertTriangle,
  Flame,
  RefreshCw,
  Radio,
  Cpu,
  Baby,
  GraduationCap,
  Lock
} from 'lucide-react';
import { PFS_TIMELINE_SESSIONS } from '../data/networkData';

export const PfsTimeMachineView: React.FC = () => {
  const [compromiseTestMode, setCompromiseTestMode] = useState<
    'normal' | 'current_key_leaked' | 'server_cert_stolen'
  >('normal');
  const [selectedSessionId, setSelectedSessionId] = useState<'past' | 'current' | 'future'>('past');

  const activeSession =
    PFS_TIMELINE_SESSIONS.find((s) => s.id === selectedSessionId) || PFS_TIMELINE_SESSIONS[0];

  const isCurrentCompromised =
    compromiseTestMode === 'current_key_leaked' && activeSession.id === 'current';

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Top Core Question + Compact Crash-Test Selector */}
      <div className="bg-white border border-[#b8cce4] rounded p-3 sm:p-5 shadow-xs">
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-3">
          <div className="max-w-3xl">
            <h2 className="text-sm sm:text-lg font-bold text-[#0f2942] mb-1 leading-snug">
              Почему перехватчик в вашей сети не может узнать ни прошлые, ни будущие соединения?
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Два закона защиты: <strong>физика радиоэфира</strong> (старые пакеты уже улетели) и <strong>Perfect Forward Secrecy (ECDHE)</strong> — одноразовые ключи живут в ОЗУ только во время сессии и бесследно стираются.
            </p>
          </div>

          {/* Crash-Test Buttons */}
          <div className="bg-[#f0f6fc] border border-[#b5c9df] rounded p-2.5 shrink-0 w-full xl:w-auto">
            <div className="text-[11px] font-bold text-[#0c4a6e] mb-1.5">
              Краш-тест криптографии (нажмите для проверки):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 xl:flex gap-1.5">
              <button
                type="button"
                onClick={() => setCompromiseTestMode('normal')}
                className={`px-2.5 py-2 min-h-[38px] rounded text-xs font-semibold cursor-pointer text-center ${
                  compromiseTestMode === 'normal' ? 'win7-btn-primary' : 'win7-btn'
                }`}
              >
                1. Штатный режим
              </button>
              <button
                type="button"
                onClick={() => {
                  setCompromiseTestMode('current_key_leaked');
                  setSelectedSessionId('current');
                }}
                className={`px-2.5 py-2 min-h-[38px] rounded text-xs font-semibold cursor-pointer text-center ${
                  compromiseTestMode === 'current_key_leaked'
                    ? 'bg-amber-600 text-white border border-amber-800'
                    : 'win7-btn'
                }`}
              >
                2. Кража ключа K₂
              </button>
              <button
                type="button"
                onClick={() => setCompromiseTestMode('server_cert_stolen')}
                className={`px-2.5 py-2 min-h-[38px] rounded text-xs font-semibold cursor-pointer text-center ${
                  compromiseTestMode === 'server_cert_stolen'
                    ? 'bg-emerald-700 text-white border border-emerald-900'
                    : 'win7-btn'
                }`}
              >
                3. Кража сертификата
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Crash-Test Result */}
        {compromiseTestMode === 'current_key_leaked' && (
          <div className="mt-3 bg-amber-50 border border-amber-300 rounded p-2.5 sm:p-3 text-xs text-amber-950 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>Даже при краже текущего ключа K₂:</strong> Прошлый ключ <code className="font-mono">K₁</code> уже стёрт из ОЗУ и не связан с <code className="font-mono">K₂</code>, а будущий ключ <code className="font-mono">K₃</code> будет создан из нового случайного числа. Прошлые и будущие сессии в безопасности!
            </div>
          </div>
        )}

        {compromiseTestMode === 'server_cert_stolen' && (
          <div className="mt-3 bg-emerald-50 border border-emerald-300 rounded p-2.5 sm:p-3 text-xs text-emerald-950 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong>Главный сертификат сайта НЕ шифрует трафик!</strong> В TLS 1.3 (ECDHE) сертификат нужен только для подписи, а шифрование идёт на одноразовых ключах Диффи-Хеллмана. Записанный перехватчиком дамп трафика невозможно расшифровать.
            </div>
          </div>
        )}
      </div>

      {/* MOBILE 3-SESSION TAB SELECTOR (< lg) — Switch Past / Current / Future without scrolling 1000px! */}
      <div className="lg:hidden bg-[#dfeefa] border border-[#9fc2e6] rounded p-1 grid grid-cols-3 gap-1">
        {PFS_TIMELINE_SESSIONS.map((s, idx) => {
          const isSelected = selectedSessionId === s.id;
          const shortLabels = ['1. Прошлое', '2. Сейчас', '3. Будущее'];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSessionId(s.id)}
              className={`py-2 px-1.5 min-h-[40px] rounded text-xs font-bold cursor-pointer transition-all ${
                isSelected
                  ? 'bg-white text-[#09386b] shadow-xs border border-[#7da8d6]'
                  : 'text-slate-700'
              }`}
            >
              {shortLabels[idx]}
            </button>
          );
        })}
      </div>

      {/* DESKTOP 3-COLUMN TIMELINE CARDS (>= lg) */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-4">
        {PFS_TIMELINE_SESSIONS.map((session) => {
          const isSelected = selectedSessionId === session.id;
          const isComp =
            compromiseTestMode === 'current_key_leaked' && session.id === 'current';

          return (
            <div
              key={session.id}
              onClick={() => setSelectedSessionId(session.id)}
              className={`rounded border p-4 cursor-pointer transition-all flex flex-col justify-between ${
                isComp
                  ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400/30'
                  : isSelected
                  ? 'bg-[#e6f2ff] border-[#1d82e8] ring-2 ring-[#1d82e8]/30 shadow-xs'
                  : 'bg-white border-[#b8cce4] hover:border-[#6fa3d8]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono font-bold text-[#0c4a6e] uppercase">
                    {session.id === 'past'
                      ? '1. ПРОШЛОЕ'
                      : session.id === 'current'
                      ? '2. НАСТОЯЩЕЕ'
                      : '3. БУДУЩЕЕ'}
                  </span>

                  <span
                    className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded border flex items-center gap-1 ${
                      isComp
                        ? 'bg-amber-100 text-amber-900 border-amber-400'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    }`}
                  >
                    <Lock className="w-3 h-3 shrink-0" />
                    <span>{isComp ? 'ТЕСТ УТЕЧКИ K₂' : 'НЕДОСТУПНО'}</span>
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#0f2942] mb-1">
                  {session.title}
                </h3>
                <p className="text-xs text-slate-600 mb-3">{session.subtitle}</p>

                <div className="bg-slate-900 text-slate-100 rounded p-3 font-mono text-xs space-y-1.5 mb-3">
                  <div className="text-slate-400 text-[11px]">
                    Одноразовые параметры ECDHE Curve25519:
                  </div>
                  <div className="text-sky-300 break-all">{session.ephemeralClientKey}</div>
                  <div className="text-teal-300 break-all">{session.ephemeralServerKey}</div>
                  <div className="pt-1 border-t border-slate-800 text-emerald-400 font-semibold break-all">
                    {session.derivedSessionKey}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  {session.id === 'past' ? (
                    <Flame className="w-4 h-4 text-rose-600 shrink-0" />
                  ) : session.id === 'current' ? (
                    <KeyRound className="w-4 h-4 text-sky-700 shrink-0" />
                  ) : (
                    <RefreshCw className="w-4 h-4 text-emerald-700 shrink-0" />
                  )}
                  <span>{session.keyLifecycleStatus}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* SELECTED SESSION DETAILS + DIFFIE-HELLMAN EXPLANATION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        <div className="lg:col-span-7 bg-white border border-[#b8cce4] rounded p-3.5 sm:p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dbe7f4] pb-2.5">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#0c69c8] shrink-0" />
              <h3 className="text-sm sm:text-base font-bold text-[#0f2942]">
                {activeSession.title}
              </h3>
            </div>
            <span
              className={`text-[10px] sm:text-[11px] font-mono font-semibold px-2 py-0.5 rounded border flex items-center gap-1 ${
                isCurrentCompromised
                  ? 'bg-amber-100 text-amber-900 border-amber-400'
                  : 'bg-emerald-50 text-emerald-800 border-emerald-300'
              }`}
            >
              <Lock className="w-3 h-3 shrink-0" />
              <span>{isCurrentCompromised ? 'ТЕСТ УТЕЧКИ K₂' : 'ЗАЩИЩЕНО PFS'}</span>
            </span>
          </div>

          {/* Mobile Key Box inside active session view */}
          <div className="lg:hidden bg-slate-900 text-slate-100 rounded p-2.5 font-mono text-[11px] space-y-1">
            <div className="text-sky-300 break-all">{activeSession.ephemeralClientKey}</div>
            <div className="text-teal-300 break-all">{activeSession.ephemeralServerKey}</div>
            <div className="pt-1 border-t border-slate-800 text-emerald-400 font-semibold break-all">
              {activeSession.derivedSessionKey}
            </div>
          </div>

          <div className="bg-[#f4f9ff] border border-[#c5d9ed] rounded p-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0b5394] mb-1">
              <Radio className="w-4 h-4 shrink-0" />
              <span>Причина №1: Физика радиоэфира Wi-Fi</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {activeSession.physicalNetworkReason}
            </p>
          </div>

          <div className="bg-[#f4f9ff] border border-[#c5d9ed] rounded p-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0f2942] mb-1">
              <Cpu className="w-4 h-4 shrink-0" />
              <span>Причина №2: Математика Perfect Forward Secrecy (ECDHE)</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {activeSession.cryptoMathReason}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#b8cce4] rounded p-3.5 sm:p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#0f2942] mb-2">
              Как создаётся ключ прямо на глазах у перехватчика (Диффи-Хеллман)
            </h3>

            <div className="bg-amber-50/70 border border-amber-200 rounded p-3 mb-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-950 mb-1">
                <Baby className="w-4 h-4 shrink-0" />
                <span>Метафора: Секрет смешивания красок</span>
              </div>
              <p className="text-xs text-slate-800 leading-relaxed">
                1. Вы и сайт берёте общую <strong>жёлтую краску</strong>.<br />
                2. Вы втайне подмешиваете свою <strong>красную</strong>, а сайт — свою <strong>голубую</strong>, и пересылаете смеси по Wi-Fi (разделить краску обратно нельзя!).<br />
                3. Добавив свою секретную краску в чужую смесь, вы оба получаете <strong>одинаковый секретный оттенок (Ключ сессии)</strong>, а после закрытия вкладки выливаете его (<strong>PFS</strong>).
              </p>
            </div>

            <div className="bg-[#f0f6fc] border border-[#b5c9df] rounded p-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0f2942] mb-1">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>Формула: Эллиптическая кривая Curve25519</span>
              </div>
              <div className="bg-slate-900 text-emerald-300 font-mono text-[11px] p-2.5 rounded space-y-1">
                <div>Открыто: A = a · G и B = b · G</div>
                <div className="text-sky-300">Секрет: S = a · B = b · A = (a·b)·G</div>
                <div className="text-slate-400 text-[10px]">
                  Из G, A и B вычислить «a» (задача ECDLP) невозможно.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
