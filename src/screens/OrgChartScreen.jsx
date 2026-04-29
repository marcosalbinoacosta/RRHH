import { useState } from 'react';
import { Card, Btn, Badge, EmptyState } from '../components/ui.jsx';
import {
  IconBuilding, IconFilter, IconDownload, IconPlus, IconUser, IconEdit,
} from '../components/icons.jsx';
import { ORG_TREE, AREAS, flatTree } from '../data/mockData.js';

export default function OrgChartScreen({ state = 'data' }) {
  const [zoom, setZoom] = useState(1);
  const [view, setView] = useState('tree');
  const [selected, setSelected] = useState(ORG_TREE);
  const [filterArea, setFilterArea] = useState('todas');

  if (state === 'loading')
    return (
      <div className="p-6 space-y-4">
        <div className="h-24 shimmer rounded-xl" />
        <div className="h-[560px] shimmer rounded-xl" />
      </div>
    );
  if (state === 'empty')
    return (
      <div className="p-6">
        <Card>
          <EmptyState
            title="Organigrama vacío"
            hint="Asigná posiciones y reportes en el legajo de cada empleado para construir el árbol."
          />
        </Card>
      </div>
    );

  const allNodes = flatTree(ORG_TREE);
  const totalAreas = new Set(allNodes.map((n) => n.area)).size;
  const totalLeads = allNodes.filter((n) => n.children && n.children.length > 0).length;

  return (
    <div className="p-6 space-y-4 max-w-[1280px] mx-auto">
      <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] gap-3">
        <Card className="!p-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg brand-grad text-white flex items-center justify-center flex-shrink-0">
              <IconBuilding size={20} />
            </div>
            <div>
              <div className="text-[15px] font-semibold text-slate-900">Gráfica Latina SRL</div>
              <div className="text-[12px] text-slate-500">
                Estructura vigente · actualizada 18/04/2026
              </div>
            </div>
          </div>
        </Card>
        <KpiBox label="Empleados" value="56" sub="Total activos" />
        <KpiBox label="Áreas" value={totalAreas} sub="Departamentos" />
        <KpiBox label="Líderes" value={totalLeads} sub="Con reportes directos" />
      </div>

      <div className="flex items-center gap-2">
        <div className="inline-flex bg-white border border-slate-200 rounded-md overflow-hidden">
          <button
            onClick={() => setView('tree')}
            className={`px-3 h-8 text-[12.5px] font-semibold ${
              view === 'tree' ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Árbol
          </button>
          <button
            onClick={() => setView('compact')}
            className={`px-3 h-8 text-[12.5px] font-semibold border-l border-slate-200 ${
              view === 'compact' ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Lista jerárquica
          </button>
        </div>
        <select
          value={filterArea}
          onChange={(e) => setFilterArea(e.target.value)}
          className="h-8 px-2.5 rounded-md border border-slate-200 text-[12.5px] text-slate-700 bg-white"
        >
          <option value="todas">Todas las áreas</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
        <Btn variant="ghost" size="sm" Icon={IconFilter}>
          Filtros
        </Btn>
        <div className="flex-1" />
        <div className="inline-flex bg-white border border-slate-200 rounded-md overflow-hidden">
          <button
            onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
            className="px-2.5 h-8 text-[13px] text-slate-600 hover:bg-slate-50"
          >
            −
          </button>
          <div className="px-3 h-8 flex items-center text-[11.5px] num text-slate-500 border-l border-r border-slate-200">
            {Math.round(zoom * 100)}%
          </div>
          <button
            onClick={() => setZoom((z) => Math.min(1.4, z + 0.1))}
            className="px-2.5 h-8 text-[13px] text-slate-600 hover:bg-slate-50"
          >
            +
          </button>
        </div>
        <Btn variant="secondary" size="sm" Icon={IconDownload}>
          Exportar PDF
        </Btn>
        <Btn size="sm" Icon={IconPlus}>
          Nueva posición
        </Btn>
      </div>

      <div className="grid grid-cols-[1fr_300px] gap-4">
        <Card pad={false} className="overflow-hidden">
          <div className="px-5 py-2.5 border-b border-slate-100 flex items-center justify-between">
            <div className="text-[12.5px] font-semibold text-slate-700">
              Estructura organizacional
            </div>
            <div className="text-[11.5px] text-slate-500">click un nodo para ver detalle</div>
          </div>
          <div
            className="bg-[radial-gradient(circle_at_1px_1px,#E2E8F0_1px,transparent_0)] [background-size:18px_18px] overflow-auto"
            style={{ height: 580 }}
          >
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: 'top center',
                minWidth: 'min-content',
                padding: '32px 24px',
              }}
            >
              {view === 'tree' ? (
                <OrgTree
                  node={ORG_TREE}
                  onSelect={setSelected}
                  selectedId={selected?.id}
                  filterArea={filterArea}
                />
              ) : (
                <OrgList
                  node={ORG_TREE}
                  onSelect={setSelected}
                  selectedId={selected?.id}
                  depth={0}
                />
              )}
            </div>
          </div>
          <div className="px-5 py-3 border-t border-slate-100 flex items-center gap-4 text-[11.5px] text-slate-500">
            <span className="font-semibold text-slate-700">Niveles:</span>
            <LegendDot color="#441855" label="Dirección" />
            <LegendDot color="#6B2585" label="Gerencia" />
            <LegendDot color="#82399F" label="Jefatura" />
            <LegendDot color="#A05FB8" label="Coordinación / supervisión" />
            <div className="flex-1" />
            <span>Total {flatTree(ORG_TREE).length} posiciones jerárquicas</span>
          </div>
        </Card>

        <NodeDetail node={selected} />
      </div>
    </div>
  );
}

