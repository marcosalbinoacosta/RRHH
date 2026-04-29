import { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  IconShieldCheck, IconMail, IconLock, IconChevLeft,
  IconGoogle, IconMicrosoft, LatinaLogo,
} from '../components/icons.jsx';
import { Btn } from '../components/ui.jsx';
import { signIn } from '../auth.js';

export default function LoginScreen() {
  const [step, setStep] = useState('credentials');
  const [email, setEmail] = useState('carolina.llanos@graficalatina.com.ar');
  const [pwd, setPwd] = useState('••••••••••');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const onCode = (i, v) => {
    const c = [...code];
    c[i] = v.slice(-1);
    setCode(c);
    if (v && i < 5) inputs.current[i + 1]?.focus();
  };

  const completeLogin = () => {
    signIn();
    navigate(redirectTo, { replace: true });
  };

  return (
    <div className="w-full h-screen flex bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="w-[44%] brand-grad relative overflow-hidden flex flex-col p-12 text-white">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'><g fill='%23ffffff'><rect x='35' y='10' width='10' height='60' rx='2'/><rect x='10' y='35' width='60' height='10' rx='2'/></g></svg>")`,
            backgroundSize: '120px 120px',
          }}
        />
        <div className="relative z-10">
          <LatinaLogo size={36} white />
        </div>
        <div className="relative z-10 mt-auto">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(229,203,145,0.4)',
              color: '#E5CB91',
            }}
          >
            <IconShieldCheck size={14} />
            <span className="text-[12px] font-semibold tracking-wide">
              SEGURIDAD DOCUMENTAL CERTIFICADA
            </span>
          </div>
          <h2
            className="text-[36px] font-semibold leading-[1.15] tracking-tight max-w-md"
            style={{ textWrap: 'balance' }}
          >
            Gestión inteligente, resultados humanos.
          </h2>
          <p className="text-[15px] mt-4 max-w-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Precisión, seguridad y transparencia en cada proceso. Automatizá la gestión humana y
            dedicá tu tiempo a lo más importante: las personas.
          </p>
          <div className="mt-12 text-[12px]" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Pilot v2.4 <span className="opacity-60 mx-1.5">|</span> Desarrollado por{' '}
            <span className="font-semibold tracking-wide text-white/80">LOOM.IA</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-12 bg-slate-50">
        <div className="w-full max-w-[380px]">
          {step === 'credentials' ? (
            <>
              <h1 className="text-[26px] font-semibold text-slate-900 tracking-tight">
                Ingresá a tu cuenta
              </h1>
              <p className="text-[14px] text-slate-600 mt-1.5">Bienvenida de vuelta a +LATINA Gestión Humana.</p>

              <div className="mt-8 space-y-3">
                <div>
                  <label className="text-[12px] font-medium text-slate-700 mb-1 block">
                    Email corporativo
                  </label>
                  <div className="relative">
                    <IconMail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-[13.5px] text-slate-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[12px] font-medium text-slate-700">Contraseña</label>
                    <a className="text-[12px] text-brand-700 hover:underline cursor-pointer">
                      Olvidé mi clave
                    </a>
                  </div>
                  <div className="relative">
                    <IconLock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      value={pwd}
                      onChange={(e) => setPwd(e.target.value)}
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-[13.5px] text-slate-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                  </div>
                </div>
              </div>

              <Btn onClick={() => setStep('tfa')} size="lg" className="w-full mt-6">
                Ingresar
              </Btn>

              <div className="my-6 flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-[11px] text-slate-400 font-medium tracking-wide">
                  O CONTINUÁ CON
                </span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={completeLogin}
                  className="h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center gap-2 text-[13px] font-medium text-slate-700"
                >
                  <IconGoogle size={16} /> Google Workspace
                </button>
                <button
                  onClick={completeLogin}
                  className="h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center gap-2 text-[13px] font-medium text-slate-700"
                >
                  <IconMicrosoft size={16} /> Microsoft Entra ID
                </button>
              </div>

              <p className="text-[11.5px] text-slate-500 text-center mt-8">
                Al ingresar aceptás los <a className="underline">términos</a> y la{' '}
                <a className="underline">política de privacidad</a>.
              </p>
            </>
          ) : (
            <>
              <button
                onClick={() => setStep('credentials')}
                className="flex items-center gap-1.5 text-[12.5px] text-slate-500 hover:text-slate-700 mb-4"
              >
                <IconChevLeft size={14} /> Volver
              </button>
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
                style={{ background: 'linear-gradient(180deg,#FBF3DC,#F3E5B6)', border: '1px solid #E5CB91' }}
              >
                <IconShieldCheck size={22} style={{ color: '#7C6630' }} />
              </div>
              <h1 className="text-[26px] font-semibold text-slate-900 tracking-tight">
                Verificación en 2 pasos
              </h1>
              <p className="text-[14px] text-slate-600 mt-1.5 max-w-sm">
                Ingresá el código de 6 dígitos que enviamos a tu app autenticadora.
              </p>

              <div className="mt-7 flex gap-2 justify-between">
                {code.map((c, i) => (
                  <input
                    key={i}
                    ref={(el) => (inputs.current[i] = el)}
                    value={c}
                    onChange={(e) => onCode(i, e.target.value)}
                    inputMode="numeric"
                    maxLength={1}
                    className="num w-12 h-14 text-center rounded-lg border border-slate-200 text-[20px] font-semibold text-slate-900 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                ))}
              </div>

              <Btn size="lg" className="w-full mt-6" onClick={completeLogin}>
                Verificar
              </Btn>
              <p className="text-[12.5px] text-slate-500 text-center mt-4">
                ¿No recibiste el código?{' '}
                <a className="text-brand-700 font-medium hover:underline">Reenviar</a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
