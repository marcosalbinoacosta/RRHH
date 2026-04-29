import { IconFile } from './icons.jsx';

export const Avatar = ({ emp, size = 28, ring = false }) => (
  <div
    className="flex items-center justify-center rounded-full text-white font-semibold flex-shrink-0"
    style={{
      width: size,
      height: size,
      background: emp.color,
      fontSize: size * 0.38,
      boxShadow: ring ? '0 0 0 2px #fff, 0 0 0 3px #DDBDE9' : 'none',
    }}
  >
    {emp.initials}
  </div>
);

export const Badge = ({ children, tone = 'slate', gold = false, className = '' }) => {
  const map = {
    slate: 'bg-slate-100 text-slate-700',
    brand: 'bg-brand-100 text-brand-700',
    success: 'bg-emerald-50 text-emerald-700',
    warning: 'bg-amber-50 text-amber-700',
    error: 'bg-red-50 text-red-700',
    info: 'bg-sky-50 text-sky-700',
  };
  if (gold)
    return (
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold gold-fg border ${className}`}
        style={{ background: 'linear-gradient(180deg,#FBF3DC,#F3E5B6)', borderColor: '#E5CB91' }}
      >
        {children}
      </span>
    );
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${map[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

export const Card = ({ children, className = '', pad = true }) => (
  <div
    className={`bg-white rounded-xl border border-slate-200 shadow-soft ${pad ? 'p-5' : ''} ${className}`}
  >
    {children}
  </div>
);

export const Btn = ({ children, variant = 'primary', size = 'md', Icon, className = '', ...rest }) => {
  const base = 'inline-flex items-center justify-center gap-1.5 font-semibold rounded-md transition-colors';
  const sizes = {
    sm: 'h-8 px-2.5 text-[12.5px]',
    md: 'h-9 px-3.5 text-[13px]',
    lg: 'h-11 px-5 text-[14px]',
  };
  const variants = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800',
    secondary: 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50',
    ghost: 'text-slate-600 hover:bg-slate-100',
    gold: 'text-white shadow-sm gold-grad hover:opacity-90',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {Icon && <Icon size={size === 'sm' ? 13 : 14} />}
      {children}
    </button>
  );
};

export const EmptyState = ({ title = 'Sin datos en este rango', hint, action }) => (
  <div className="flex flex-col items-center justify-center text-center py-16 px-6">
    <div className="w-16 h-16 rounded-full stripes border border-slate-200 flex items-center justify-center mb-4">
      <IconFile size={22} className="text-slate-400" />
    </div>
    <div className="text-[14px] font-semibold text-slate-700">{title}</div>
    {hint && <div className="text-[12.5px] text-slate-500 mt-1 max-w-xs">{hint}</div>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export const SkeletonRow = ({ cols = 6 }) => (
  <tr>
    {Array.from({ length: cols }).map((_, i) => (
      <td key={i} className="!py-3">
        <div className="h-3 rounded shimmer" style={{ width: 30 + ((i * 7) % 50) + '%' }} />
      </td>
    ))}
  </tr>
);
