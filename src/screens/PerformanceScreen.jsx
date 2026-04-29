import { useState } from 'react';
import { Card, Btn, Badge, Avatar } from '../components/ui.jsx';
import {
  IconAward, IconCheck, IconClock, IconAlert, IconChevRight,
  IconShieldCheck, IconDownload, IconFilter,
} from '../components/icons.jsx';
import { PERF_CYCLE, PERF_REVIEWS, COMPETENCIAS } from '../data/mockData.js';

export default function PerformanceScreen() {
  const [selected, setSelected] = useState(PERF_REVIEWS[0]);
  const completionPct = Math.round((PERF_CYCLE.completed / PERF_CYCLE.totalReviews) * 100);

  return (
    <div className="p-6 space-y-5 max-w-[1280px] mx-auto">
      <CycleHeader cycle={PERF_CYCLE} pct={completionPct} />

      <div className="grid grid-cols-[1fr_440px] gap-4 items-start">
        <NineBox reviews={PERF_REVIEWS} selectedId={selected?.id} onSelect={setSelected} />
        <ReviewDetail review={selected} />
      </div>
    </div>
  );
}

function CycleHeader({ cycle, pct }) {
  return (
    <Card className="!p-5">
      <div className="flex items-center gap-5">
        <div className="w-14 h-14 rounded-xl gold-grad flex items-center justify-center flex-shrink-0 shadow-soft">
          <IconAward size={26} className="text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="text-[18px] font-semibold text-slate-900">
              Ciclo de evaluación · {cycle.name}
            </div>
            <Badge tone="brand">En curso</Badge>
          </div>
          <div className="text-[12.5px] text-slate-500 mt-1">
            Inicio <span className="num">{cycle.start}</span> · cierre{' '}
            <span className="num">{cycle.deadline}</span> · calibración{' '}
            <span className="num">{cycle.calibrationDate}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Btn variant="ghost" size="sm" Icon={IconFilter}>
            Filtrar equipo
          </Btn>
          <Btn variant="secondary" size="sm" Icon={IconDownload}>
            Exportar
          </Btn>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[2fr_repeat(3,1fr)] gap-0 pt-4 border-t border-slate-100">
        <div className="px-4 border-r border-slate-100">
          <div className="label">Avance del ciclo</div>
          <div className="flex items-baseline gap-2 mt-1.5">
            <div className="num text-[24px] font-bold text-slate-900 leading-none">{pct}%</div>
            <div className="text-[11.5px] text-slate-500 num">
              {cycle.completed}/{cycle.totalReviews} revisiones
            </div>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-brand-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <CountBox label="Completadas" value={cycle.completed} color="text-emerald-700" />
        <CountBox label="En curso" value={cycle.inProgress} color="text-sky-700" />
        <CountBox label="Pendientes" value={cycle.pending} color="text-amber-700" />
      </div>
    </Card>
  );
}

function CountBox({ label, value, color }) {
  return (
    <div className="text-center px-2 border-r border-slate-100 last:border-r-0">
      <div className="label">{label}</div>
      <div className={`num text-[24px] font-bold mt-1.5 ${color}`}>{value}</div>
    </div>
  );
}

// ─────────── 9-box grid ───────────

const BOX_LABELS = {
  '3-3': { label: 'Estrellas', tone: 'bg-emerald-100 text-emerald-800' },
  '3-2': { label: 'Alto desempeño', tone: 'bg-emerald-50 text-emerald-700' },
  '3-1': { label: 'Especialistas', tone: 'bg-sky-50 text-sky-700' },
  '2-3': { label: 'Futuros líderes', tone: 'bg-emerald-50 text-emerald-700' },
  '2-2': { label: 'Core', tone: 'bg-slate-100 text-slate-700' },
  '2-1': { label: 'Sólidos', tone: 'bg-slate-50 text-slate-600' },
  '1-3': { label: 'Diamantes en bruto', tone: 'bg-amber-50 text-amber-700' },
  '1-2': { label: 'En desarrollo', tone: 'bg-amber-50 text-amber-700' },
  '1-1': { label: 'Bajo rendimiento', tone: 'bg-red-50 text-red-700' },
};

