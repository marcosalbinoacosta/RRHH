import { useState } from 'react';
import { Card, Btn, Badge, Avatar, EmptyState, SkeletonRow } from '../components/ui.jsx';
import {
  IconCalendar, IconSync, IconAlert, IconFingerprint, IconMore, IconX,
} from '../components/icons.jsx';
import { CLOCKINGS, fmtHours } from '../data/mockData.js';

export default function ClockingsScreen({ state = 'data' }) {
  const [editing, setEditing] = useState(null);

  if (state === 'loading')
    return (
      <div className="p-6">
        <Card pad={false}>
          <div className="p-4">
            <table className="tbl w-full">
              <tbody>
                {Array.from({ length: 14 }).map((_, i) => (
                  <SkeletonRow key={i} cols={8} />
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    );
  if (state === 'empty')
    return (
      <div className="p-6">
        <Card>
          <EmptyState
            title="Sin marcaciones en este rango"
            hint="Sincronizá el reloj ZKTeco o ampliá el rango de fechas."
            action={<Btn Icon={IconSync}>Sincronizar reloj</Btn>}
          />
        </Card>
      </div>
    );

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <Btn variant="secondary" size="sm" Icon={IconCalendar}>
          01/04/2026 → 30/04/2026
        </Btn>
        <Btn variant="secondary" size="sm">
          Empleado · todos
        </Btn>
        <Btn variant="secondary" size="sm">
          Área · todas
        </Btn>
        <Btn variant="secondary" size="sm">
          Estado · todos
        </Btn>
        <div className="flex-1" />
        <span className="text-[11.5px] text-slate-500 num flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Última sincronización: hace 4 minutos
        </span>
        <Btn Icon={IconSync} size="sm">
          Sincronizar reloj ZKTeco
        </Btn>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <Card pad={false} className="p-4">
          <div className="label">Total marcaciones</div>
          <div className="num text-[22px] font-bold mt-1.5">1.486</div>
        </Card>
        <Card pad={false} className="p-4">
          <div className="label">OK</div>
          <div className="num text-[22px] font-bold mt-1.5 text-emerald-700">1.421</div>
        </Card>
        <Card pad={false} className="p-4">
          <div className="label">Anómalas</div>
          <div className="num text-[22px] font-bold mt-1.5 text-amber-700">42</div>
        </Card>
        <Card pad={false} className="p-4">
          <div className="label">Sin egreso</div>
          <div className="num text-[22px] font-bold mt-1.5 text-red-700">23</div>
        </Card>
      </div>

      <Card pad={false} className="overflow-hidden">
        <table className="tbl w-full">
          <thead>
            <tr>
              <th>Empleado</th>
              <th>Fecha</th>
              <th>Entrada</th>
              <th>Salida</th>
              <th className="text-right">Horas</th>
              <th>Fuente</th>
              <th>Estado</th>
              <th className="w-10"></th>
            </tr>
          </thead>
          <tbody>
            {CLOCKINGS.slice(0, 18).map((c) => (
              <tr key={c.id} onClick={() => setEditing(c)} className="cursor-pointer">
                <td>
                  <div className="flex items-center gap-2.5">
                    <Avatar emp={c.empleado} size={26} />
                    <div className="font-medium text-slate-900">{c.empleado.name}</div>
                  </div>
                </td>
                <td className="num text-slate-700">{c.fecha}</td>
                <td className={`num ${c.estado === 'anomala' ? 'text-amber-700 font-semibold' : 'text-slate-700'}`}>
                  {c.entrada}
                </td>
                <td className={`num ${c.estado === 'sin_egreso' ? 'text-red-700 font-bold' : 'text-slate-700'}`}>
                  {c.salida}
                </td>
                <td className="num text-slate-900 font-semibold text-right">
                  {c.horas ? fmtHours(c.horas) : '—'}
                </td>
                <td>
                  <Badge tone={c.fuente === 'ZKTeco' ? 'slate' : 'info'}>
                    {c.fuente === 'ZKTeco' ? (
                      <>
                        <IconFingerprint size={10} /> ZKTeco
                      </>
                    ) : (
                      'manual'
                    )}
                  </Badge>
                </td>
                <td>
                  {c.estado === 'OK' && (
                    <span className="inline-flex items-center gap-1.5 text-[12px] text-emerald-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      OK
                    </span>
                  )}
                  {c.estado === 'anomala' && (
                    <Badge tone="warning">
                      <IconAlert size={10} /> Anómala
                    </Badge>
                  )}
                  {c.estado === 'sin_egreso' && (
                    <Badge tone="error">
                      <IconAlert size={10} /> Sin egreso
                    </Badge>
                  )}
                </td>
                <td>
                  <button className="text-slate-400 hover:text-slate-700">
                    <IconMore size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {editing && <EditClockingModal c={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}

function EditClockingModal({ c, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-lift w-full max-w-md"
      >
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <div className="text-[14px] font-semibold text-slate-900">Editar marcación</div>
            <div className="text-[12px] text-slate-500">
              {c.empleado.name} · {c.fecha}
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <IconX size={16} />
          </button>
        </div>
        <div className="p-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11.5px] font-semibold text-slate-700">Entrada</label>
              <input
                defaultValue={c.entrada}
                className="num w-full h-9 px-3 mt-1 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-[11.5px] font-semibold text-slate-700">Salida</label>
              <input
                defaultValue={c.salida === '—' ? '17:30' : c.salida}
                className="num w-full h-9 px-3 mt-1 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="text-[11.5px] font-semibold text-slate-700">
              Motivo del cambio (queda en auditoría)
            </label>
            <textarea
              rows={3}
              defaultValue="El empleado avisó que se olvidó de marcar la salida."
              className="w-full p-3 mt-1 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            />
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-md p-3 text-[12px] text-amber-900 flex gap-2">
            <IconAlert size={14} className="flex-shrink-0 mt-0.5" />
            <div>
              El cambio queda registrado con tu usuario, fecha y motivo. No se puede borrar.
            </div>
          </div>
        </div>
        <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
          <Btn variant="secondary" onClick={onClose}>
            Cancelar
          </Btn>
          <Btn>Guardar y auditar</Btn>
        </div>
      </div>
    </div>
  );
}
