import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Btn, Badge, EmptyState } from '../components/ui.jsx';
import {
  IconChevLeft, IconShieldCheck, IconMail, IconEdit, IconFile, IconUpload, IconDownload,
} from '../components/icons.jsx';
import { EMPLOYEES, DOCS } from '../data/mockData.js';

export default function EmployeeDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState('documentos');

  const e = EMPLOYEES.find((x) => String(x.id) === String(id)) || EMPLOYEES[0];

  const tabs = [
    { id: 'datos', label: 'Datos personales' },
    { id: 'laboral', label: 'Laboral' },
    { id: 'documentos', label: 'Documentos' },
    { id: 'vacaciones', label: 'Vacaciones' },
    { id: 'marcaciones', label: 'Marcaciones' },
    { id: 'sanciones', label: 'Sanciones' },
    { id: 'capacitaciones', label: 'Capacitaciones' },
  ];
  const yrs = new Date().getFullYear() - e.ingresoDate.getFullYear();

  return (
    <div className="p-6 max-w-[1280px] mx-auto">
      <button
        onClick={() => navigate('/empleados')}
        className="flex items-center gap-1.5 text-[12.5px] text-slate-500 hover:text-slate-700 mb-4"
      >
        <IconChevLeft size={14} /> Volver a Empleados
      </button>

      <Card pad={false} className="overflow-hidden">
        <div className="h-20 brand-grad relative">
          <div
            className="absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><g fill='%23ffffff'><rect x='17' y='5' width='6' height='30' rx='1'/><rect x='5' y='17' width='30' height='6' rx='1'/></g></svg>")`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>
        <div className="px-6 pb-5 flex items-end gap-5 -mt-10">
          <div
            className="w-20 h-20 rounded-full text-white font-bold flex items-center justify-center text-[26px] border-4 border-white shadow-card flex-shrink-0"
            style={{ background: e.color }}
          >
            {e.initials}
          </div>
          <div className="flex-1 pb-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-[22px] font-semibold text-slate-900 tracking-tight">{e.name}</h1>
              <Badge gold>
                <IconShieldCheck size={11} /> Identidad verificada
              </Badge>
            </div>
            <div className="text-[13px] text-slate-600 mt-0.5">
              {e.position} · {e.area}
            </div>
            <div className="flex items-center gap-4 mt-2 text-[12px] text-slate-500 flex-wrap">
              <span className="num">Legajo {e.legajo}</span>
              <span>·</span>
              <span className="num">CUIL {e.cuil}</span>
              <span>·</span>
              <span>{e.sucursal?.name || '—'}</span>
              <span>·</span>
              <span>
                Ingreso <span className="num">{e.ingreso}</span> ({yrs} años)
              </span>
              <span>·</span>
              <Badge tone={e.contract === 'Permanente' ? 'brand' : 'warning'}>{e.contract}</Badge>
            </div>
          </div>
          <div className="flex gap-2 pb-1">
            <Btn variant="secondary" size="sm" Icon={IconMail}>
              Mensaje
            </Btn>
            <Btn size="sm" Icon={IconEdit}>
              Editar
            </Btn>
          </div>
        </div>

        <div className="px-6 border-t border-slate-100 flex items-center gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`h-11 px-3 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                tab === t.id
                  ? 'border-brand-600 text-brand-700'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Card>

      <div className="mt-5">
        {tab === 'documentos' && <DocsTab />}
        {tab === 'datos' && <DatosTab e={e} />}
        {tab !== 'documentos' && tab !== 'datos' && (
          <Card>
            <EmptyState
              title={tabs.find((x) => x.id === tab).label}
              hint="Contenido pendiente — esta sección se completa en la próxima iteración."
            />
          </Card>
        )}
      </div>
    </div>
  );
}

function Field({ label, value, mono }) {
  return (
    <div>
      <div className="label mb-1">{label}</div>
      <div className={`text-[13.5px] text-slate-900 ${mono ? 'num' : ''}`}>{value}</div>
    </div>
  );
}

