import { useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  IconHome, IconUsers, IconClock, IconCalc, IconReceipt, IconCalendar,
  IconBuilding, IconFile, IconShieldCheck, IconSearch, IconBell, IconLogOut,
  IconStar, IconCake, IconClipboard, IconAward,
  LatinaLogo,
} from './icons.jsx';
import { signOut } from '../auth.js';
import { EMPLOYEES, TENANT } from '../data/mockData.js';

const NAV_ITEMS = [
  { id: 'dashboard', path: '/', label: 'Inicio', Icon: IconHome, group: 'principal' },
  { id: 'feed', path: '/comunicacion', label: 'Comunicación', Icon: IconStar, badge: '3', group: 'principal' },
  { id: 'employees', path: '/empleados', label: 'Empleados', Icon: IconUsers, group: 'personas' },
  { id: 'onboarding', path: '/onboarding', label: 'Onboarding', Icon: IconCake, badge: '6', group: 'personas' },
  { id: 'performance', path: '/desempeno', label: 'Desempeño', Icon: IconAward, group: 'personas' },
  { id: 'vacations', path: '/vacaciones', label: 'Vacaciones', Icon: IconCalendar, badge: '2', group: 'personas' },
  { id: 'permisos', path: '/permisos', label: 'Permisos y licencias', Icon: IconClipboard, badge: '5', group: 'personas' },
  { id: 'clockings', path: '/marcaciones', label: 'Marcaciones', Icon: IconClock, badge: '3', group: 'tiempo' },
  { id: 'calc', path: '/calculo', label: 'Cálculo de horas', Icon: IconCalc, group: 'tiempo' },
  { id: 'export', path: '/preliquidacion', label: 'Pre-liquidación', Icon: IconReceipt, group: 'tiempo' },
  { id: 'orgchart', path: '/organigrama', label: 'Organigrama', Icon: IconBuilding, group: 'organizacion' },
  { id: 'firma', path: '#', label: 'Firma digital', Icon: IconShieldCheck, group: 'organizacion' },
];

const NAV_GROUPS = [
  { id: 'principal', label: 'Principal' },
  { id: 'personas', label: 'Personas' },
  { id: 'tiempo', label: 'Tiempo y liquidación' },
  { id: 'organizacion', label: 'Organización' },
];

const activos = EMPLOYEES.filter((e) => e.estado === 'Activo').length;
const bajas = EMPLOYEES.filter((e) => e.estado === 'Baja').length;

const TITLES = {
  '/': ['Inicio', `Resumen del día · 25/04/2026 · ${TENANT.name}`],
  '/comunicacion': ['Comunicación interna', 'Feed de la compañía · ' + activos + ' miembros'],
  '/empleados': ['Empleados', `${activos} activos · ${bajas} bajas este año`],
  '/onboarding': ['Onboarding', '6 ingresos activos · 2 atrasados'],
  '/desempeno': ['Desempeño', 'Ciclo Q1 2026 · cierre 30/04 · 118 de 165 completadas'],
  '/marcaciones': ['Marcaciones', `Reloj ZKTeco · ${activos} empleados`],
  '/calculo': ['Cálculo de horas', 'Período abril 2026'],
  '/preliquidacion': ['Pre-liquidación', 'Período cerrado · listo para contador'],
  '/vacaciones': ['Vacaciones', '6 eventos este mes · 2 pendientes'],
  '/permisos': ['Permisos y licencias', '5 pendientes de firma · tiempo promedio 4.2 hs'],
  '/organigrama': ['Organigrama', `Estructura · ${activos} empleados · 5 niveles jerárquicos`],
};

function SidebarItem({ Icon, label, active, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 h-9 rounded-md text-[13px] font-medium transition-colors ${
        active ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      <Icon size={16} className={active ? 'text-brand-700' : 'text-slate-500'} />
      <span className="flex-1 text-left">{label}</span>
      {badge && (
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
            active ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-700'
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="w-[224px] h-full bg-white border-r border-slate-200 flex flex-col flex-shrink-0">
      <div className="h-[60px] px-4 flex items-center border-b border-slate-200">
        <LatinaLogo size={26} />
      </div>
      <div className="flex-1 overflow-y-auto pt-3 pb-2">
        {NAV_GROUPS.map((g, gi) => (
          <div key={g.id} className={`px-3 ${gi === 0 ? '' : 'pt-3'}`}>
            <div className="label px-3 pb-1.5">{g.label}</div>
            {NAV_ITEMS.filter((i) => i.group === g.id).map((i) => (
              <SidebarItem
                key={i.id}
                Icon={i.Icon}
                label={i.label}
                badge={i.badge}
                active={isActive(i.path)}
                onClick={() => i.path !== '#' && navigate(i.path)}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-auto px-3 pb-4 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-md">
          <div className="w-8 h-8 rounded-full bg-brand-700 text-white flex items-center justify-center text-[11px] font-bold">
            CL
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12.5px] font-semibold text-slate-900 truncate">Carolina Llanos</div>
            <div className="text-[11px] text-slate-500 truncate">RRHH · Admin</div>
          </div>
          <button
            onClick={() => {
              signOut();
              navigate('/login');
            }}
            title="Cerrar sesión"
            className="w-7 h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-brand-700 hover:bg-brand-50"
          >
            <IconLogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title, subtitle, actions }) {
  return (
    <div className="h-[60px] flex items-center justify-between px-6 border-b border-slate-200 bg-white flex-shrink-0">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-[18px] font-semibold text-slate-900 leading-tight">{title}</h1>
          {subtitle && <div className="text-[12px] text-slate-500 mt-0.5">{subtitle}</div>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 h-9 px-3 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-[13px] text-slate-600">
          <IconSearch size={14} />
          <span>Buscar empleados, legajos, acciones…</span>
          <span className="ml-6 flex items-center gap-1">
            <kbd>⌘</kbd>
            <kbd>K</kbd>
          </span>
        </button>
        <button className="w-9 h-9 rounded-md hover:bg-slate-100 flex items-center justify-center relative">
          <IconBell size={17} className="text-slate-600" />
          <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-brand-600" />
        </button>
        {actions}
      </div>
    </div>
  );
}

export function Shell() {
  const location = useLocation();
  const path = '/' + location.pathname.split('/')[1];
  let [title, subtitle] = TITLES[location.pathname] || TITLES[path] || ['', ''];

  // employee detail title comes from page itself — fallback here
  if (location.pathname.startsWith('/empleados/') && location.pathname !== '/empleados') {
    [title, subtitle] = ['Empleado', ''];
  }

  return (
    <div className="h-screen w-full flex bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title={title} subtitle={subtitle} />
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
