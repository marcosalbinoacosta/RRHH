import { useState } from 'react';
import { Card, Btn, Badge, Avatar, EmptyState } from '../components/ui.jsx';
import {
  IconChevLeft, IconChevRight, IconPlus, IconShieldCheck,
} from '../components/icons.jsx';
import { VACATIONS, EMPLOYEES } from '../data/mockData.js';

export default function VacationsScreen({ state = 'data' }) {
  const [openApprove, setOpenApprove] = useState(null);
  if (state === 'loading')
    return (
      <div className="p-6 space-y-4">
        <div className="h-[520px] shimmer rounded-xl" />
      </div>
    );
  if (state === 'empty')
    return (
      <div className="p-6">
        <Card>
          <EmptyState
            title="Sin vacaciones programadas"
            hint="Cuando alguien solicite vacaciones aparecerán acá."
          />
        </Card>
      </div>
    );

  const days = Array.from({ length: 30 }).map((_, i) => i + 1);
  const dayOfWeek = (d) => new Date(2026, 3, d).getDay();
  const monthStart = dayOfWeek(1) === 0 ? 6 : dayOfWeek(1) - 1;
  const cells = [...Array(monthStart).fill(null), ...days];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="p-6 grid grid-cols-[1fr_320px] gap-4 h-full">
      <Card pad={false} className="flex flex-col overflow-hidden">
        <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100">
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 rounded-md hover:bg-slate-100 flex items-center justify-center">
              <IconChevLeft size={14} />
            </button>
            <div className="text-[16px] font-semibold text-slate-900">Abril 2026</div>
            <button className="w-8 h-8 rounded-md hover:bg-slate-100 flex items-center justify-center">
              <IconChevRight size={14} />
            </button>
          </div>
          <div className="flex items-center gap-3 text-[11.5px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-brand-500" />
              Aprobadas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-sm bg-brand-200" />
              Pendientes
            </span>
            <Btn size="sm" Icon={IconPlus}>
              Solicitud
            </Btn>
          </div>
        </div>

        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => (
            <div
              key={d}
              className="px-3 py-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wide"
            >
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 flex-1 auto-rows-[1fr]">
          {cells.map((d, i) => (
            <div key={i} className="border-r border-b border-slate-100 p-1.5 min-h-[100px] relative">
              {d && (
                <>
                  <div
                    className={`num text-[11.5px] font-semibold ${
                      [2, 17].includes(d) ? 'text-emerald-700' : 'text-slate-700'
                    }`}
                  >
                    {String(d).padStart(2, '0')}
                    {[2, 17].includes(d) && (
                      <span className="ml-1 text-[10px] text-emerald-600 font-normal">feriado</span>
                    )}
                  </div>
                  <div className="space-y-1 mt-1">
                    {VACATIONS.filter((v) => d >= v.from && d <= v.to)
                      .slice(0, 3)
                      .map((v) => {
                        const isStart = d === v.from;
                        const isEnd = d === v.to;
                        const tone =
                          v.status === 'approved'
                            ? 'bg-brand-500 text-white'
                            : 'bg-brand-200 text-brand-800';
                        return (
                          <div
                            key={v.id}
                            onClick={() => v.status === 'pending' && setOpenApprove(v)}
                            className={`text-[10.5px] font-medium px-1.5 py-0.5 truncate cursor-pointer ${tone} ${
                              isStart ? 'rounded-l-md' : ''
                            } ${isEnd ? 'rounded-r-md' : ''} ${
                              !isStart && !isEnd ? 'rounded-none' : ''
                            }`}
                          >
                            {isStart
                              ? v.empleado.name.split(' ')[0] +
                                ' ' +
                                v.empleado.name.split(' ')[1][0] +
                                '.'
                              : '·'}
                          </div>
                        );
                      })}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="space-y-4 overflow-auto">
        <Card pad={false}>
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div className="text-[13.5px] font-semibold text-slate-900">Solicitudes pendientes</div>
            <Badge tone="warning">
              {VACATIONS.filter((v) => v.status === 'pending').length}
            </Badge>
          </div>
          <div className="divide-y divide-slate-100">
            {VACATIONS.filter((v) => v.status === 'pending').map((v) => (
              <div key={v.id} className="p-3 flex items-start gap-2.5">
                <Avatar emp={v.empleado} size={30} />
                <div className="flex-1 min-w-0">
                  <div className="text-[12.5px] font-semibold text-slate-900">
                    {v.empleado.name}
                  </div>
                  <div className="text-[11.5px] text-slate-500 num">
                    {String(v.from).padStart(2, '0')}/04 → {String(v.to).padStart(2, '0')}/04 ·{' '}
                    {v.to - v.from + 1} días
                  </div>
                  <div className="flex gap-1.5 mt-2">
                    <button
                      onClick={() => setOpenApprove(v)}
                      className="text-[11.5px] font-semibold text-brand-700 hover:underline"
                    >
                      Revisar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card pad={false}>
          <div className="px-4 py-3 border-b border-slate-100">
            <div className="text-[13.5px] font-semibold text-slate-900">Saldos por empleado</div>
            <div className="text-[11.5px] text-slate-500">año 2026</div>
          </div>
          <div className="divide-y divide-slate-100">
            {EMPLOYEES.slice(0, 5).map((e) => {
              const total = 14;
              const used = Math.floor((e.id * 7) % 14);
              const pct = used / total;
              return (
                <div key={e.id} className="p-3">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Avatar emp={e} size={24} />
                    <div className="flex-1 text-[12.5px] font-medium text-slate-900 truncate">
                      {e.name}
                    </div>
                    <div className="num text-[12px] text-slate-600 font-semibold">
                      {total - used}/{total}d
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-brand-100 overflow-hidden">
                    <div className="h-full bg-brand-500" style={{ width: `${pct * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {openApprove && <ApproveModal v={openApprove} onClose={() => setOpenApprove(null)} />}
    </div>
  );
}

function ApproveModal({ v, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6"
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl shadow-lift w-full max-w-md">
        <div className="p-5">
          <div className="flex items-center gap-3">
            <Avatar emp={v.empleado} size={42} />
            <div>
              <div className="text-[15px] font-semibold text-slate-900">{v.empleado.name}</div>
              <div className="text-[12px] text-slate-500">
                {v.empleado.position} · {v.empleado.area}
              </div>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="label">Días solicitados</div>
              <div className="num text-[18px] font-bold text-slate-900 mt-1">
                {v.to - v.from + 1}
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <div className="label">Saldo previo</div>
              <div className="num text-[18px] font-bold text-slate-900 mt-1">14</div>
            </div>
            <div className="bg-brand-50 rounded-lg p-3">
              <div className="label">Saldo si aprobás</div>
              <div className="num text-[18px] font-bold text-brand-700 mt-1">
                {14 - (v.to - v.from + 1)}
              </div>
            </div>
          </div>
          <div className="mt-4 text-[12.5px]">
            <div className="label mb-1">Período</div>
            <div className="num text-slate-900">
              {String(v.from).padStart(2, '0')}/04/2026 →{' '}
              {String(v.to).padStart(2, '0')}/04/2026
            </div>
          </div>
          <div className="mt-4">
            <label className="label">Comentario (opcional)</label>
            <textarea
              rows={3}
              placeholder="Para el legajo del empleado…"
              className="w-full mt-1.5 p-3 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            />
          </div>
          <div className="mt-3 flex items-center gap-2 p-2.5 rounded-md bg-amber-50 border border-amber-100 text-[12px] text-amber-900">
            <IconShieldCheck size={14} className="text-amber-700 flex-shrink-0" />
            Al aprobar, el sistema firma digitalmente la solicitud con tu usuario.
          </div>
        </div>
        <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
          <Btn variant="secondary" onClick={onClose}>
            Rechazar
          </Btn>
          <Btn variant="gold" Icon={IconShieldCheck}>
            Aprobar y firmar
          </Btn>
        </div>
      </div>
    </div>
  );
}
