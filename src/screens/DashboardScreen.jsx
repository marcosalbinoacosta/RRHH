import { Card, Btn, Badge, Avatar, EmptyState } from '../components/ui.jsx';
import {
  IconArrowUp, IconArrowDown, IconBeach, IconAlert, IconClipboard, IconCake,
  IconAward, IconUpload,
} from '../components/icons.jsx';
import { PENDINGS, BIRTHDAYS, ANNIVERSARIES, EMPLOYEES, AREAS } from '../data/mockData.js';

function KpiCard({ label, value, sub, trend }) {
  return (
    <Card pad={false} className="p-5">
      <div className="label">{label}</div>
      <div className="flex items-baseline gap-2 mt-2">
        <div className="num text-[28px] font-bold text-slate-900 leading-none tracking-tight">{value}</div>
        {sub && <div className="text-[12px] text-slate-500 num">{sub}</div>}
      </div>
      {trend && (
        <div
          className={`mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold ${
            trend.dir === 'up' ? 'text-emerald-700' : 'text-amber-700'
          }`}
        >
          {trend.dir === 'up' ? <IconArrowUp size={11} /> : <IconArrowDown size={11} />}
          {trend.value}
          <span className="text-slate-500 font-normal ml-1">{trend.note}</span>
        </div>
      )}
    </Card>
  );
}

// Deterministic per-area attendance breakdown — readable signal:
// presentes / vacaciones / licencia / ausentes
function attendanceByArea() {
  const hash = (s) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  };
  return AREAS.map((area) => {
    const employees = EMPLOYEES.filter((e) => e.area === area && e.estado === 'Activo');
    const total = employees.length;
    if (!total) return null;
    const seed = hash(area);
    const r = (n) => ((seed * (n + 7) * 9301 + 49297) % 233280) / 233280;
    const vacaciones = total >= 5 ? Math.round(r(1) * 2) : r(1) < 0.4 ? 1 : 0;
    const licencia = total >= 4 && r(2) < 0.45 ? 1 : 0;
    const ausentes = r(3) < 0.55 ? 1 : 0;
    const presentes = Math.max(0, total - vacaciones - licencia - ausentes);
    return { area, total, presentes, vacaciones, licencia, ausentes };
  })
    .filter(Boolean)
    .sort((a, b) => b.total - a.total);
}

function AttendanceLegend() {
  const items = [
    { color: 'bg-emerald-500', label: 'Presentes' },
    { color: 'bg-brand-400', label: 'Vacaciones' },
    { color: 'bg-amber-400', label: 'Licencia' },
    { color: 'bg-slate-300', label: 'Ausentes' },
  ];
  return (
    <div className="flex items-center gap-3 text-[11px] text-slate-500">
      {items.map((it) => (
        <span key={it.label} className="inline-flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-sm ${it.color}`} />
          {it.label}
        </span>
      ))}
    </div>
  );
}