function NineBox({ reviews, selectedId, onSelect }) {
  // build 3x3 buckets, perf is x (1-3 left to right), pot is y (3 top, 1 bottom)
  const cells = [];
  for (let pot = 3; pot >= 1; pot--) {
    for (let perf = 1; perf <= 3; perf++) {
      const key = `${perf}-${pot}`;
      const items = reviews.filter((r) => r.perfBucket === perf && r.potBucket === pot);
      cells.push({ key, perf, pot, items, ...BOX_LABELS[key] });
    }
  }

  return (
    <Card pad={false} className="overflow-hidden">
      <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
        <div>
          <div className="text-[14px] font-semibold text-slate-900">9-Box · Desempeño × Potencial</div>
          <div className="text-[12px] text-slate-500">
            distribución del talento del ciclo · click un nombre para ver el detalle
          </div>
        </div>
        <Badge tone="brand">{reviews.length} revisiones</Badge>
      </div>

      <div className="p-5">
        <div className="grid" style={{ gridTemplateColumns: '24px 1fr', gridTemplateRows: '1fr 24px', gap: 8 }}>
          {/* Y axis */}
          <div className="flex flex-col-reverse items-center justify-around text-[10.5px] font-semibold text-slate-500 uppercase tracking-wide" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
            <span>Bajo</span>
            <span>Medio</span>
            <span>Alto</span>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 grid-rows-3 gap-2">
            {cells.map((c) => (
              <NineBoxCell
                key={c.key}
                cell={c}
                selectedId={selectedId}
                onSelect={onSelect}
              />
            ))}
          </div>

          {/* Y axis label */}
          <div></div>
          <div className="flex justify-between text-[10.5px] font-semibold text-slate-500 uppercase tracking-wide px-2">
            <span>Bajo</span>
            <span>Medio</span>
            <span>Alto</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500">
          <span>← Desempeño →</span>
          <span>↑ Potencial</span>
        </div>
      </div>
    </Card>
  );
}

