import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Btn, Badge, Avatar, EmptyState, SkeletonRow } from '../components/ui.jsx';
import {
  IconSearch, IconDownload, IconPlus, IconChevLeft, IconChevRight, IconMore,
} from '../components/icons.jsx';
import { EMPLOYEES, AREAS, CONTRACTS, SUCURSALES } from '../data/mockData.js';

const PAGE_SIZE = 25;

export default function EmployeesScreen({ state = 'data' }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [areaFilter, setAreaFilter] = useState(new Set());
  const [contractFilter, setContractFilter] = useState(new Set());
  const [sucursalFilter, setSucursalFilter] = useState(new Set());
  const [estadoFilter, setEstadoFilter] = useState('todos');
  const [page, setPage] = useState(1);

  const toggle = (set, setter, val) => {
    const n = new Set(set);
    n.has(val) ? n.delete(val) : n.add(val);
    setter(n);
    setPage(1);
  };

  const rows = useMemo(() => {
    let r = EMPLOYEES;
    if (q) {
      const lq = q.toLowerCase();
      r = r.filter((e) => (e.name + e.legajo + e.position).toLowerCase().includes(lq));
    }
    if (areaFilter.size) r = r.filter((e) => areaFilter.has(e.area));
    if (contractFilter.size) r = r.filter((e) => contractFilter.has(e.contract));
    if (sucursalFilter.size) r = r.filter((e) => sucursalFilter.has(e.sucursal.id));
    if (estadoFilter !== 'todos') r = r.filter((e) => e.estado.toLowerCase() === estadoFilter);
    return r;
  }, [q, areaFilter, contractFilter, sucursalFilter, estadoFilter]);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = rows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const clearFilters = () => {
    setAreaFilter(new Set());
    setContractFilter(new Set());
    setSucursalFilter(new Set());
    setEstadoFilter('todos');
    setQ('');
    setPage(1);
  };

  if (state === 'loading') return <EmployeesLoading />;
  if (state === 'empty')
    return (
      <div className="p-6 max-w-[1440px] mx-auto">
        <Card>
          <EmptyState
            title="Aún no cargaste empleados"
            hint="Importá un Excel o cargá el primero manualmente."
            action={<Btn Icon={IconPlus}>Nuevo empleado</Btn>}
          />
        </Card>
      </div>
    );

  return (
    <div className="flex h-full">
      <aside className="w-[230px] flex-shrink-0 border-r border-slate-200 bg-white p-4 overflow-y-auto">
        <div className="label mb-2">Estado</div>
        <div className="flex bg-slate-100 rounded-md p-0.5 mb-5">
          {[
            ['todos', 'Todos'],
            ['activo', 'Activos'],
            ['baja', 'Bajas'],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => {
                setEstadoFilter(k);
                setPage(1);
              }}
              className={`flex-1 h-7 rounded text-[11.5px] font-semibold ${
                estadoFilter === k ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="label mb-2">Sucursal</div>
        <div className="space-y-1 mb-5">
          {SUCURSALES.map((s) => {
            const count = EMPLOYEES.filter((e) => e.sucursal.id === s.id).length;
            return (
              <label
                key={s.id}
                className="flex items-center gap-2 px-1 py-1 rounded cursor-pointer hover:bg-slate-50 text-[12.5px]"
              >
                <input
                  type="checkbox"
                  checked={sucursalFilter.has(s.id)}
                  onChange={() => toggle(sucursalFilter, setSucursalFilter, s.id)}
                  className="accent-brand-600"
                />
                <span className="flex-1 text-slate-700">{s.name}</span>
                <span className="text-slate-400 num">{count}</span>
              </label>
            );
          })}
        </div>

        <div className="label mb-2">Área</div>
        <div className="space-y-1 mb-5">
          {AREAS.map((a) => {
            const count = EMPLOYEES.filter((e) => e.area === a).length;
            return (
              <label
                key={a}
                className="flex items-center gap-2 px-1 py-1 rounded cursor-pointer hover:bg-slate-50 text-[12.5px]"
              >
                <input
                  type="checkbox"
                  checked={areaFilter.has(a)}
                  onChange={() => toggle(areaFilter, setAreaFilter, a)}
                  className="accent-brand-600"
                />
                <span className="flex-1 text-slate-700">{a}</span>
                <span className="text-slate-400 num">{count}</span>
              </label>
            );
          })}
        </div>

        <div className="label mb-2">Tipo contrato</div>
        <div className="space-y-1 mb-5">
          {CONTRACTS.map((c) => {
            const count = EMPLOYEES.filter((e) => e.contract === c).length;
            return (
              <label
                key={c}
                className="flex items-center gap-2 px-1 py-1 rounded cursor-pointer hover:bg-slate-50 text-[12.5px]"
              >
                <input
                  type="checkbox"
                  checked={contractFilter.has(c)}
                  onChange={() => toggle(contractFilter, setContractFilter, c)}
                  className="accent-brand-600"
                />
                <span className="flex-1 text-slate-700">{c}</span>
                <span className="text-slate-400 num">{count}</span>
              </label>
            );
          })}
        </div>

        <button
          onClick={clearFilters}
          className="text-[11.5px] text-brand-700 font-semibold hover:underline"
        >
          Limpiar filtros
        </button>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="px-6 py-4 flex items-center gap-3 border-b border-slate-200 bg-white">
          <div className="relative flex-1 max-w-md">
            <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              placeholder="Buscar por nombre, legajo, cargo…"
              className="w-full h-9 pl-9 pr-3 rounded-md border border-slate-200 text-[13px] focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div className="flex-1" />
          <span className="text-[12px] text-slate-500 num">
            {rows.length} de {EMPLOYEES.length}
          </span>
          <Btn variant="secondary" Icon={IconDownload} size="sm">
            Exportar Excel
          </Btn>
          <Btn Icon={IconPlus} size="sm">
            Nuevo empleado
          </Btn>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="tbl w-full bg-white">
            <thead className="sticky top-0">
              <tr>
                <th className="w-12">
                  <input type="checkbox" className="accent-brand-600" />
                </th>
                <th>Empleado</th>
                <th>Legajo</th>
                <th>Sucursal</th>
                <th>Área</th>
                <th>Cargo</th>
                <th>Contrato</th>
                <th>Estado</th>
                <th>Ingreso</th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-slate-400 text-[12.5px]">
                    No hay resultados con los filtros actuales
                  </td>
                </tr>
              )}
              {pageRows.map((e) => (
                <tr key={e.id} className="cursor-pointer" onClick={() => navigate(`/empleados/${e.id}`)}>
                  <td onClick={(ev) => ev.stopPropagation()}>
                    <input type="checkbox" className="accent-brand-600" />
                  </td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <Avatar emp={e} size={28} />
                      <div>
                        <div className="font-semibold text-slate-900">{e.name}</div>
                        <div className="text-[11.5px] text-slate-500 num">{e.cuil}</div>
                      </div>
                    </div>
                  </td>
                  <td className="num text-slate-700">{e.legajo}</td>
                  <td className="text-slate-700 text-[12.5px]">{e.sucursal.name}</td>
                  <td className="text-slate-700">{e.area}</td>
                  <td className="text-slate-700">{e.position}</td>
                  <td>
                    <Badge
                      tone={
                        e.contract === 'Permanente'
                          ? 'brand'
                          : e.contract === 'Eventual'
                          ? 'warning'
                          : 'slate'
                      }
                    >
                      {e.contract}
                    </Badge>
                  </td>
                  <td>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          e.estado === 'Activo' ? 'bg-emerald-500' : 'bg-slate-400'
                        }`}
                      />
                      <span className="text-[12.5px] text-slate-700">{e.estado}</span>
                    </span>
                  </td>
                  <td className="num text-slate-600 text-[12.5px]">{e.ingreso}</td>
                  <td onClick={(ev) => ev.stopPropagation()}>
                    <button className="text-slate-400 hover:text-slate-700 p-1">
                      <IconMore size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination page={safePage} totalPages={totalPages} onChange={setPage} total={rows.length} />
      </div>
    </div>
  );
}

function Pagination({ page, totalPages, onChange, total }) {
  const window = 5;
  const pages = [];
  let start = Math.max(1, page - Math.floor(window / 2));
  const end = Math.min(totalPages, start + window - 1);
  start = Math.max(1, end - window + 1);
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    <div className="border-t border-slate-200 px-6 py-3 flex items-center justify-between bg-white">
      <span className="text-[12px] text-slate-500 num">
        {total === 0 ? '0' : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)} de {total}
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="h-8 px-2 rounded-md hover:bg-slate-100 text-[12.5px] text-slate-500 disabled:opacity-30"
        >
          <IconChevLeft size={14} />
        </button>
        {start > 1 && (
          <>
            <button
              onClick={() => onChange(1)}
              className="h-8 w-8 rounded-md text-[12.5px] font-semibold text-slate-600 hover:bg-slate-100"
            >
              1
            </button>
            {start > 2 && <span className="text-slate-400 text-[12px] px-1">…</span>}
          </>
        )}
        {pages.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`h-8 w-8 rounded-md text-[12.5px] font-semibold ${
              n === page ? 'bg-brand-100 text-brand-700' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {n}
          </button>
        ))}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="text-slate-400 text-[12px] px-1">…</span>}
            <button
              onClick={() => onChange(totalPages)}
              className="h-8 w-8 rounded-md text-[12.5px] font-semibold text-slate-600 hover:bg-slate-100"
            >
              {totalPages}
            </button>
          </>
        )}
        <button
          onClick={() => onChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="h-8 px-2 rounded-md hover:bg-slate-100 text-[12.5px] text-slate-500 disabled:opacity-30"
        >
          <IconChevRight size={14} />
        </button>
      </div>
      <span className="text-[12px] text-slate-500 num">{PAGE_SIZE} por página</span>
    </div>
  );
}

function EmployeesLoading() {
  return (
    <div className="flex h-full">
      <aside className="w-[230px] border-r border-slate-200 bg-white p-4 space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-4 shimmer rounded" />
        ))}
      </aside>
      <div className="flex-1 p-4">
        <table className="tbl w-full bg-white">
          <tbody>
            {Array.from({ length: 12 }).map((_, i) => (
              <SkeletonRow key={i} cols={8} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
