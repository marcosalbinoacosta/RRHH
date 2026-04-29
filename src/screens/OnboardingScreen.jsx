import { useState } from 'react';
import { Card, Btn, Badge, Avatar } from '../components/ui.jsx';
import {
  IconPlus, IconCake, IconCheck, IconAlert, IconClock, IconChevRight,
  IconShieldCheck, IconUser,
} from '../components/icons.jsx';
import { ONBOARDINGS } from '../data/mockData.js';

const STAGE_LABELS = {
  preIngreso: 'Pre-ingreso',
  dia1: 'Día 1',
  semana1: 'Primera semana',
  mes1: 'Primer mes',
};

const STAGE_ORDER = ['preIngreso', 'dia1', 'semana1', 'mes1'];

export default function OnboardingScreen() {
  const [selected, setSelected] = useState(ONBOARDINGS[0]);

  const total = ONBOARDINGS.length;
  const atrasados = ONBOARDINGS.filter((o) =>
    o.tasks.some((t) => t.status === 'late')
  ).length;
  const avgProgress = Math.round(
    ONBOARDINGS.reduce((a, o) => a + o.progress, 0) / total
  );
  const completedThisMonth = 4;

  return (
    <div className="p-6 space-y-5 max-w-[1280px] mx-auto">
      <div className="grid grid-cols-4 gap-4">
        <KpiCard
          label="Onboardings activos"
          value={total}
          sub="6 ingresos · abril"
          tone="brand"
        />
        <KpiCard
          label="Progreso promedio"
          value={`${avgProgress}%`}
          sub="cohort actual"
          tone="info"
        />
        <KpiCard
          label="Atrasados"
          value={atrasados}
          sub={`${atrasados > 0 ? 'requieren atención' : 'todo en orden'}`}
          tone={atrasados > 0 ? 'warning' : 'success'}
        />
        <KpiCard
          label="Completados (mes)"
          value={completedThisMonth}
          sub="100% checklist"
          tone="success"
        />
      </div>

      <div className="grid grid-cols-[1fr_460px] gap-4">
        <Card pad={false} className="overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-semibold text-slate-900">Cohort activo</div>
              <div className="text-[12px] text-slate-500">click para ver checklist completo</div>
            </div>
            <Btn size="sm" Icon={IconPlus}>
              Nuevo onboarding
            </Btn>
          </div>
          <div className="divide-y divide-slate-100">
            {ONBOARDINGS.map((o) => (
              <OnboardingRow
                key={o.id}
                o={o}
                selected={selected.id === o.id}
                onClick={() => setSelected(o)}
              />
            ))}
          </div>
        </Card>

        <OnboardingDetail o={selected} />
      </div>
    </div>
  );
}

function KpiCard({ label, value, sub, tone = 'slate' }) {
  const colors = {
    brand: 'text-brand-700',
    info: 'text-sky-700',
    warning: 'text-amber-700',
    success: 'text-emerald-700',
    slate: 'text-slate-900',
  };
  return (
    <Card pad={false} className="p-5">
      <div className="label">{label}</div>
      <div className={`num text-[28px] font-bold mt-2 leading-none tracking-tight ${colors[tone]}`}>
        {value}
      </div>
      <div className="text-[12px] text-slate-500 mt-2">{sub}</div>
    </Card>
  );
}

function OnboardingRow({ o, selected, onClick }) {
  const hasLate = o.tasks.some((t) => t.status === 'late');
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-5 py-3.5 flex items-center gap-3 ${
        selected ? 'bg-brand-50' : 'hover:bg-slate-50'
      }`}
    >
      <Avatar emp={o.empleado} size={36} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-[13px] font-semibold text-slate-900 truncate">
            {o.empleado.name}
          </div>
          {hasLate && (
            <Badge tone="warning">
              <IconAlert size={10} /> Atrasado
            </Badge>
          )}
        </div>
        <div className="text-[11.5px] text-slate-500 truncate">
          {o.empleado.position} · {o.empleado.sucursal.name}
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full ${hasLate ? 'bg-amber-500' : 'bg-brand-500'}`}
              style={{ width: `${o.progress}%` }}
            />
          </div>
          <span className="num text-[11px] text-slate-600 font-semibold w-12 text-right">
            {o.progress}%
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1 flex-shrink-0">
        <div className="text-[11px] text-slate-400 uppercase tracking-wide">Día</div>
        <div className="num text-[13px] text-slate-900 font-bold">
          {o.day}
          <span className="text-slate-400 text-[11px] font-normal">/{o.totalDays}</span>
        </div>
      </div>
    </button>
  );
}