function KpiBox({ label, value, sub }) {
  return (
    <Card className="!p-4">
      <div className="label">{label}</div>
      <div className="num text-[24px] font-bold text-slate-900 leading-none mt-2">{value}</div>
      <div className="text-[11.5px] text-slate-500 mt-1">{sub}</div>
    </Card>
  );
}

function LegendDot({ color, label }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

const CARD_W = 210;
const H_GAP = 28;
const V_DROP = 22;

function subtreeWidth(node) {
  if (!node.children || node.children.length === 0) return CARD_W;
  return node.children.reduce(
    (sum, c, i) => sum + (i > 0 ? H_GAP : 0) + subtreeWidth(c),
    0
  );
}

function OrgTree({ node, onSelect, selectedId, depth = 0, filterArea }) {
  const dimmed =
    filterArea !== 'todas' &&
    node.area !== filterArea &&
    !flatTree(node).some((n) => n.area === filterArea);
  const w = subtreeWidth(node);
  const children = node.children || [];
  const hasMulti = children.length > 1;

  return (
    <div
      className="flex flex-col items-center"
      style={{ width: w, opacity: dimmed ? 0.25 : 1 }}
    >
      <OrgCard
        node={node}
        onClick={() => onSelect(node)}
        selected={selectedId === node.id}
        depth={depth}
      />
      {children.length > 0 && (
        <>
          <div className="w-px bg-slate-300" style={{ height: V_DROP }} />
          <div className="relative" style={{ width: w }}>
            {hasMulti && (() => {
              const firstW = subtreeWidth(children[0]);
              const lastW = subtreeWidth(children[children.length - 1]);
              const left = firstW / 2;
              const right = w - lastW / 2;
              return (
                <div
                  className="absolute h-px bg-slate-300"
                  style={{ left, width: right - left, top: 0 }}
                />
              );
            })()}
            <div className="flex items-start" style={{ gap: H_GAP }}>
              {children.map((child) => {
                const cw = subtreeWidth(child);
                return (
                  <div
                    key={child.id}
                    className="flex flex-col items-center"
                    style={{ width: cw }}
                  >
                    {hasMulti && (
                      <div className="w-px bg-slate-300" style={{ height: V_DROP }} />
                    )}
                    <OrgTree
                      node={child}
                      onSelect={onSelect}
                      selectedId={selectedId}
                      depth={depth + 1}
                      filterArea={filterArea}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function OrgCard({ node, onClick, selected }) {
  const ringColor = node.color;
  return (
    <button
      onClick={onClick}
      className={`bg-white rounded-lg border transition-all text-left flex items-center gap-3 px-3 py-2.5 ${
        selected
          ? 'border-brand-500 shadow-lift ring-2 ring-brand-100'
          : 'border-slate-200 shadow-soft hover:border-slate-300 hover:shadow-lift'
      }`}
      style={{ width: CARD_W }}
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-[12px] flex-shrink-0"
        style={{ background: ringColor }}
      >
        {node.initials}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] font-semibold text-slate-900 truncate leading-tight">
          {node.name}
        </div>
        <div className="text-[10.5px] text-slate-500 truncate mt-0.5 leading-tight">
          {node.position}
        </div>
        {node.children && node.children.length > 0 && (
          <div className="text-[10px] text-brand-700 font-semibold mt-1 num">
            {node.count} reportes
          </div>
        )}
      </div>
    </button>
  );
}

function OrgList({ node, onSelect, selectedId, depth }) {
  return (
    <div>
      <button
        onClick={() => onSelect(node)}
        className={`w-full flex items-center gap-3 py-2 pr-3 rounded-md ${
          selectedId === node.id ? 'bg-brand-50' : 'hover:bg-slate-50'
        }`}
        style={{ paddingLeft: 12 + depth * 28 }}
      >
        {depth > 0 && <span className="text-slate-300 text-[12px] num">└─</span>}
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-[10.5px] flex-shrink-0"
          style={{ background: node.color }}
        >
          {node.initials}
        </div>
        <div className="flex-1 text-left min-w-0">
          <div className="text-[13px] font-semibold text-slate-900 truncate">{node.name}</div>
          <div className="text-[11.5px] text-slate-500 truncate">
            {node.position} · {node.area}
          </div>
        </div>
        {node.children && node.children.length > 0 && (
          <Badge tone="brand">{node.count} reportes</Badge>
        )}
        <span className="num text-[11px] text-slate-400 w-12 text-right">{node.legajo}</span>
      </button>
      {node.children &&
        node.children.map((c) => (
          <OrgList key={c.id} node={c} onSelect={onSelect} selectedId={selectedId} depth={depth + 1} />
        ))}
    </div>
  );
}

function NodeDetail({ node }) {
  if (!node) return null;
  const directReports = node.children || [];
  return (
    <div className="space-y-3">
      <Card>
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-[15px] flex-shrink-0"
            style={{ background: node.color }}
          >
            {node.initials}
          </div>
          <div className="min-w-0">
            <div className="text-[14.5px] font-semibold text-slate-900 leading-tight">
              {node.name}
            </div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">{node.position}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-y-2 mt-4 text-[12px]">
          <div className="text-slate-500">Área</div>
          <div className="text-slate-900 font-medium">{node.area}</div>
          <div className="text-slate-500">Legajo</div>
          <div className="text-slate-900 font-medium num">{node.legajo}</div>
          <div className="text-slate-500">Reportes directos</div>
          <div className="text-slate-900 font-medium num">{directReports.length}</div>
          <div className="text-slate-500">Equipo total</div>
          <div className="text-slate-900 font-medium num">{node.count || 0}</div>
        </div>
        <div className="flex gap-2 mt-4">
          <Btn variant="secondary" size="sm" Icon={IconUser} className="flex-1">
            Ver legajo
          </Btn>
          <Btn variant="ghost" size="sm" Icon={IconEdit}>
            Editar
          </Btn>
        </div>
      </Card>

      {directReports.length > 0 && (
        <Card pad={false}>
          <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
            <div className="text-[12px] font-semibold text-slate-700">Reportes directos</div>
            <span className="text-[11px] text-slate-500 num">{directReports.length}</span>
          </div>
          <div className="max-h-[260px] overflow-auto">
            {directReports.map((r) => (
              <div
                key={r.id}
                className="px-4 py-2 flex items-center gap-2.5 border-b border-slate-50 last:border-b-0 hover:bg-slate-50"
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white font-semibold text-[10px] flex-shrink-0"
                  style={{ background: r.color }}
                >
                  {r.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[12.5px] font-semibold text-slate-900 truncate">
                    {r.name}
                  </div>
                  <div className="text-[10.5px] text-slate-500 truncate">{r.position}</div>
                </div>
                {r.children && r.children.length > 0 && (
                  <span className="text-[10px] num text-brand-700 font-semibold">+{r.count}</span>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card>
        <div className="text-[12px] font-semibold text-slate-700 mb-2">Acciones rápidas</div>
        <div className="space-y-1">
          <button className="w-full text-left text-[12px] text-slate-600 hover:text-brand-700 px-2 py-1.5 rounded hover:bg-brand-50">
            + Agregar reporte directo
          </button>
          <button className="w-full text-left text-[12px] text-slate-600 hover:text-brand-700 px-2 py-1.5 rounded hover:bg-brand-50">
            ↻ Cambiar de área
          </button>
          <button className="w-full text-left text-[12px] text-slate-600 hover:text-brand-700 px-2 py-1.5 rounded hover:bg-brand-50">
            ⇣ Exportar subárbol
          </button>
        </div>
      </Card>
    </div>
  );
}
