import { useState, useMemo } from 'react';
import { Card, Btn, Badge, Avatar } from '../components/ui.jsx';
import {
  IconPlus, IconCheck, IconX, IconClock, IconShieldCheck, IconAlert,
  IconFile, IconSearch, IconChevRight, IconCalendar,
} from '../components/icons.jsx';
import { PERMISOS, PERMISO_TIPOS, EMPLOYEES } from '../data/mockData.js';

const TONES = {
  brand: 'bg-brand-50 text-brand-700 border-brand-100',
  sky: 'bg-sky-50 text-sky-700 border-sky-100',
  red: 'bg-red-50 text-red-700 border-red-100',
  amber: 'bg-amber-50 text-amber-700 border-amber-100',
  slate: 'bg-slate-50 text-slate-700 border-slate-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export default function PermisosScreen() {
  const [tab, setTab] = useState('pendientes');
  const [selectedId, setSelectedId] = useState(PERMISOS.find((p) => p.status === 'pending')?.id);
  const [showRequest, setShowRequest] = useState(false);
  const [search, setSearch] = useState('');

  const tipoMap = useMemo(
    () => Object.fromEntries(PERMISO_TIPOS.map((t) => [t.id, t])),
    []
  );

  const filtered = useMemo(() => {
    let r = PERMISOS;
    if (tab === 'pendientes') r = r.filter((p) => p.status === 'pending');
    if (tab === 'aprobados') r = r.filter((p) => p.status === 'approved');
    if (tab === 'rechazados') r = r.filter((p) => p.status === 'rejected');
    if (search) {
      const lq = search.toLowerCase();
      r = r.filter(
        (p) =>
          p.empleado.name.toLowerCase().includes(lq) ||
          tipoMap[p.tipo].label.toLowerCase().includes(lq)
      );
    }
    return r;
  }, [tab, search, tipoMap]);

  const selected = filtered.find((p) => p.id === selectedId) || filtered[0];

  const counts = {
    pendientes: PERMISOS.filter((p) => p.status === 'pending').length,
    aprobados: PERMISOS.filter((p) => p.status === 'approved').length,
    rechazados: PERMISOS.filter((p) => p.status === 'rejected').length,
  };

  const TABS = [
    { id: 'pendientes', label: 'Pendientes', count: counts.pendientes },
    { id: 'aprobados', label: 'Aprobados', count: counts.aprobados },
    { id: 'rechazados', label: 'Rechazados', count: counts.rechazados },
    { id: 'todos', label: 'Todos', count: PERMISOS.length },
  ];

  return (
    <div className="p-6 space-y-5 max-w-[1280px] mx-auto">
      <KpiBar counts={counts} />

      <div className="grid grid-cols-[1fr_440px] gap-4 items-start">
        <Card pad={false} className="overflow-hidden">
          <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 bg-slate-100 rounded-md p-0.5">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-3 h-7 rounded text-[11.5px] font-semibold flex items-center gap-1.5 ${
                    tab === t.id ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'
                  }`}
                >
                  {t.label}
                  <span
                    className={`num text-[10px] px-1.5 py-0.5 rounded-full ${
                      tab === t.id ? 'bg-brand-100 text-brand-700' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {t.count}
                  </span>
                </button>
              ))}
            </div>
            <div className="relative w-56">
              <IconSearch
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar empleado o tipo…"
                className="w-full h-8 pl-8 pr-3 rounded-md border border-slate-200 text-[12.5px] focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
            </div>
            <Btn size="sm" Icon={IconPlus} onClick={() => setShowRequest(true)}>
              Solicitar permiso
            </Btn>
          </div>
          <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
            {filtered.length === 0 && (
              <div className="px-5 py-12 text-center text-slate-400 text-[12.5px]">
                Sin solicitudes en este filtro
              </div>
            )}
            {filtered.map((p) => (
              <PermisoRow
                key={p.id}
                p={p}
                tipo={tipoMap[p.tipo]}
                selected={selected?.id === p.id}
                onClick={() => setSelectedId(p.id)}
              />
            ))}
          </div>
        </Card>

        <PermisoDetail permiso={selected} tipoMap={tipoMap} />
      </div>

      {showRequest && (
        <NewRequestModal tipoMap={tipoMap} onClose={() => setShowRequest(false)} />
      )}
    </div>
  );
}

