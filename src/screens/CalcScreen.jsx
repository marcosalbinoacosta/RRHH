import { useState } from 'react';
import { Card, Btn, Badge, EmptyState } from '../components/ui.jsx';
import {
  IconCalendar, IconUser, IconBuilding, IconDownload, IconShieldCheck, IconCheck, IconAlert,
} from '../components/icons.jsx';
import { EMPLOYEES, genCalcRows, calcSummary } from '../data/mockData.js';

export default function CalcScreen({ state = 'data' }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const empleado = EMPLOYEES[3];
  const rows = genCalcRows(empleado);
  const sum = calcSummary(rows);

  if (state === 'loading')
    return (
      <div className="p-6 space-y-4">
        <div className="h-32 shimmer rounded-xl" />
        <div className="h-96 shimmer rounded-xl" />
      </div>
    );
  if (state === 'empty')
    return (
      <div className="p-6">
        <Card>
          <EmptyState
            title="No hay marcaciones para calcular"
            hint="Seleccioná otro período o empleado, o sincronizá el reloj antes de cerrar el mes."
          />
        </Card>
      </div>
    );

  const pctExtras = sum.total ? Math.round(((sum.ext50 + sum.ext100) / sum.total) * 100) : 0;
  const diasConExtras = rows.filter((r) => r.ext50 || r.ext100).length;

  return (
    <div className="p-6 space-y-5 max-w-[1280px] mx-auto">
      <div className="flex items-center gap-3">
        <Btn variant="secondary" size="sm" Icon={IconCalendar}>
          Abril 2026
        </Btn>
        <Btn variant="secondary" size="sm" Icon={IconUser}>
          {empleado.name}
        </Btn>
        <Btn variant="secondary" size="sm" Icon={IconBuilding}>
          {empleado.area}
        </Btn>
        <div className="flex-1" />
        <Btn variant="ghost" size="sm" Icon={IconDownload}>
          Descargar resumen
        </Btn>
      </div>

      <div className="grid grid-cols-[1.1fr_1fr] gap-4">
        <div className="rounded-xl p-6 brand-grad text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'><g fill='%23ffffff'><rect x='35' y='10' width='10' height='60' rx='2'/><rect x='10' y='35' width='60' height='10' rx='2'/></g></svg>")`,
              backgroundSize: '120px 120px',
            }}
          />
          <div className="relative">
            <div className="text-[11px] font-semibold tracking-[0.08em] uppercase opacity-80">
              Total horas trabajadas
            </div>
            <div className="num text-[44px] font-bold leading-none mt-3 tracking-tight">
              {sum.total}
              <span className="text-[22px] font-semibold opacity-80 ml-1.5">hs</span>
            </div>
            <div className="text-[13px] opacity-80 mt-2 num">
              {rows.length} días · jornada promedio {(sum.total / rows.length).toFixed(1)} hs
            </div>
            <div className="mt-6 flex items-center gap-2">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(229,203,145,0.18)',
                  border: '1px solid rgba(229,203,145,0.4)',
                  color: '#E5CB91',
                }}
              >
                <IconShieldCheck size={13} />
                <span className="text-[11.5px] font-semibold">Cálculo verificado · CCT 60/89</span>
              </div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11.5px]"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.18)',
                }}
              >
                <span className="opacity-80">Extras</span>
                <span className="font-bold num">{pctExtras}%</span>
                <span className="opacity-60 num">· {diasConExtras} días</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <MiniKpi label="Ordinarias" hours={sum.ord} sub="dentro de jornada legal" tint="bg-brand-50 border-brand-100" />
          <MiniKpi label="Extras 50%" hours={sum.ext50} sub="recargo art. 201 LCT" tint="bg-amber-50 border-amber-100" labelColor="text-amber-700" />
          <MiniKpi label="Extras 100%" hours={sum.ext100} sub="sábado tarde / domingo" tint="bg-red-50 border-red-100" labelColor="text-red-700" />
          <MiniKpi label="Nocturnas" hours={sum.noct} sub="21:00 a 06:00" tint="bg-sky-50 border-sky-100" labelColor="text-sky-700" />
          <MiniKpi label="Feriados" hours={sum.fer} sub="recargo 100%" tint="bg-emerald-50 border-emerald-100" labelColor="text-emerald-700" />
          <MiniKpi label="Total horas" hours={sum.total} sub="todas las categorías" tint="bg-slate-50 border-slate-200" />
        </div>
      </div>

      <Card pad={false} className="overflow-hidden">
        <div className="px-5 py-3 flex items-center justify-between border-b border-slate-100">
          <div>
            <div className="text-[14px] font-semibold text-slate-900">Detalle día por día</div>
            <div className="text-[12px] text-slate-500">
              click en una fila para ver desglose y editar componentes
            </div>
          </div>
          <span className="text-[11.5px] text-slate-500 num">{rows.length} días</span>
        </div>
        <table className="tbl w-full">
          <thead>
            <tr>
              <th className="w-24">Fecha</th>
              <th className="w-16">Día</th>
              <th className="text-right">Ord.</th>
              <th className="text-right">Extras 50%</th>
              <th className="text-right">Extras 100%</th>
              <th className="text-right">Noct.</th>
              <th className="text-right">Feriado</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={r.isFeriado ? 'bg-emerald-50/40' : ''}>
                <td className="num text-slate-700">{r.fecha}</td>
                <td className="text-slate-600">
                  {r.dia}
                  {r.isFeriado && (
                    <Badge tone="success" className="ml-1.5">
                      Feriado
                    </Badge>
                  )}
                </td>
                <td className="num text-right text-slate-900">
                  {r.ord || <span className="text-slate-300">·</span>}
                </td>
                <td
                  className={`num text-right ${r.ext50 ? 'text-amber-700 font-semibold' : 'text-slate-300'}`}
                >
                  {r.ext50 || '·'}
                </td>
                <td
                  className={`num text-right ${r.ext100 ? 'text-red-700 font-semibold' : 'text-slate-300'}`}
                >
                  {r.ext100 || '·'}
                </td>
                <td
                  className={`num text-right ${r.noct ? 'text-sky-700 font-semibold' : 'text-slate-300'}`}
                >
                  {r.noct || '·'}
                </td>
                <td
                  className={`num text-right ${r.fer ? 'text-emerald-700 font-semibold' : 'text-slate-300'}`}
                >
                  {r.fer || '·'}
                </td>
                <td className="num text-right text-slate-900 font-bold">{r.total}</td>
              </tr>
            ))}
            <tr className="bg-slate-50 border-t-2 border-slate-300">
              <td colSpan="2" className="font-semibold text-slate-700">
                Totales
              </td>
              <td className="num text-right font-bold">{sum.ord}</td>
              <td className="num text-right font-bold text-amber-700">{sum.ext50}</td>
              <td className="num text-right font-bold text-red-700">{sum.ext100}</td>
              <td className="num text-right font-bold text-sky-700">{sum.noct}</td>
              <td className="num text-right font-bold text-emerald-700">{sum.fer}</td>
              <td className="num text-right font-bold text-slate-900">{sum.total}</td>
            </tr>
          </tbody>
        </table>
      </Card>

      <div className="flex items-center justify-between">
        <div className="text-[12px] text-slate-500">
          Al cerrar, se bloquean las marcaciones del período para edición. Esta acción se registra
          en auditoría.
        </div>
        <Btn size="lg" onClick={() => setShowConfirm(true)} Icon={IconCheck}>
          Cerrar período y enviar a liquidación
        </Btn>
      </div>

      {showConfirm && (
        <ConfirmCloseModal sum={sum} empleado={empleado} onClose={() => setShowConfirm(false)} />
      )}
    </div>
  );
}

function MiniKpi({ label, hours, sub, tint, labelColor }) {
  return (
    <div className={`rounded-xl border ${tint} p-4`}>
      <div className={`label ${labelColor || 'text-slate-500'}`}>{label}</div>
      <div className="num text-[26px] font-bold text-slate-900 mt-1.5 tracking-tight">
        {hours}
        <span className="text-[13px] text-slate-400 ml-1 font-medium">hs</span>
      </div>
      <div className="text-[11.5px] text-slate-500 mt-0.5">{sub}</div>
    </div>
  );
}

function ConfirmCloseModal({ sum, empleado, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6"
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl shadow-lift w-full max-w-md">
        <div className="p-5">
          <div className="w-11 h-11 rounded-full bg-amber-50 flex items-center justify-center mb-3">
            <IconAlert size={20} className="text-amber-700" />
          </div>
          <div className="text-[16px] font-semibold text-slate-900">
            ¿Cerrar el período de abril 2026?
          </div>
          <div className="text-[13px] text-slate-600 mt-2">
            Vas a cerrar el cálculo de horas de <b>{empleado.name}</b> con{' '}
            <span className="num">{sum.total} hs</span> totales (
            <span className="num">{sum.ord}</span> ordinarias ·{' '}
            <span className="num">{sum.ext50 + sum.ext100}</span> extras). Después no vas a poder
            editar marcaciones de este período sin reabrirlo.
          </div>
          <div className="bg-brand-50 border border-brand-100 rounded-md p-3 mt-4 text-[12.5px] text-brand-800">
            Acción registrada con tu usuario · 25/04/2026 14:32
          </div>
        </div>
        <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
          <Btn variant="secondary" onClick={onClose}>
            Cancelar
          </Btn>
          <Btn Icon={IconCheck}>Cerrar período</Btn>
        </div>
      </div>
    </div>
  );
}
