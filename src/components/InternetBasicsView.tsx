import React, { useState } from 'react';
import {
  BookOpen,
  Shield,
  Compass,
  Baby,
  GraduationCap,
  CheckCircle2
} from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/networkData';

interface InternetStepCard {
  shortTab: string;
  stepNumber: string;
  title: string;
  protocolBadge: string;
  childExplanation: string;
  adultExplanation: string;
  whatInterceptorCanDo: string;
}

const INTERNET_HOW_IT_WORKS_STEPS: InternetStepCard[] = [
  {
    shortTab: '1. DNS',
    stepNumber: '01. Поиск адреса (DNS)',
    title: 'Как браузер узнаёт цифровой адрес сайта',
    protocolBadge: 'DNS (UDP 53) / DoH (TCP 443)',
    childExplanation:
      'Компьютеры звонят только по цифровым номерам (IP-адресам). Поэтому ноутбук сначала спрашивает у телефонной книги интернета (DNS): «Какой номер у Википедии?».',
    adultExplanation:
      'ОС отправляет DNS-запрос (A/AAAA запись). Классический DNS по порту UDP/53 летит открытым текстом. При включённом VPN или DNS-over-HTTPS (DoH) запрос шифруется.',
    whatInterceptorCanDo:
      'Без VPN и без DoH перехватчик в Wi-Fi видит ваш DNS-запрос и узнаёт домен сайта. С VPN запрос уходит внутри зашифрованного туннеля.'
  },
  {
    shortTab: '2. Сейф TLS',
    stepNumber: '02. Сборка одноразового сейфа (TLS 1.3)',
    title: 'Как создаётся шифрование до отправки паролей',
    protocolBadge: 'TCP + TLS 1.3 ECDHE + X.509',
    childExplanation:
      'До отправки хотя бы одного слова ваш браузер и сайт за доли секунды выплавляют общий одноразовый сейф, проверяют паспорт сайта (сертификат) и прячут ключи в памяти.',
    adultExplanation:
      'Выполняется обмен параметрами ECDHE (Curve25519) в ClientHello и ServerHello. Сервер предъявляет сертификат X.509, вычисляется ключ сессии AES-256-GCM.',
    whatInterceptorCanDo:
      'В первом пакете ClientHello без VPN перехватчик видит поле SNI (имя домена), но перехватить ключ сессии не может.'
  },
  {
    shortTab: '3. Пакеты IP',
    stepNumber: '03. Нарезка на пакеты и маршрутизация',
    title: 'Как данные летят через роутеры',
    protocolBadge: 'L3 IPv4/IPv6 + L4 TCP/UDP',
    childExplanation:
      'Страница разрезается на тысячи маленьких конвертов (пакетов). На каждом конверте написан адрес отправителя и получателя, а внутри лежит кусочек запертого сейфа.',
    adultExplanation:
      'Данные разбиваются по MTU (~1420–1500 байт), снабжаются заголовками L4 (порты) и L3 (Src IP, Dst IP) и передаются по маршрутизаторам.',
    whatInterceptorCanDo:
      'Роутер и сниффер в вашей Wi-Fi сети видят только внешний IP-заголовок пакета.'
  },
  {
    shortTab: '4. Труба VPN',
    stepNumber: '04. Как работает труба VPN (Инкапсуляция)',
    title: 'Что меняется при включении VPN',
    protocolBadge: 'WireGuard / VLESS (TUN Interface)',
    childExplanation:
      'VPN строит непрозрачную бронированную трубу от вашего устройства до сервера в другой стране. Все ваши конверты вместе с адресами сайтов летят внутри этой трубы.',
    adultExplanation:
      'Виртуальный адаптер (TUN) шифрует весь исходный IP-пакет целиком вторым слоем (ChaCha20-Poly1305) и приклеивает внешний заголовок с IP-адресом VPN-сервера.',
    whatInterceptorCanDo:
      'Перехватчик в локальной сети полностью ослеплён: он видит только поток зашифрованных байтов к IP-адресу VPN-сервера.'
  }
];