function KpiBar({ counts }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      <KpiCard label="Pendientes de firma" value={counts.pendientes} sub="requieren aprobación" tone="warning" />
      <KpiCard label="Aprobados (mes)" value={counts.aprobados} sub="abril 2026" tone="success" />
      <KpiCard label="Rechazados" value={counts.rechazados} sub="con motivo" tone="error" />
      <KpiCard label="Tiempo promedio de aprobación" value="4.2h" sub="meta interna · 24h" tone="brand" />
    </div>
  );
}

function KpiCard({ label, value, sub, tone }) {
  const colors = {
    warning: 'text-amber-700',
    success: 'text-emerald-700',
    error: 'text-red-700',
    brand: 'text-brand-700',
  };
  return (
    <Card pad={false} className="p-5">
      <div className="label">{label}</div>
      <div className={`num text-[28px] font-bold mt-2 leading-none tracking-tight ${colors[tone] || 'text-slate-900'}`}>
        {value}
      </div>
      <div className="text-[12px] text-slate-500 mt-2">{sub}</div>
    </Card>
  );
}

function PermisoRow({ p, tipo, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-5 py-3.5 flex items-start gap-3 ${
        selected ? 'bg-brand-50' : 'hover:bg-slate-50'
      }`}
    >
      <Avatar emp={p.empleado} size={36} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className="text-[13px] font-semibold text-slate-900 truncate">
            {p.empleado.name}
          </div>
          <span className="text-[11px] text-slate-500">· {p.empleado.area}</span>
        </div>
        <div className="flex items-center gap-1.5 mt-1">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${TONES[tipo.tone]}`}>
            <span>{tipo.emoji}</span> {tipo.short}
          </span>
          <span className="text-[11.5px] text-slate-500 num">
            {p.desde}
            {p.hasta !== p.desde && ` → ${p.hasta}`}
          </span>
          <span className="text-[11px] text-slate-400">· {p.diasHoras}</span>
        </div>
        <div className="text-[11.5px] text-slate-500 mt-1 truncate">{p.motivo}</div>
      </div>
      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
        <StatusBadge status={p.status} />
        <span className="text-[10.5px] text-slate-400 num">{p.submittedAt}</span>
      </div>
    </button>
  );
}

function StatusBadge({ status }) {
  if (status === 'pending')
    return (
      <Badge tone="warning">
        <IconClock size={10} /> Pendiente
      </Badge>
    );
  if (status === 'approved')
    return (
      <Badge gold>
        <IconShieldCheck size={10} /> Aprobado
      </Badge>
    );
  return (
    <Badge tone="error">
      <IconX size={10} /> Rechazado
    </Badge>
  );
}