function DatosTab({ e }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <Card className="col-span-2">
        <div className="text-[14px] font-semibold text-slate-900 mb-4">Datos personales</div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          <Field label="Nombre completo" value={e.name} />
          <Field label="CUIL" value={e.cuil} mono />
          <Field label="Email" value={e.email} />
          <Field label="Teléfono" value={e.phone} mono />
          <Field label="Fecha de nacimiento" value={`${e.birthday}/1988`} mono />
          <Field label="Domicilio" value="Av. Boyacá 543, CABA" />
        </div>
      </Card>
      <Card>
        <div className="text-[14px] font-semibold text-slate-900 mb-4">
          Contacto de emergencia
        </div>
        <Field label="Nombre" value="María Pereyra" />
        <div className="mt-3">
          <Field label="Vínculo" value="Cónyuge" />
        </div>
        <div className="mt-3">
          <Field label="Teléfono" value="11 4523-8910" mono />
        </div>
      </Card>
    </div>
  );
}

function DocsTab() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <Card pad={false} className="col-span-2 overflow-hidden">
        <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100">
          <div>
            <div className="text-[14px] font-semibold text-slate-900">Documentos</div>
            <div className="text-[12px] text-slate-500">
              {DOCS.length} archivos · 2 con firma digital pendiente
            </div>
          </div>
          <div className="flex gap-2">
            <Btn variant="secondary" size="sm" Icon={IconUpload}>
              Subir
            </Btn>
            <Btn variant="gold" size="sm" Icon={IconShieldCheck}>
              Solicitar firma
            </Btn>
          </div>
        </div>
        <table className="tbl w-full">
          <thead>
            <tr>
              <th>Documento</th>
              <th>Tipo</th>
              <th>Carga</th>
              <th>Estado</th>
              <th className="w-24">Acción</th>
            </tr>
          </thead>
          <tbody>
            {DOCS.map((d, i) => (
              <tr key={i}>
                <td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-10 rounded bg-slate-100 border border-slate-200 flex items-center justify-center">
                      <IconFile size={14} className="text-slate-500" />
                    </div>
                    <div className="font-medium text-slate-900">{d.name}</div>
                  </div>
                </td>
                <td className="text-slate-600">{d.type}</td>
                <td className="num text-slate-600">{d.date}</td>
                <td>
                  {d.status === 'firmado' && (
                    <Badge gold>
                      <IconShieldCheck size={11} /> Firmado
                    </Badge>
                  )}
                  {d.status === 'pendiente' && <Badge tone="warning">Pendiente firma</Badge>}
                  {d.status === 'vencido' && <Badge tone="error">Vencido</Badge>}
                </td>
                <td>
                  {d.status === 'pendiente' ? (
                    <button className="text-[12px] text-brand-700 font-semibold hover:underline">
                      Solicitar →
                    </button>
                  ) : (
                    <button className="text-slate-400 hover:text-slate-700 p-1">
                      <IconDownload size={14} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="space-y-4">
        <Card>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl gold-grad flex items-center justify-center flex-shrink-0">
              <IconShieldCheck size={22} className="text-white" />
            </div>
            <div>
              <div className="text-[13.5px] font-semibold text-slate-900">Legajo verificado</div>
              <div className="text-[12px] text-slate-500 mt-0.5">
                Última validación: 02/04/2026 · 5 documentos firmados con cadena de custodia.
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="text-[14px] font-semibold text-slate-900 mb-3">Resumen del legajo</div>
          <div className="space-y-2.5 text-[12.5px]">
            <Stat label="Documentos totales" value="7" />
            <Stat label="Firmados" value="5" tone="gold" />
            <Stat label="Pendientes de firma" value="1" tone="warning" />
            <Stat label="Vencidos" value="1" tone="error" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function Stat({ label, value, tone }) {
  const colors = { gold: 'text-gold-700', warning: 'text-amber-700', error: 'text-red-700' };
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-600">{label}</span>
      <span className={`num font-semibold ${colors[tone] || 'text-slate-900'}`}>{value}</span>
    </div>
  );
}
