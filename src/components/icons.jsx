// Icon set — minimal lucide-style strokes inline. Single-color via currentColor.

const Ic = (path, viewBox = '0 0 24 24') =>
  function IconComponent({ size = 16, className = '', strokeWidth = 1.75, style }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        style={style}
      >
        {path}
      </svg>
    );
  };

export const IconHome = Ic(
  <>
    <path d="M3 12 12 4l9 8" />
    <path d="M5 10v10h14V10" />
  </>
);
export const IconUsers = Ic(
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M3 20c.7-3.3 3-5 6-5s5.3 1.7 6 5" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M15 14c2.5 0 5 1.5 6 4" />
  </>
);
export const IconUser = Ic(
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" />
  </>
);
export const IconClock = Ic(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>
);
export const IconCalc = Ic(
  <>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0M8 19h6" />
  </>
);
export const IconReceipt = Ic(
  <>
    <path d="M5 3h14v18l-3-2-3 2-3-2-3 2-2-2V3z" />
    <path d="M9 8h6M9 12h6M9 16h4" />
  </>
);
export const IconCalendar = Ic(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </>
);
export const IconFile = Ic(
  <>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
  </>
);
export const IconSettings = Ic(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </>
);
export const IconSearch = Ic(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>
);
export const IconBell = Ic(
  <>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9z" />
    <path d="M10 21a2 2 0 0 0 4 0" />
  </>
);
export const IconChevDown = Ic(<path d="m6 9 6 6 6-6" />);
export const IconChevRight = Ic(<path d="m9 6 6 6-6 6" />);
export const IconChevLeft = Ic(<path d="m15 6-6 6 6 6" />);
export const IconPlus = Ic(<path d="M12 5v14M5 12h14" />);
export const IconCheck = Ic(<path d="m4 12 5 5L20 6" />);
export const IconX = Ic(<path d="M6 6l12 12M18 6 6 18" />);
export const IconDownload = Ic(
  <>
    <path d="M12 4v12M7 11l5 5 5-5" />
    <path d="M5 20h14" />
  </>
);
export const IconUpload = Ic(
  <>
    <path d="M12 20V8M7 13l5-5 5 5" />
    <path d="M5 4h14" />
  </>
);
export const IconFilter = Ic(<path d="M3 5h18l-7 9v6l-4-2v-4z" />);
export const IconRefresh = Ic(
  <>
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
    <path d="M3 21v-5h5" />
  </>
);
export const IconSync = IconRefresh;
export const IconAlert = Ic(
  <>
    <path d="M12 3 2 21h20z" />
    <path d="M12 10v5" />
    <circle cx="12" cy="18" r=".5" fill="currentColor" />
  </>
);
export const IconShield = Ic(<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />);
export const IconShieldCheck = Ic(
  <>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
    <path d="m9 12 2 2 4-4" />
  </>
);
export const IconLock = Ic(
  <>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </>
);
export const IconMail = Ic(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </>
);
export const IconLogOut = Ic(
  <>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="m17 16 4-4-4-4" />
    <path d="M21 12H9" />
  </>
);
export const IconEdit = Ic(
  <>
    <path d="M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
    <path d="M18 2 22 6 12 16H8v-4z" />
  </>
);
export const IconMore = Ic(
  <>
    <circle cx="6" cy="12" r="1.2" fill="currentColor" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    <circle cx="18" cy="12" r="1.2" fill="currentColor" />
  </>
);
export const IconArrowUp = Ic(<path d="M12 19V5M5 12l7-7 7 7" />);
export const IconArrowDown = Ic(<path d="M12 5v14M5 12l7 7 7-7" />);
export const IconArrowRight = Ic(<path d="M5 12h14M13 5l7 7-7 7" />);
export const IconExternal = Ic(
  <>
    <path d="M14 4h6v6" />
    <path d="M10 14 21 3" />
    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
  </>
);
export const IconFingerprint = Ic(
  <>
    <path d="M5 12a7 7 0 0 1 14 0v3" />
    <path d="M9 12v3a3 3 0 0 0 6 0v-3a3 3 0 0 0-6 0" />
    <path d="M5 16a14 14 0 0 0 1 5" />
    <path d="M19 16a14 14 0 0 1-1 5" />
    <path d="M9 21h6" />
  </>
);
export const IconBuilding = Ic(
  <>
    <rect x="4" y="3" width="16" height="18" rx="1.5" />
    <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
  </>
);
export const IconBriefcase = Ic(
  <>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
  </>
);
export const IconClipboard = Ic(
  <>
    <rect x="6" y="4" width="12" height="17" rx="2" />
    <rect x="9" y="2" width="6" height="4" rx="1" />
  </>
);
export const IconAward = Ic(
  <>
    <circle cx="12" cy="9" r="6" />
    <path d="M9 14 7 21l5-3 5 3-2-7" />
  </>
);
export const IconBeach = Ic(
  <>
    <circle cx="14" cy="5" r="3" />
    <path d="M14 8v13" />
    <path d="M14 8c-4 0-8 3-9 7" />
    <path d="M14 8c4 0 8 3 9 7" />
    <path d="M3 21h18" />
  </>
);
export const IconStar = Ic(<path d="m12 3 3 6 6 1-4.5 4 1.5 6-6-3-6 3 1.5-6L3 10l6-1z" />);
export const IconCake = Ic(
  <>
    <path d="M4 14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" />
    <path d="M4 21h16" />
    <path d="M8 7V5M12 7V5M16 7V5" />
    <path d="M4 18h16" />
  </>
);
export const IconDot = ({ size = 8, className = '' }) => (
  <span
    className={className}
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      display: 'inline-block',
      background: 'currentColor',
    }}
  />
);

export const IconGoogle = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h5.9c-.3 1.4-1 2.5-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-8z"
    />
    <path
      fill="#34A853"
      d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1-3.8 1-2.9 0-5.3-2-6.2-4.6H2.2v2.8C4 20.5 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.8 14c-.2-.7-.3-1.4-.3-2.1s.1-1.4.3-2.1V7H2.2C1.4 8.5 1 10.2 1 12s.4 3.5 1.2 5z"
    />
    <path
      fill="#EA4335"
      d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1C17.4 2.2 14.9 1 12 1 7.7 1 4 3.5 2.2 7l3.6 2.8C6.7 7.4 9.1 5.4 12 5.4z"
    />
  </svg>
);

export const IconMicrosoft = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path fill="#F25022" d="M2 2h9.5v9.5H2z" />
    <path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z" />
    <path fill="#00A4EF" d="M2 12.5h9.5V22H2z" />
    <path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z" />
  </svg>
);

export function LatinaLogo({ size = 28, color = '#6B2585', wordmark = true, white = false }) {
  const fg = white ? '#fff' : color;
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <rect x="13" y="4" width="6" height="24" rx="1.5" fill={fg} />
        <rect x="4" y="13" width="24" height="6" rx="1.5" fill={fg} />
      </svg>
      {wordmark && (
        <div style={{ lineHeight: 1.05, color: fg }}>
          <div
            style={{
              fontWeight: 800,
              fontSize: size * 0.46,
              letterSpacing: '0.18em',
            }}
          >
            GESTIÓN
          </div>
          <div
            style={{
              fontWeight: 800,
              fontSize: size * 0.46,
              letterSpacing: '0.18em',
              opacity: white ? 0.85 : 0.6,
            }}
          >
            HUMANA
          </div>
        </div>
      )}
    </div>
  );
}