function AsistenciaPorAreaChart() {
  const rows = attendanceByArea();
  return (
    <div className="space-y-2 mt-1">
      {rows.map((row) => {
        const pct = (n) => (n / row.total) * 100;
        const presPct = Math.round(pct(row.presentes));
        return (
          <div
            key={row.area}
            className="grid grid-cols-[110px_1fr_84px] gap-3 items-center group"
          >
            <div className="text-[12.5px] text-slate-700 font-medium truncate">{row.area}</div>
            <div className="h-7 rounded-md overflow-hidden flex bg-slate-100 ring-1 ring-slate-200/60">
              {row.presentes > 0 && (
                <div
                  className="bg-emerald-500 transition-all"
                  style={{ width: `${pct(row.presentes)}%` }}
                  title={`${row.presentes} presentes`}
                />
              )}
              {row.vacaciones > 0 && (
                <div
                  className="bg-brand-400"
                  style={{ width: `${pct(row.vacaciones)}%` }}
                  title={`${row.vacaciones} vacaciones`}
                />
              )}
              {row.licencia > 0 && (
                <div
                  className="bg-amber-400"
                  style={{ width: `${pct(row.licencia)}%` }}
                  title={`${row.licencia} licencia`}
                />
              )}
              {row.ausentes > 0 && (
                <div
                  className="bg-slate-300"
                  style={{ width: `${pct(row.ausentes)}%` }}
                  title={`${row.ausentes} ausentes`}
                />
              )}
            </div>
            <div className="flex items-baseline justify-end gap-1.5">
              <span className="num text-[12.5px] text-slate-900 font-semibold">
                {row.presentes}/{row.total}
              </span>
              <span className="num text-[10.5px] text-slate-400">{presPct}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function DashboardScreen({ state = 'data' }) {
  if (state === 'loading') return <DashboardLoading />;
  if (state === 'empty') return <DashboardEmpty />;
  return (
    <div className="p-6 max-w-[1440px] mx-auto space-y-5">
      <div className="grid grid-cols-4 gap-4">
        <KpiCard label="Presentes hoy" value="138/165" sub="83,6%" trend={{ dir: 'up', value: '+4', note: 'vs ayer' }} />
        <KpiCard label="Ausencias semana" value="7" sub="5 con justificativo" trend={{ dir: 'down', value: '-2', note: 'vs sem. anterior' }} />
        <KpiCard label="Horas extras (mes)" value="342 hs" sub="34 empleados" trend={{ dir: 'up', value: '+48 hs', note: 'vs marzo' }} />
        <KpiCard label="Vacaciones próx. 30d" value="12" sub="4 pendientes aprobar" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-[14px] font-semibold text-slate-900">Asistencia por área</div>
              <div className="text-[12px] text-slate-500">hoy · 25/04/2026 · 138 de 165 presentes</div>
            </div>
            <AttendanceLegend />
          </div>
          <AsistenciaPorAreaChart />
        </Card>

        <Card pad={false}>
          <div className="px-5 pt-5 pb-3 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-semibold text-slate-900">Pendientes</div>
              <div className="text-[12px] text-slate-500">requieren tu atención</div>
            </div>
            <Badge tone="brand">{PENDINGS.length}</Badge>
          </div>
          <div className="divide-y divide-slate-100">
            {PENDINGS.slice(0, 5).map((p, i) => (
              <div key={i} className="px-5 py-3 flex items-start gap-3 hover:bg-slate-50">
                <div className="mt-0.5">
                  {p.kind === 'vacaciones' && <IconBeach size={15} className="text-brand-600" />}
                  {p.kind === 'marcacion' && <IconAlert size={15} className="text-amber-600" />}
                  {p.kind === 'contrato' && <IconClipboard size={15} className="text-sky-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] text-slate-900 leading-snug">
                    <span className="font-semibold">{p.who.name}</span> ·{' '}
                    <span className="text-slate-600">{p.detail}</span>
                  </div>
                  <div className="text-[11.5px] text-slate-400 mt-0.5">{p.when}</div>
                </div>
                <button className="text-[11.5px] text-brand-700 font-semibold hover:underline">
                  Revisar
                </button>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 border-t border-slate-100">
            <button className="text-[12.5px] text-brand-700 font-semibold hover:underline">
              Ver todos los pendientes →
            </button>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <IconCake size={15} className="text-brand-600" />
            <div className="text-[14px] font-semibold text-slate-900">Cumpleaños del mes</div>
            <span className="text-[12px] text-slate-400">abril</span>
          </div>
          <div className="space-y-2">
            {BIRTHDAYS.map((b) => (
              <div key={b.id} className="flex items-center gap-3">
                <Avatar emp={b} size={32} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-slate-900">{b.name}</div>
                  <div className="text-[11.5px] text-slate-500">
                    {b.position} · {b.area}
                  </div>
                </div>
                <div className="num text-[12px] text-slate-600 font-semibold">{b.birthday}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <IconAward size={15} className="text-gold-600" />
            <div className="text-[14px] font-semibold text-slate-900">Aniversarios laborales</div>
            <span className="text-[12px] text-slate-400">abril</span>
          </div>
          <div className="space-y-2">
            {ANNIVERSARIES.map((a) => (
              <div key={a.id} className="flex items-center gap-3">
                <Avatar emp={a} size={32} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-slate-900">{a.name}</div>
                  <div className="text-[11.5px] text-slate-500">{a.area}</div>
                </div>
                <Badge gold>{a.years} años</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function DashboardLoading() {
  return (
    <div className="p-6 max-w-[1440px] mx-auto space-y-5">
      <div className="grid grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <div className="h-3 w-20 shimmer rounded mb-3" />
            <div className="h-7 w-16 shimmer rounded" />
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        <Card className="col-span-2 h-[260px]">
          <div className="h-full shimmer rounded" />
        </Card>
        <Card className="h-[260px]">
          <div className="h-full shimmer rounded" />
        </Card>
      </div>
    </div>
  );
}

function DashboardEmpty() {
  return (
    <div className="p-6 max-w-[1440px] mx-auto">
      <Card>
        <EmptyState
          title="Configurá tu organización"
          hint="Importá empleados desde Excel o conectá el reloj ZKTeco para empezar a ver datos en el dashboard."
          action={<Btn Icon={IconUpload}>Importar empleados</Btn>}
        />
      </Card>
    </div>
  );
}