function NineBoxCell({ cell, selectedId, onSelect }) {
  return (
    <div className={`rounded-lg p-2.5 min-h-[100px] flex flex-col ${cell.tone}`}>
      <div className="text-[10.5px] font-semibold opacity-80 mb-1.5">{cell.label}</div>
      <div className="flex flex-wrap gap-1">
        {cell.items.length === 0 && (
          <span className="text-[10px] opacity-50">—</span>
        )}
        {cell.items.map((r) => (
          <button
            key={r.id}
            onClick={() => onSelect(r)}
            title={`${r.empleado.name} · ${r.empleado.position}`}
            className={`flex items-center gap-1.5 bg-white/80 hover:bg-white border border-white/40 rounded-md px-1.5 py-1 transition-all ${
              selectedId === r.id ? 'ring-2 ring-brand-500 shadow-sm' : ''
            }`}
          >
            <div
              className="w-5 h-5 rounded-full text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0"
              style={{ background: r.empleado.color }}
            >
              {r.empleado.initials}
            </div>
            <span className="text-[11px] font-medium text-slate-800 truncate max-w-[80px]">
              {r.empleado.name.split(' ')[0]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────── radar chart + detail panel ───────────

function ReviewDetail({ review }) {
  if (!review) return null;
  const { empleado, manager, scores, overall, status, anchor } = review;

  return (
    <div className="space-y-3 sticky top-6">
      <Card pad={false} className="overflow-hidden">
        <div className="p-5 brand-grad text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><g fill='%23ffffff'><rect x='17' y='5' width='6' height='30' rx='1'/><rect x='5' y='17' width='30' height='6' rx='1'/></g></svg>")`,
              backgroundSize: '60px 60px',
            }}
          />
          <div className="relative flex items-center gap-3">
            <div
              className="w-14 h-14 rounded-full text-white font-bold flex items-center justify-center text-[18px] border-2 border-white/40 flex-shrink-0"
              style={{ background: empleado.color }}
            >
              {empleado.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[15px] font-semibold leading-tight">{empleado.name}</div>
              <div className="text-[12px] opacity-80 mt-0.5">
                {empleado.position} · {empleado.area}
              </div>
              <div className="text-[11.5px] opacity-70 mt-0.5">
                Manager: {manager.name}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] uppercase opacity-70 tracking-wide">Score</div>
              <div className="num text-[26px] font-bold leading-none mt-0.5">{overall}</div>
            </div>
          </div>
          <div className="relative mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11.5px]" style={{ background: 'rgba(229,203,145,0.18)', border: '1px solid rgba(229,203,145,0.4)', color: '#E5CB91' }}>
            <IconShieldCheck size={12} /> {anchor}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[13px] font-semibold text-slate-900">Competencias</div>
            <StatusBadge status={status} />
          </div>
          <RadarChart scores={scores} />
          <div className="mt-4 space-y-2">
            {scores.map((s) => (
              <div key={s.id} className="flex items-center gap-3">
                <div className="text-[12.5px] text-slate-700 flex-1">{s.label}</div>
                <div className="flex items-center gap-2 w-32">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-brand-500"
                      style={{ width: `${(s.value / 5) * 100}%` }}
                    />
                  </div>
                  <span className="num text-[12px] text-slate-900 font-semibold w-8 text-right">
                    {s.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <div className="text-[12.5px] font-semibold text-slate-900 mb-2">
          Comentario del manager
        </div>
        <div className="text-[12.5px] text-slate-600 leading-relaxed">
          {empleado.name.split(' ')[0]} demostró progreso sostenido en{' '}
          <strong>{scores[0].label.toLowerCase()}</strong> y{' '}
          <strong>{scores[2].label.toLowerCase()}</strong> durante el trimestre. El próximo ciclo
          enfocaremos en oportunidades de mentoría y delegación.
        </div>
        <div className="mt-3 flex gap-2">
          <Btn variant="secondary" size="sm">
            Ver historial
          </Btn>
          <Btn size="sm" Icon={IconShieldCheck}>
            Firmar revisión
          </Btn>
        </div>
      </Card>
    </div>
  );
}

function StatusBadge({ status }) {
  if (status === 'completed')
    return (
      <Badge tone="success">
        <IconCheck size={10} /> Completada
      </Badge>
    );
  if (status === 'in_progress')
    return (
      <Badge tone="info">
        <IconClock size={10} /> En curso
      </Badge>
    );
  return (
    <Badge tone="warning">
      <IconAlert size={10} /> Pendiente
    </Badge>
  );
}

function RadarChart({ scores }) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 80;
  const n = scores.length;

  // points for the data polygon
  const angle = (i) => -Math.PI / 2 + (i / n) * Math.PI * 2;
  const point = (i, value, max = 5) => {
    const r = (value / max) * radius;
    return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))];
  };

  const grid = [1, 2, 3, 4, 5].map((v) => {
    const pts = scores
      .map((_, i) => point(i, v).map((n) => n.toFixed(1)).join(','))
      .join(' ');
    return <polygon key={v} points={pts} fill="none" stroke="#E2E8F0" strokeWidth={v === 5 ? 1.2 : 0.6} />;
  });

  const axes = scores.map((_, i) => {
    const [x, y] = point(i, 5);
    return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#E2E8F0" strokeWidth={0.6} />;
  });

  const dataPoints = scores.map((s, i) => point(i, s.value));
  const dataPath = dataPoints.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');

  const labels = scores.map((s, i) => {
    const [x, y] = point(i, 5.65);
    return (
      <text
        key={s.id}
        x={x}
        y={y}
        fontSize="10"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#64748B"
        fontWeight="600"
      >
        {s.label}
      </text>
    );
  });

  return (
    <div className="flex justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {grid}
        {axes}
        <polygon points={dataPath} fill="rgba(107, 37, 133, 0.18)" stroke="#6B2585" strokeWidth="1.5" strokeLinejoin="round" />
        {dataPoints.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" stroke="#6B2585" strokeWidth="2" />
        ))}
        {labels}
      </svg>
    </div>
  );
}