function OnboardingDetail({ o }) {
  const tasksByStage = STAGE_ORDER.reduce((acc, s) => {
    acc[s] = o.tasks.filter((t) => t.stage === s);
    return acc;
  }, {});

  return (
    <div className="space-y-3 sticky top-6">
      <Card pad={false}>
        <div className="p-5 brand-grad text-white rounded-t-xl relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><g fill='%23ffffff'><rect x='17' y='5' width='6' height='30' rx='1'/><rect x='5' y='17' width='30' height='6' rx='1'/></g></svg>")`,
              backgroundSize: '60px 60px',
            }}
          />
          <div className="relative flex items-center gap-3">
            <div
              className="w-14 h-14 rounded-full text-white font-bold flex items-center justify-center text-[18px] border-2 border-white/40 flex-shrink-0"
              style={{ background: o.empleado.color }}
            >
              {o.empleado.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[15px] font-semibold leading-tight">{o.empleado.name}</div>
              <div className="text-[12px] opacity-80 mt-0.5">
                {o.empleado.position} · {o.empleado.area}
              </div>
              <div className="text-[11.5px] opacity-70 mt-0.5">
                Inicio: {o.startDate} · {o.empleado.sucursal.name}
              </div>
            </div>
          </div>
          <div className="relative mt-4 grid grid-cols-3 gap-3">
            <DetailStat label="Día" value={`${o.day}/${o.totalDays}`} />
            <DetailStat label="Progreso" value={`${o.progress}%`} />
            <DetailStat label="Atrasadas" value={o.late} highlight={o.late > 0} />
          </div>
        </div>
        <div className="p-4 grid grid-cols-2 gap-3 text-[12px]">
          <div>
            <div className="label mb-1">Manager</div>
            <div className="flex items-center gap-2">
              <Avatar emp={o.manager} size={22} />
              <span className="text-slate-900 font-medium truncate">{o.manager.name}</span>
            </div>
          </div>
          <div>
            <div className="label mb-1">Buddy</div>
            <div className="flex items-center gap-2">
              <Avatar emp={o.buddy} size={22} />
              <span className="text-slate-900 font-medium truncate">{o.buddy.name}</span>
            </div>
          </div>
        </div>
      </Card>

      <Card pad={false}>
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
          <div className="text-[13px] font-semibold text-slate-900">Checklist</div>
          <span className="text-[11.5px] text-slate-500 num">
            {o.completed} de {o.tasks.length} completas
          </span>
        </div>
        <div>
          {STAGE_ORDER.map((stage, idx) => {
            const tasks = tasksByStage[stage];
            const done = tasks.filter((t) => t.status === 'done').length;
            const pct = (done / tasks.length) * 100;
            return (
              <div key={stage} className="border-b border-slate-100 last:border-b-0">
                <div className="px-4 py-2.5 flex items-center gap-2.5 bg-slate-50/50">
                  <div className="w-5 h-5 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-700 flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="text-[12px] font-semibold text-slate-700 flex-1">
                    {STAGE_LABELS[stage]}
                  </div>
                  <span className="text-[11px] text-slate-500 num">
                    {done}/{tasks.length}
                  </span>
                  <div className="w-12 h-1 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full bg-brand-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className="px-4 py-1">
                  {tasks.map((t) => (
                    <TaskRow key={t.id} t={t} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function DetailStat({ label, value, highlight }) {
  return (
    <div
      className="rounded-lg px-3 py-2"
      style={{
        background: highlight ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255,255,255,0.10)',
        border: highlight
          ? '1px solid rgba(245, 158, 11, 0.4)'
          : '1px solid rgba(255,255,255,0.18)',
      }}
    >
      <div className="text-[10px] uppercase tracking-wide opacity-70">{label}</div>
      <div className="num text-[18px] font-bold leading-none mt-1">{value}</div>
    </div>
  );
}

function TaskRow({ t }) {
  const icon = t.status === 'done'
    ? <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center"><IconCheck size={12} /></div>
    : t.status === 'late'
    ? <div className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center"><IconAlert size={11} /></div>
    : <div className="w-5 h-5 rounded-full border-2 border-slate-300" />;

  return (
    <div className="py-2 flex items-center gap-2.5">
      {icon}
      <div
        className={`flex-1 text-[12.5px] ${
          t.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-800'
        }`}
      >
        {t.task}
      </div>
      <span className="text-[10.5px] text-slate-500 px-2 py-0.5 rounded bg-slate-100 font-semibold">
        {t.owner}
      </span>
    </div>
  );
}
