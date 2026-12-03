import React, { useState } from 'react';
import {
  AlertTriangle,
  XCircle,
  Baby,
  GraduationCap,
  CheckCircle2,
  Search,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { COMPARISON_ROWS, ComparisonRow } from '../data/networkData';

export const ComparisonMatrixView: React.FC = () => {
  const [selectedRowId, setSelectedRowId] = useState<string>(COMPARISON_ROWS[0].id);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = [
    'all',
    'Временная защита',
    'Содержимое трафика',
    'Метаданные сайтов',
    'Метаданные канала'
  ];

  const filteredRows =
    filterCategory === 'all'
      ? COMPARISON_ROWS
      : COMPARISON_ROWS.filter((r) => r.category === filterCategory);

  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  const selectedRow: ComparisonRow =
    COMPARISON_ROWS.find((r) => r.id === selectedRowId) || COMPARISON_ROWS[0];

  const renderStatusBadge = (status: 'safe' | 'partial' | 'exposed', text: string) => {
    if (status === 'safe') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-2 py-0.5 rounded">
          <CheckCircle2 className="w-3 h-3 text-emerald-700 shrink-0" />
          <span>{text}</span>
        </span>
      );
    }
    if (status === 'partial') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded">
          <AlertTriangle className="w-3 h-3 text-amber-700 shrink-0" />
          <span>{text}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-800 bg-red-50 border border-red-300 px-2 py-0.5 rounded">
        <XCircle className="w-3 h-3 text-red-700 shrink-0" />
        <span>{text}</span>
      </span>
    );
  };

  return (
    <div className="space-y-3.5 sm:space-y-5">
      {/* Header & Filter Bar */}
      <div className="bg-white border border-[#b8cce4] rounded p-3 sm:p-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-[#0f2942]">
            Таблица сравнения: Что видит перехватчик БЕЗ VPN и С VPN
          </h2>
          <p className="text-xs text-slate-600">
            Нажмите на любой пункт для открытия метафоры и технического разбора
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`px-2.5 py-1.5 min-h-[34px] text-xs font-semibold rounded cursor-pointer whitespace-nowrap transition-colors ${
                filterCategory === cat
                  ? 'win7-btn-primary'
                  : 'win7-btn'
              }`}
            >
              {cat === 'all' ? 'Все (7)' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE COMPACT ACCORDION CARDS (< md) — See multiple items at a glance, tap to expand! */}
      <div className="md:hidden space-y-2">
        {filteredRows.map((row) => {
          const isExpanded = mobileExpandedId === row.id;
          return (
            <div
              key={row.id}
              onClick={() => {
                setSelectedRowId(row.id);
                setMobileExpandedId(isExpanded ? null : row.id);
              }}
              className={`bg-white rounded border p-3 shadow-xs transition-all cursor-pointer ${
                isExpanded
                  ? 'border-[#1d82e8] ring-2 ring-[#1d82e8]/25 bg-[#f7fbff]'
                  : 'border-[#b8cce4]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase text-[#0c69c8]">
                    {row.category}
                  </span>
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug mt-0.5">
                    {row.question}
                  </h3>
                </div>
                <span className="text-slate-400 shrink-0 mt-1">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </div>

              {/* Compact Side-by-Side Comparison Strip always visible */}
              <div className="grid grid-cols-2 gap-1.5 mt-2">
                <div className="bg-slate-50 border border-slate-200 rounded p-1.5">
                  <div className="text-[10px] font-semibold text-slate-500 mb-0.5">
                    Без VPN (HTTPS):
                  </div>
                  {renderStatusBadge(row.withoutVpnHttps.status, row.withoutVpnHttps.badgeText)}
                </div>
                <div className="bg-emerald-50/40 border border-emerald-200 rounded p-1.5">
                  <div className="text-[10px] font-semibold text-emerald-900 mb-0.5">
                    С включённым VPN:
                  </div>
                  {renderStatusBadge(row.withVpn.status, row.withVpn.badgeText)}
                </div>
              </div>

              {/* Expanded Details on Tap */}
              {isExpanded && (
                <div className="mt-2.5 pt-2.5 border-t border-[#cbe0f5] space-y-2 text-xs">
                  <div className="text-slate-700">
                    <strong>Без VPN:</strong> {row.withoutVpnHttps.summary}
                  </div>
                  <div className="text-slate-800">
                    <strong>С VPN:</strong> {row.withVpn.summary}
                  </div>
                  <div className="bg-white border border-[#c5d9ed] rounded p-2.5">
                    <div className="flex items-center gap-1.5 font-bold text-[#0b5394] mb-0.5">
                      <Baby className="w-3.5 h-3.5 shrink-0" />
                      <span>Метафора для ребёнка:</span>
                    </div>
                    <p className="text-slate-800 leading-relaxed">{row.childMetaphor}</p>
                  </div>
                  <div className="bg-white border border-[#c5d9ed] rounded p-2.5">
                    <div className="flex items-center gap-1.5 font-bold text-[#0f2942] mb-0.5">
                      <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      <span>Взрослыми терминами:</span>
                    </div>
                    <p className="text-slate-800 leading-relaxed">{row.adultExplanation}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* DESKTOP 4-COLUMN COMPARISON TABLE (>= md) */}
      <div className="hidden md:block bg-white border border-[#b8cce4] rounded shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gradient-to-b from-[#f3f8fe] to-[#dfeaf7] border-b border-[#b5c9df] text-xs font-bold text-[#0f2942]">
                <th className="p-3.5 w-[28%] border-r border-[#cddced]">
                  Какие данные пытается узнать перехватчик в Wi-Fi / сети
                </th>
                <th className="p-3.5 w-[26%] border-r border-[#cddced]">
                  1. БЕЗ VPN (Обычный современный сайт HTTPS / TLS 1.3)
                </th>
                <th className="p-3.5 w-[26%] border-r border-[#cddced] bg-emerald-50/50">
                  2. С ВКЛЮЧЁННЫМ VPN (Туннель WireGuard / VLESS + HTTPS)
                </th>
                <th className="p-3.5 w-[20%]">
                  3. Старый сайт HTTP (без замочка TLS, редкий случай)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dbe7f4] text-xs">
              {filteredRows.map((row) => {
                const isSelected = row.id === selectedRow.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedRowId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#e6f2ff]' : 'hover:bg-[#f5f9ff]'
                    }`}
                  >
                    <td className="p-3.5 border-r border-[#e2ecf7] align-top">
                      <div className="text-[11px] font-semibold text-[#0c69c8] mb-0.5">
                        {row.category}
                      </div>
                      <div className="font-bold text-slate-900 text-sm leading-snug">
                        {row.question}
                      </div>
                    </td>

                    <td className="p-3.5 border-r border-[#e2ecf7] align-top">
                      <div className="mb-1.5">
                        {renderStatusBadge(
                          row.withoutVpnHttps.status,
                          row.withoutVpnHttps.badgeText
                        )}
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        {row.withoutVpnHttps.summary}
                      </p>
                    </td>

                    <td className="p-3.5 border-r border-[#e2ecf7] align-top bg-emerald-50/20">
                      <div className="mb-1.5">
                        {renderStatusBadge(row.withVpn.status, row.withVpn.badgeText)}
                      </div>
                      <p className="text-slate-800 leading-relaxed font-medium">
                        {row.withVpn.summary}
                      </p>
                    </td>

                    <td className="p-3.5 align-top">
                      <div className="mb-1.5">
                        {renderStatusBadge(
                          row.legacyHttpOnly.status,
                          row.legacyHttpOnly.badgeText
                        )}
                      </div>
                      <p className="text-slate-600 leading-relaxed">
                        {row.legacyHttpOnly.summary}
                      </p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Row Deep-Dive Card (Desktop) */}
      <div className="hidden md:block bg-white border border-[#b8cce4] rounded p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#dbe7f4]">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-[#0c69c8]" />
            <h3 className="text-base font-bold text-[#0f2942]">
              Подробный разбор строки: «{selectedRow.question}»
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-mono">
            {selectedRow.protocolTerms.map((term, i) => (
              <React.Fragment key={term}>
                {i > 0 && <span aria-hidden="true">·</span>}
                <span className="text-[#0c4a6e] font-semibold">{term}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[#f4f9ff] border border-[#c5d9ed] rounded p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0b5394] mb-1.5">
              <Baby className="w-4 h-4" />
              <span>Как объяснить ребёнку (Метафора)</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              {selectedRow.childMetaphor}
            </p>
          </div>

          <div className="bg-[#f4f9ff] border border-[#c5d9ed] rounded p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0f2942] mb-1.5">
              <GraduationCap className="w-4 h-4" />
              <span>Взрослыми терминами (Механика сетевого стека)</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              {selectedRow.adultExplanation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
