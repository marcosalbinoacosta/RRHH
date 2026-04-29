import { useNavigate } from 'react-router-dom';
import { Badge } from '../../components/ui.jsx';
import {
  IconCheck, IconBeach, IconShieldCheck, IconChevRight, IconHome, IconClock, IconUser,
  IconPlus,
} from '../../components/icons.jsx';

export default function MobilePortal() {
  const navigate = useNavigate();
  return (
    <div
      className="bg-slate-50 min-h-screen flex flex-col mx-auto max-w-[480px] shadow-lift"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div className="brand-grad text-white px-5 pt-5 pb-7 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'><g fill='%23ffffff'><rect x='17' y='5' width='6' height='30' rx='1'/><rect x='5' y='17' width='30' height='6' rx='1'/></g></svg>")`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12.5px] opacity-80">Hola,</div>
              <div className="text-[20px] font-semibold tracking-tight">Matías Pereyra</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center text-[13px] font-bold border border-white/20">
              MP
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-3 pb-4">
        <div className="bg-white rounded-xl shadow-card border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">
              Mi marcación · 25/04
            </div>
            <Badge tone="success">
              <IconCheck size={10} /> En turno
            </Badge>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div>
              <div className="text-[10.5px] text-slate-400 uppercase tracking-wide">Entrada</div>
              <div className="num text-[18px] font-bold text-slate-900 mt-0.5">07:58</div>
            </div>
            <div>
              <div className="text-[10.5px] text-slate-400 uppercase tracking-wide">Salida</div>
              <div className="num text-[18px] font-bold text-slate-300 mt-0.5">—:—</div>
            </div>
            <div>
              <div className="text-[10.5px] text-slate-400 uppercase tracking-wide">Acumuladas</div>
              <div className="num text-[18px] font-bold text-brand-700 mt-0.5">6:32</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">
                Mis horas · abril
              </div>
              <div className="num text-[24px] font-bold text-slate-900 mt-0.5 tracking-tight">
                152
                <span className="text-[12px] text-slate-400 ml-0.5 font-medium">/176 hs</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10.5px] text-slate-400 uppercase tracking-wide">Extras</div>
              <div className="num text-[18px] font-bold text-amber-700">+12hs</div>
            </div>
          </div>
          <div className="mt-3 h-2.5 rounded-full bg-brand-100 overflow-hidden flex">
            <div className="h-full bg-brand-600" style={{ width: '76%' }} />
            <div className="h-full bg-amber-500" style={{ width: '6%' }} />
          </div>
          <div className="flex justify-between mt-2 text-[11px] text-slate-500">
            <span>
              <span className="inline-block w-2 h-2 rounded-sm bg-brand-600 mr-1" />
              Ordinarias
            </span>
            <span>
              <span className="inline-block w-2 h-2 rounded-sm bg-amber-500 mr-1" />
              Extras 50%
            </span>
            <span className="num">86%</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card border border-slate-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">
              Mis vacaciones
            </div>
            <IconBeach size={15} className="text-brand-600" />
          </div>
          <div className="flex items-end gap-3">
            <div className="num text-[36px] font-bold text-slate-900 leading-none tracking-tight">
              14
            </div>
            <div className="text-[12px] text-slate-500 mb-1">
              días disponibles
              <br />
              <span className="text-[11px]">de 14 totales · 2026</span>
            </div>
          </div>
          <button
            onClick={() => navigate('/m/solicitar-vacaciones')}
            className="mt-4 w-full h-11 rounded-lg bg-brand-600 text-white font-semibold text-[13.5px] hover:bg-brand-700 active:bg-brand-800 flex items-center justify-center gap-2"
          >
            <IconPlus size={14} /> Solicitar vacaciones
          </button>
        </div>

        <div
          className="rounded-xl p-4 border"
          style={{ background: 'linear-gradient(180deg, #FBF3DC, #F3E5B6)', borderColor: '#E5CB91' }}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg gold-grad flex items-center justify-center flex-shrink-0">
              <IconShieldCheck size={16} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="text-[12.5px] font-semibold gold-fg">
                Tenés 1 documento para firmar
              </div>
              <div className="text-[11.5px] text-gold-700/80 mt-0.5">
                Adenda contractual abril 2026
              </div>
            </div>
            <IconChevRight size={16} className="gold-fg" />
          </div>
        </div>
      </div>

      <div className="mt-auto bg-white border-t border-slate-200 grid grid-cols-4 h-16">
        {[
          ['Inicio', IconHome, true],
          ['Marcaciones', IconClock, false],
          ['Vacaciones', IconBeach, false],
          ['Perfil', IconUser, false],
        ].map(([l, Ic, a]) => (
          <button key={l} className="flex flex-col items-center justify-center gap-1">
            <Ic size={18} className={a ? 'text-brand-700' : 'text-slate-400'} />
            <span
              className={`text-[10.5px] font-semibold ${
                a ? 'text-brand-700' : 'text-slate-500'
              }`}
            >
              {l}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
