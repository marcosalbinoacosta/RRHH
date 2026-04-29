import { useNavigate } from 'react-router-dom';
import { IconChevLeft, IconChevRight, IconShieldCheck } from '../../components/icons.jsx';

export default function MobileRequestVacation() {
  const navigate = useNavigate();
  return (
    <div
      className="bg-slate-50 min-h-screen flex flex-col mx-auto max-w-[480px] shadow-lift"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate('/m')}
          className="w-8 h-8 rounded-md hover:bg-slate-100 flex items-center justify-center"
        >
          <IconChevLeft size={16} />
        </button>
        <div className="flex-1">
          <div className="text-[15px] font-semibold text-slate-900">Solicitar vacaciones</div>
          <div className="text-[11.5px] text-slate-500">Te quedan 14 días disponibles</div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-3 flex-1">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-3">
            Período
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-[10.5px] text-slate-400 uppercase tracking-wide">Desde</div>
              <div className="num text-[15px] font-bold text-slate-900 mt-1">12/05/2026</div>
              <div className="text-[10.5px] text-slate-500">martes</div>
            </div>
            <div>
              <div className="text-[10.5px] text-slate-400 uppercase tracking-wide">Hasta</div>
              <div className="num text-[15px] font-bold text-slate-900 mt-1">25/05/2026</div>
              <div className="text-[10.5px] text-slate-500">lunes</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-2 px-1">
            <button className="w-7 h-7 rounded-md hover:bg-slate-100 flex items-center justify-center">
              <IconChevLeft size={13} />
            </button>
            <div className="text-[12.5px] font-semibold text-slate-900">Mayo 2026</div>
            <button className="w-7 h-7 rounded-md hover:bg-slate-100 flex items-center justify-center">
              <IconChevRight size={13} />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d, i) => (
              <div key={i} className="text-[9.5px] font-semibold text-slate-400 py-1">
                {d}
              </div>
            ))}
            {[
              null, null, null, null,
              1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
              21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
            ].map((d, i) => {
              if (d === null) return <div key={i} />;
              const inRange = d >= 12 && d <= 25;
              const isStart = d === 12;
              const isEnd = d === 25;
              return (
                <div key={i} className="relative">
                  {inRange && (
                    <div
                      className={`absolute inset-0 bg-brand-100 ${isStart ? 'rounded-l-full' : ''} ${
                        isEnd ? 'rounded-r-full' : ''
                      }`}
                    />
                  )}
                  <div
                    className={`relative h-8 flex items-center justify-center text-[11.5px] num ${
                      isStart || isEnd
                        ? 'bg-brand-600 text-white rounded-full font-bold'
                        : inRange
                        ? 'text-brand-800 font-semibold'
                        : 'text-slate-700'
                    }`}
                  >
                    {d}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="label">Solicitás</div>
              <div className="num text-[20px] font-bold text-brand-700 mt-1">14</div>
            </div>
            <div>
              <div className="label">Disponibles</div>
              <div className="num text-[20px] font-bold text-slate-900 mt-1">14</div>
            </div>
            <div>
              <div className="label">Saldo final</div>
              <div className="num text-[20px] font-bold text-emerald-700 mt-1">0</div>
            </div>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-brand-500" style={{ width: '100%' }} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <label className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Motivo (opcional)
          </label>
          <textarea
            rows={3}
            placeholder="Vacaciones de invierno con la familia."
            className="w-full mt-2 p-3 rounded-md border border-slate-200 text-[13px] focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
          />
        </div>

        <div className="rounded-md bg-brand-50 border border-brand-100 p-3 flex gap-2 text-[12px] text-brand-800">
          <IconShieldCheck size={14} className="flex-shrink-0 mt-0.5 text-brand-600" />
          <div>
            Tu RRHH va a revisar la solicitud. Te avisamos por la app cuando tengas respuesta.
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-slate-200 p-4">
        <button className="w-full h-12 rounded-lg bg-brand-600 text-white font-semibold text-[14px] hover:bg-brand-700 active:bg-brand-800">
          Enviar solicitud
        </button>
      </div>
    </div>
  );
}