export const InternetBasicsView: React.FC = () => {
  const [selectedGlossaryId, setSelectedGlossaryId] = useState<string>(GLOSSARY_TERMS[0].id);
  const [mobileStepIdx, setMobileStepIdx] = useState<number>(0);

  const activeTerm =
    GLOSSARY_TERMS.find((t) => t.id === selectedGlossaryId) || GLOSSARY_TERMS[0];
  const activeMobileStep = INTERNET_HOW_IT_WORKS_STEPS[mobileStepIdx];

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Section 1: 4 Pillars of How the Internet & VPN Work */}
      <div className="bg-white border border-[#b8cce4] rounded p-3.5 sm:p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-1.5">
          <Compass className="w-5 h-5 text-[#0c69c8] shrink-0" />
          <h2 className="text-sm sm:text-base font-bold text-[#0f2942]">
            Как работает Интернет и в какой момент включается VPN
          </h2>
        </div>
        <p className="text-xs text-slate-600 mb-3 leading-relaxed">
          Четыре шага, которые происходят за 50 миллисекунд при открытии любого сайта:
        </p>

        {/* MOBILE 4-STEP TAB SELECTOR (< md) — Zero long scrolling */}
        <div className="md:hidden">
          <div className="grid grid-cols-4 gap-1 bg-[#dfeefa] border border-[#9fc2e6] rounded p-1 mb-2.5">
            {INTERNET_HOW_IT_WORKS_STEPS.map((st, idx) => (
              <button
                key={st.shortTab}
                type="button"
                onClick={() => setMobileStepIdx(idx)}
                className={`py-2 px-1 min-h-[38px] rounded text-[11px] font-bold cursor-pointer transition-all ${
                  mobileStepIdx === idx
                    ? 'bg-white text-[#09386b] shadow-xs border border-[#7da8d6]'
                    : 'text-slate-700'
                }`}
              >
                {st.shortTab}
              </button>
            ))}
          </div>

          <div className="bg-[#f8fbff] border border-[#c5d7eb] rounded p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="text-xs font-bold text-[#0c69c8]">
                {activeMobileStep.stepNumber}
              </span>
              <span className="text-[11px] font-mono text-slate-600">
                {activeMobileStep.protocolBadge}
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#0f2942]">
              {activeMobileStep.title}
            </h3>

            <div className="bg-white border border-[#d6e4f2] rounded p-2.5 text-xs">
              <div className="font-bold text-[#0b5394] flex items-center gap-1.5 mb-1">
                <Baby className="w-3.5 h-3.5" />
                <span>Простыми словами:</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                {activeMobileStep.childExplanation}
              </p>
            </div>

            <div className="bg-white border border-[#d6e4f2] rounded p-2.5 text-xs">
              <div className="font-bold text-[#0f2942] flex items-center gap-1.5 mb-1">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Технический механизм:</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                {activeMobileStep.adultExplanation}
              </p>
            </div>

            <div className="pt-2 border-t border-[#dbe7f4] text-xs text-emerald-900 flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                <strong>Что видит перехватчик:</strong> {activeMobileStep.whatInterceptorCanDo}
              </span>
            </div>
          </div>
        </div>

        {/* DESKTOP 2x2 GRID (>= md) */}
        <div className="hidden md:grid md:grid-cols-2 gap-4">
          {INTERNET_HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.stepNumber}
              className="bg-[#f8fbff] border border-[#c5d7eb] rounded p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#0c69c8]">
                    {item.stepNumber}
                  </span>
                  <span className="text-[11px] font-mono text-slate-600">
                    {item.protocolBadge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[#0f2942] mb-2.5">
                  {item.title}
                </h3>

                <div className="space-y-2.5 text-xs">
                  <div className="bg-white border border-[#d6e4f2] rounded p-2.5">
                    <div className="font-bold text-[#0b5394] flex items-center gap-1.5 mb-1">
                      <Baby className="w-3.5 h-3.5" />
                      <span>Простыми словами:</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {item.childExplanation}
                    </p>
                  </div>

                  <div className="bg-white border border-[#d6e4f2] rounded p-2.5">
                    <div className="font-bold text-[#0f2942] flex items-center gap-1.5 mb-1">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Технический механизм:</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {item.adultExplanation}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#dbe7f4] text-xs text-emerald-900 flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Что видит перехватчик:</strong> {item.whatInterceptorCanDo}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Interactive Adult Terminology Dictionary Explained Simply */}
      <div className="bg-white border border-[#b8cce4] rounded p-3.5 sm:p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-2.5">
          <BookOpen className="w-5 h-5 text-[#0c69c8] shrink-0" />
          <h3 className="text-sm sm:text-base font-bold text-[#0f2942]">
            Словарь взрослых криптографических терминов на пальцах
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          {/* Term Selector Buttons: horizontal chips on mobile, vertical list on desktop */}
          <div className="lg:col-span-4 flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {GLOSSARY_TERMS.map((item) => {
              const isSelected = item.id === activeTerm.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedGlossaryId(item.id)}
                  className={`shrink-0 lg:w-full text-left px-3 py-2 min-h-[40px] rounded border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-[#e6f2ff] border-[#1d82e8] shadow-xs'
                      : 'bg-[#f8fbff] border-[#c8daee] hover:border-[#7fb0e0]'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-[#0f2942] whitespace-nowrap lg:whitespace-normal">
                    {item.term}
                  </div>
                  <div className="hidden lg:block text-xs text-slate-600 truncate">
                    {item.fullName}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Term Details */}
          <div className="lg:col-span-8 bg-[#f4f9ff] border border-[#c5d9ed] rounded p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#cfe0f2]">
                <h4 className="text-sm sm:text-base font-bold text-[#0f2942]">
                  {activeTerm.term} — {activeTerm.fullName}
                </h4>
                <span className="text-[11px] font-mono font-semibold text-[#0c4a6e]">
                  {activeTerm.osiLayer}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-2.5">
                <div className="bg-white border border-[#d0e1f2] rounded p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0b5394] mb-1">
                    <Baby className="w-4 h-4 shrink-0" />
                    <span>Метафора для ребёнка</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {activeTerm.childAnalogy}
                  </p>
                </div>

                <div className="bg-white border border-[#d0e1f2] rounded p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0f2942] mb-1">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>Строгое определение (RFC / OSI)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    {activeTerm.adultMechanic}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-300 rounded p-2.5 text-xs text-emerald-950 flex items-start gap-2">
              <Shield className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong>Значение для защиты от перехватчика:</strong>{' '}
                {activeTerm.whyItMattersForInterceptor}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