function PermisoDetail({ permiso, tipoMap }) {
  const [showApprove, setShowApprove] = useState(false);
  const [showReject, setShowReject] = useState(false);
  if (!permiso) return null;
  const tipo = tipoMap[permiso.tipo];

  return (
    <div className="space-y-3 sticky top-6">
      <Card pad={false} className="overflow-hidden">
        <div className={`p-5 border-b ${TONES[tipo.tone]}`}>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[22px] flex-shrink-0 shadow-sm">
              {tipo.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[15px] font-semibold leading-tight">{tipo.label}</div>
              <div className="text-[11.5px] opacity-70 mt-0.5">{tipo.desc}</div>
            </div>
            <StatusBadge status={permiso.status} />
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <Avatar emp={permiso.empleado} size={40} />
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-semibold text-slate-900 leading-tight">
                {permiso.empleado.name}
              </div>
              <div className="text-[11.5px] text-slate-500">
                {permiso.empleado.position} · {permiso.empleado.sucursal.name}
              </div>
              <div className="text-[11px] text-slate-400 num">
                Legajo {permiso.empleado.legajo}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <Field label="Desde" value={permiso.desde} />
            <Field label="Hasta" value={permiso.hasta} />
            <Field label="Duración" value={permiso.diasHoras} highlight />
            <Field label="Solicitud" value={permiso.submittedAt} mono />
          </div>

          <div>
            <div className="label mb-1.5">Motivo</div>
            <div className="text-[12.5px] text-slate-700 leading-relaxed bg-slate-50 rounded-md p-3 border border-slate-100">
              {permiso.motivo}
            </div>
          </div>

          {permiso.adjunto && (
            <div>
              <div className="label mb-1.5">Adjunto</div>
              <button className="w-full flex items-center gap-2.5 p-2.5 rounded-md border border-slate-200 hover:bg-slate-50 text-left">
                <div className="w-8 h-9 rounded bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0">
                  <IconFile size={14} className="text-slate-500" />
                </div>
                <div className="flex-1 text-[12.5px] text-slate-700 truncate">
                  {permiso.adjunto}
                </div>
                <IconChevRight size={14} className="text-slate-400" />
              </button>
            </div>
          )}

          <div className="pt-3 border-t border-slate-100">
            <div className="label mb-1.5">Aprobador</div>
            <div className="flex items-center gap-2.5">
              <Avatar emp={permiso.aprobador} size={28} />
              <div className="flex-1 min-w-0">
                <div className="text-[12.5px] font-semibold text-slate-900 truncate">
                  {permiso.aprobador.name}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  Responsable de {permiso.aprobador.area}
                </div>
              </div>
            </div>
          </div>

          {permiso.status === 'approved' && (
            <ApprovedBlock permiso={permiso} />
          )}
          {permiso.status === 'rejected' && (
            <RejectedBlock permiso={permiso} />
          )}
        </div>

        {permiso.status === 'pending' && (
          <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2 bg-slate-50/50">
            <Btn variant="secondary" size="sm" onClick={() => setShowReject(true)}>
              Rechazar
            </Btn>
            <Btn variant="gold" size="sm" Icon={IconShieldCheck} onClick={() => setShowApprove(true)}>
              Aprobar y firmar
            </Btn>
          </div>
        )}
      </Card>

      {showApprove && (
        <ApproveModal permiso={permiso} tipo={tipo} onClose={() => setShowApprove(false)} />
      )}
      {showReject && (
        <RejectModal permiso={permiso} tipo={tipo} onClose={() => setShowReject(false)} />
      )}
    </div>
  );
}

function Field({ label, value, mono, highlight }) {
  return (
    <div>
      <div className="label mb-1">{label}</div>
      <div
        className={`text-[13px] ${mono ? 'num' : ''} ${
          highlight ? 'font-bold text-brand-700' : 'text-slate-900 font-medium'
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function ApprovedBlock({ permiso }) {
  return (
    <div
      className="rounded-lg p-3 flex items-start gap-3 border"
      style={{ background: 'linear-gradient(180deg,#FBF3DC,#F3E5B6)', borderColor: '#E5CB91' }}
    >
      <div className="w-9 h-9 rounded-lg gold-grad flex items-center justify-center flex-shrink-0">
        <IconShieldCheck size={16} className="text-white" />
      </div>
      <div className="flex-1">
        <div className="text-[12.5px] font-semibold gold-fg">
          Aprobado y firmado digitalmente
        </div>
        <div className="text-[11.5px] text-gold-700/80 mt-0.5 leading-snug">
          Por {permiso.approvedBy} · {permiso.approvedAt}
        </div>
        <div className="text-[10.5px] text-gold-700/70 mt-0.5 num">
          Firma: {permiso.signatureId}
        </div>
      </div>
    </div>
  );
}

function RejectedBlock({ permiso }) {
  return (
    <div className="rounded-lg p-3 bg-red-50 border border-red-100">
      <div className="flex items-center gap-2">
        <IconX size={14} className="text-red-700 flex-shrink-0" />
        <div className="text-[12.5px] font-semibold text-red-800">Rechazado</div>
      </div>
      <div className="text-[11.5px] text-red-700/80 mt-1 leading-snug">
        Por {permiso.rejectedBy} · {permiso.rejectedAt}
      </div>
      <div className="text-[12px] text-red-900 mt-2 leading-relaxed bg-white/60 rounded p-2">
        {permiso.rejectionReason}
      </div>
    </div>
  );
}

// ─────────── modals ───────────

function ApproveModal({ permiso, tipo, onClose }) {
  return (
    <ModalShell onClose={onClose}>
      <div className="p-5">
        <div className="w-11 h-11 rounded-xl gold-grad flex items-center justify-center mb-3 shadow-sm">
          <IconShieldCheck size={20} className="text-white" />
        </div>
        <div className="text-[16px] font-semibold text-slate-900">¿Aprobar y firmar?</div>
        <div className="text-[13px] text-slate-600 mt-2 leading-relaxed">
          Vas a aprobar el {tipo.label.toLowerCase()} de <b>{permiso.empleado.name}</b> por{' '}
          <span className="num">{permiso.diasHoras}</span>. La solicitud queda firmada
          digitalmente con tu usuario y fecha — el empleado recibe la notificación al instante.
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-md p-3 mt-4 text-[12px] text-amber-900 flex gap-2">
          <IconAlert size={14} className="flex-shrink-0 mt-0.5 text-amber-700" />
          <div>La firma queda registrada en auditoría con tu usuario, IP y timestamp. No se puede revertir.</div>
        </div>
      </div>
      <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
        <Btn variant="secondary" onClick={onClose}>
          Cancelar
        </Btn>
        <Btn variant="gold" Icon={IconShieldCheck} onClick={onClose}>
          Aprobar y firmar
        </Btn>
      </div>
    </ModalShell>
  );
}

function RejectModal({ permiso, tipo, onClose }) {
  return (
    <ModalShell onClose={onClose}>
      <div className="p-5">
        <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center mb-3">
          <IconX size={20} className="text-red-700" />
        </div>
        <div className="text-[16px] font-semibold text-slate-900">Rechazar solicitud</div>
        <div className="text-[13px] text-slate-600 mt-2">
          {tipo.label} de <b>{permiso.empleado.name}</b> · {permiso.diasHoras}
        </div>
        <div className="mt-4">
          <label className="label">Motivo del rechazo (visible para el empleado)</label>
          <textarea
            rows={3}
            placeholder="Ej: por favor reagendá para una semana sin entregables…"
            className="w-full mt-1.5 p-3 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
          />
        </div>
      </div>
      <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
        <Btn variant="secondary" onClick={onClose}>
          Cancelar
        </Btn>
        <Btn variant="danger" onClick={onClose}>
          Confirmar rechazo
        </Btn>
      </div>
    </ModalShell>
  );
}

function NewRequestModal({ tipoMap, onClose }) {
  const [tipoId, setTipoId] = useState('salida');
  const tipo = tipoMap[tipoId];
  const tipos = Object.values(tipoMap);
  const me = EMPLOYEES[10];

  return (
    <ModalShell onClose={onClose} maxWidth="max-w-2xl">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <div className="text-[15px] font-semibold text-slate-900">Solicitar permiso</div>
          <div className="text-[12px] text-slate-500">El responsable de tu área lo va a recibir por mail y en la app</div>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
          <IconX size={16} />
        </button>
      </div>
      <div className="p-5 space-y-5">
        <div>
          <div className="label mb-2">Tipo de permiso</div>
          <div className="grid grid-cols-3 gap-2">
            {tipos.map((t) => (
              <button
                key={t.id}
                onClick={() => setTipoId(t.id)}
                className={`text-left p-2.5 rounded-lg border transition-all ${
                  tipoId === t.id
                    ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-100'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[18px]">{t.emoji}</span>
                  <span className="text-[12.5px] font-semibold text-slate-900">{t.short}</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1 leading-snug">{t.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Desde</label>
            <input
              defaultValue="28/04/2026"
              className="num w-full h-10 px-3 mt-1.5 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            />
          </div>
          <div>
            <label className="label">Hasta</label>
            <input
              defaultValue="28/04/2026"
              className="num w-full h-10 px-3 mt-1.5 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="label">Motivo</label>
          <textarea
            rows={3}
            placeholder={`Contale al responsable de tu área por qué necesitás este ${tipo.label.toLowerCase()}…`}
            className="w-full mt-1.5 p-3 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
          />
        </div>

        <div>
          <label className="label">Adjuntar comprobante (opcional)</label>
          <div className="mt-1.5 border-2 border-dashed border-slate-200 rounded-md p-4 text-center text-[12px] text-slate-500 hover:border-brand-300 hover:bg-brand-50/30 cursor-pointer">
            <IconFile size={20} className="mx-auto text-slate-400 mb-1.5" />
            Arrastrá un archivo o <span className="text-brand-700 font-semibold">elegí uno</span>
            <div className="text-[11px] text-slate-400 mt-0.5">PDF, JPG, PNG · hasta 5 MB</div>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-md bg-brand-50 border border-brand-100 text-[12px] text-brand-800">
          <IconShieldCheck size={14} className="flex-shrink-0 text-brand-600" />
          <div>
            Esta solicitud se envía a <b>{me.name}</b> (responsable de {me.area}). Vas a recibir
            una notificación cuando tenga respuesta.
          </div>
        </div>
      </div>
      <div className="px-5 py-3 border-t border-slate-100 flex justify-end gap-2">
        <Btn variant="secondary" onClick={onClose}>
          Cancelar
        </Btn>
        <Btn Icon={IconCheck} onClick={onClose}>
          Enviar solicitud
        </Btn>
      </div>
    </ModalShell>
  );
}

function ModalShell({ children, onClose, maxWidth = 'max-w-md' }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-xl shadow-lift w-full ${maxWidth}`}
      >
        {children}
      </div>
    </div>
  );
}
