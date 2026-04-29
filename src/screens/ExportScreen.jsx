import { Card, Btn, Badge, Avatar, EmptyState } from '../components/ui.jsx';
import { IconShieldCheck, IconFilter, IconDownload, IconCheck } from '../components/icons.jsx';
import { EMPLOYEES } from '../data/mockData.js';

export default function ExportScreen({ state = 'data' }) {
  if (state === 'loading')
    return (
      <div className="p-6 space-y-4">
        <div className="h-24 shimmer rounded-xl" />
        <div className="h-96 shimmer rounded-xl" />
      </div>
    );
  if (state === 'empty')
    return (
      <div className="p-6">
        <Card>
          <EmptyState
            title="No hay períodos cerrados"
            hint="Cerrá el cálculo de horas de un período para verlo acá listo para exportar."
            action={<Btn>Ir a Cálculo de horas</Btn>}
          />
        </Card>
      </div>
    );

  const totals = EMPLOYEES.filter((e) => e.estado === 'Activo').map((e, i) => {
    const ord = 168 + (i % 4) * 4;
    const ext50 = i % 5 === 0 ? 12 : (i % 3) * 3;
    const ext100 = i % 6 === 0 ? 6 : 0;
    const noct = i % 4 === 2 ? 8 : 0;
    const fer = i % 3 === 1 ? 16 : 0;
    const total = ord + ext50 + ext100 + noct + fer;
    return { e, ord, ext50, ext100, noct, fer, total };
  });
  const sumHs = (k) => totals.reduce((a, r) => a + r[k], 0);
  const totalHs = sumHs('total');
  const totalExt = sumHs('ext50') + sumHs('ext100');

  return (
    <div className="p-6 space-y-5 max-w-[1280px] mx-auto">
      <Card className="!p-5">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-xl gold-grad flex items-center justify-center flex-shrink-0 shadow-soft">
            <IconShieldCheck size={26} className="text-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <div className="text-[18px] font-semibold text-slate-900">
                Pre-liquidación · Abril 2026
              </div>
              <Badge gold>Período cerrado</Badge>
            </div>
            <div className="text-[12.5px] text-slate-500 mt-1">
              Cerrado el <span className="num">02/05/2026</span> a las{' '}
              <span className="num">14:32</span> · {totals.length} empleados · Cierre por Carolina Llanos
            </div>
          </div>
          <div className="text-right">
            <div className="label">Total horas del período</div>
            <div className="num text-[26px] font-bold text-slate-900 tracking-tight mt-0.5">
              {totalHs.toLocaleString('es-AR')}
              <span className="text-[14px] text-slate-400 font-semibold ml-1">hs</span>
            </div>
            <div className="num text-[12px] text-slate-500">
              {totals.length} empleados · {totalExt} hs extras
            </div>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-0 mt-5 pt-4 border-t border-slate-100">
          <CatTotal label="Ordinarias" hours={sumHs('ord')} color="text-brand-700" />
          <CatTotal label="Extras 50%" hours={sumHs('ext50')} color="text-amber-700" />
          <CatTotal label="Extras 100%" hours={sumHs('ext100')} color="text-red-700" />
          <CatTotal label="Nocturnas" hours={sumHs('noct')} color="text-sky-700" />
          <CatTotal label="Feriados" hours={sumHs('fer')} color="text-emerald-700" />
        </div>
      </Card>

      <div className="grid grid-cols-[1fr_280px] gap-4">
        <Card pad={false} className="overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-semibold text-slate-900">Horas por empleado</div>
              <div className="text-[11.5px] text-slate-500">
                El contador recibe estas horas y aplica los valores hora del convenio
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                placeholder="Buscar empleado…"
                className="h-8 px-3 rounded-md border border-slate-200 text-[12.5px] w-48 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
              />
              <Btn variant="ghost" size="sm" Icon={IconFilter}>
                Filtros
              </Btn>
            </div>
          </div>
          <div className="max-h-[520px] overflow-auto">
            <table className="tbl w-full">
              <thead className="sticky top-0">
                <tr>
                  <th>Empleado</th>
                  <th>Leg.</th>
                  <th className="text-right">Ord.</th>
                  <th className="text-right">x50</th>
                  <th className="text-right">x100</th>
                  <th className="text-right">Noct</th>
                  <th className="text-right">Fer</th>
                  <th className="text-right">Total hs</th>
                </tr>
              </thead>
              <tbody>
                {totals.map((r) => (
                  <tr key={r.e.id}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <Avatar emp={r.e} size={24} />
                        <div>
                          <div className="font-medium text-slate-900 text-[12.5px]">{r.e.name}</div>
                          <div className="text-[11px] text-slate-500">{r.e.area}</div>
                        </div>
                      </div>
                    </td>
                    <td className="num text-slate-600">{r.e.legajo}</td>
                    <td className="num text-right">{r.ord}</td>
                    <td className={`num text-right ${r.ext50 ? 'text-amber-700' : 'text-slate-300'}`}>
                      {r.ext50 || '·'}
                    </td>
                    <td className={`num text-right ${r.ext100 ? 'text-red-700' : 'text-slate-300'}`}>
                      {r.ext100 || '·'}
                    </td>
                    <td className={`num text-right ${r.noct ? 'text-sky-700' : 'text-slate-300'}`}>
                      {r.noct || '·'}
                    </td>
                    <td className={`num text-right ${r.fer ? 'text-emerald-700' : 'text-slate-300'}`}>
                      {r.fer || '·'}
                    </td>
                    <td className="num text-right font-bold text-slate-900">{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-3">
          <Card>
            <div className="text-[13.5px] font-semibold text-slate-900 mb-3">
              Exportar a contador
            </div>
            <div className="space-y-1.5">
              <ExportItem name="Excel detallado" sub="Una hoja por empleado · día x día" ext="xlsx" />
              <ExportItem name="CSV plano" sub="1 fila por empleado" ext="csv" />
              <ExportItem name="Tango Gestión" sub="Formato Axoft nativo" ext="txt" />
              <ExportItem name="Bejerman Sueldos" sub="Importable directo" ext="txt" />
              <ExportItem name="PDF firmado" sub="Resumen de horas sellado" ext="pdf" gold />
            </div>
          </Card>

          <Card>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0">
                <IconCheck size={16} className="text-emerald-700" />
              </div>
              <div>
                <div className="text-[12.5px] font-semibold text-slate-900">
                  Enviado al contador
                </div>
                <div className="text-[11.5px] text-slate-500 mt-0.5">02/05/2026 · 14:32</div>
                <div className="text-[11.5px] text-slate-500">
                  contador@graficalatina.com.ar
                </div>
                <button className="text-[11.5px] text-brand-700 font-semibold hover:underline mt-2">
                  Reenviar →
                </button>
              </div>
            </div>
          </Card>

          <Card>
            <div className="text-[12.5px] font-semibold text-slate-900 mb-2">
              ¿Algo no cuadra?
            </div>
            <div className="text-[11.5px] text-slate-500 leading-relaxed">
              Reabrí el período para editar marcaciones. Queda registrado en auditoría con tu
              motivo.
            </div>
            <button className="text-[11.5px] text-brand-700 font-semibold hover:underline mt-2">
              Reabrir período →
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}

function CatTotal({ label, hours, color }) {
  return (
    <div className="text-center border-r border-slate-100 last:border-r-0 px-2">
      <div className="text-[10.5px] uppercase tracking-[0.06em] font-semibold text-slate-500">
        {label}
      </div>
      <div className={`num text-[20px] font-bold mt-1 ${color}`}>
        {hours.toLocaleString('es-AR')}
        <span className="text-[11px] text-slate-400 font-medium ml-1">hs</span>
      </div>
    </div>
  );
}

function ExportItem({ name, sub, ext, gold }) {
  return (
    <button className="w-full flex items-center gap-3 p-2.5 rounded-md hover:bg-slate-50 text-left group">
      <div
        className={`w-8 h-9 rounded flex items-center justify-center flex-shrink-0 ${
          gold ? 'gold-grad' : 'bg-slate-100 border border-slate-200'
        }`}
      >
        <span
          className={`text-[9px] font-bold tracking-wider ${gold ? 'text-white' : 'text-slate-600'}`}
        >
          {ext.toUpperCase()}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[12.5px] font-semibold text-slate-900 flex items-center gap-1.5">
          {name}
          {gold && <IconShieldCheck size={11} className="gold-fg" />}
        </div>
        <div className="text-[11px] text-slate-500">{sub}</div>
      </div>
      <IconDownload size={14} className="text-slate-400 group-hover:text-brand-700" />
    </button>
  );
}
