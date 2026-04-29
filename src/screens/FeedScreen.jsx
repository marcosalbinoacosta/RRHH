import { useState } from 'react';
import { Card, Btn, Badge, Avatar } from '../components/ui.jsx';
import {
  IconStar, IconCake, IconAward, IconShieldCheck, IconCalendar,
  IconChevRight, IconPlus, IconClipboard, IconBeach, IconUser,
} from '../components/icons.jsx';
import { FEED_POSTS, BIRTHDAYS, EMPLOYEES } from '../data/mockData.js';

export default function FeedScreen() {
  return (
    <div className="grid grid-cols-[1fr_320px] gap-5 p-6 max-w-[1280px] mx-auto items-start">
      <div className="space-y-4">
        <Composer />
        {FEED_POSTS.map((post) => (
          <FeedPost key={post.id} post={post} />
        ))}
      </div>
      <FeedSidebar />
    </div>
  );
}

function Composer() {
  return (
    <Card>
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-brand-700 text-white flex items-center justify-center text-[12px] font-bold flex-shrink-0">
          CL
        </div>
        <div className="flex-1">
          <button className="w-full text-left text-[13.5px] text-slate-500 bg-slate-50 hover:bg-slate-100 rounded-lg px-4 py-2.5 border border-slate-200 transition-colors">
            Compartir un anuncio, una foto o un reconocimiento…
          </button>
          <div className="flex items-center gap-2 mt-3">
            <ComposerChip Icon={IconStar} label="Anuncio" />
            <ComposerChip Icon={IconAward} label="Reconocimiento" />
            <ComposerChip Icon={IconCalendar} label="Encuesta" />
            <ComposerChip Icon={IconBeach} label="Foto / video" />
            <div className="flex-1" />
            <Btn size="sm" Icon={IconPlus}>
              Publicar
            </Btn>
          </div>
        </div>
      </div>
    </Card>
  );
}

function ComposerChip({ Icon, label }) {
  return (
    <button className="inline-flex items-center gap-1.5 px-2.5 h-7 rounded-md text-[12px] text-slate-600 hover:bg-slate-100">
      <Icon size={13} />
      {label}
    </button>
  );
}

function FeedPost({ post }) {
  const [liked, setLiked] = useState(false);
  const author = post.author;

  return (
    <Card
      pad={false}
      className={post.pinned ? 'ring-1 ring-brand-200 border-brand-200' : ''}
    >
      {post.pinned && (
        <div className="px-5 py-2 bg-brand-50 border-b border-brand-100 flex items-center gap-2 text-[11.5px] font-semibold text-brand-700">
          <IconStar size={12} /> Anuncio fijado por dirección
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start gap-3">
          {author.color ? (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-[12.5px] flex-shrink-0"
              style={{ background: author.color }}
            >
              {author.initials}
            </div>
          ) : (
            <Avatar emp={author} size={40} />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <div className="text-[13.5px] font-semibold text-slate-900">{author.name}</div>
              {author.role && (
                <span className="text-[11px] text-slate-500">· {author.role}</span>
              )}
              {!author.role && author.position && (
                <span className="text-[11px] text-slate-500">· {author.position}</span>
              )}
            </div>
            <div className="text-[11.5px] text-slate-400 mt-0.5">{post.date}</div>
          </div>
        </div>

        <div className="mt-3">
          <PostBody post={post} />
        </div>

        <PostFooter post={post} liked={liked} onLike={() => setLiked((l) => !l)} />
      </div>
    </Card>
  );
}

function PostBody({ post }) {
  switch (post.type) {
    case 'announcement':
      return (
        <>
          {post.title && (
            <div className="text-[16px] font-semibold text-slate-900 leading-tight mb-1.5">
              {post.title}
            </div>
          )}
          <div className="text-[13.5px] text-slate-700 leading-relaxed">{post.body}</div>
          {post.image === 'gradient-purple' && (
            <div className="mt-3 h-44 rounded-lg brand-grad relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-[0.10]"
                style={{
                  backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'><g fill='%23ffffff'><rect x='35' y='10' width='10' height='60' rx='2'/><rect x='10' y='35' width='60' height='10' rx='2'/></g></svg>")`,
                  backgroundSize: '100px 100px',
                }}
              />
              <div className="relative h-full flex items-center justify-center text-white">
                <div className="text-center">
                  <IconShieldCheck size={32} className="mx-auto opacity-80" />
                  <div className="mt-2 text-[18px] font-semibold">Plan de beneficios 2026</div>
                  <div className="text-[12px] opacity-80 mt-0.5">vigente desde el 01/05/2026</div>
                </div>
              </div>
            </div>
          )}
        </>
      );
    case 'newhire':
      return (
        <>
          <div className="text-[13.5px] text-slate-700">{post.body}</div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {post.newHires.map((h) => (
              <div
                key={h.id}
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-100"
              >
                <Avatar emp={h} size={36} />
                <div className="min-w-0 flex-1">
                  <div className="text-[12.5px] font-semibold text-slate-900 truncate">
                    {h.name}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {h.position} · {h.area}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      );
    case 'recognition':
      return (
        <>
          <div className="text-[13.5px] text-slate-700">{post.body}</div>
          <div className="mt-3 p-3 rounded-lg flex items-center gap-3" style={{ background: 'linear-gradient(180deg,#FBF3DC,#F3E5B6)', border: '1px solid #E5CB91' }}>
            <div className="w-10 h-10 rounded-lg gold-grad flex items-center justify-center flex-shrink-0">
              <IconAward size={18} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12.5px] font-semibold gold-fg">Reconocimiento a {post.recipient.name}</div>
              <div className="text-[11.5px] text-gold-700/80 mt-0.5">Insignia · {post.badge}</div>
            </div>
            <Avatar emp={post.recipient} size={36} />
          </div>
        </>
      );
    case 'photo':
      return (
        <>
          <div className="text-[13.5px] text-slate-700">{post.body}</div>
          <div className="mt-3 h-56 rounded-lg overflow-hidden relative" style={{
            background: 'linear-gradient(180deg, #6B2585 0%, #82399F 30%, #C495D6 60%, #FAF4FC 100%)',
          }}>
            <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 w-full h-full">
              <polygon points="0,300 100,200 180,240 260,160 340,210 440,140 520,200 600,170 600,300" fill="rgba(0,0,0,0.35)" />
              <polygon points="0,300 80,250 160,270 240,220 320,255 400,210 480,250 560,225 600,240 600,300" fill="rgba(0,0,0,0.5)" />
              <circle cx="500" cy="60" r="22" fill="#FBF3DC" opacity="0.85" />
            </svg>
            <div className="absolute bottom-3 left-3 text-white text-[11px] font-semibold tracking-wide bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
              📍 Off-site Comercial · Sierras de Córdoba
            </div>
          </div>
        </>
      );
    case 'poll':
      return (
        <>
          <div className="text-[14px] font-semibold text-slate-900 mb-3">{post.body}</div>
          <div className="space-y-2">
            {post.options.map((opt, i) => (
              <div key={i} className="relative">
                <div
                  className="absolute inset-y-0 left-0 rounded-md bg-brand-100"
                  style={{ width: `${opt.pct}%` }}
                />
                <div className="relative flex items-center justify-between px-3 py-2 text-[12.5px]">
                  <span className="font-medium text-slate-800">{opt.label}</span>
                  <span className="num font-semibold text-slate-700">
                    {opt.pct}% <span className="text-slate-400 font-normal">· {opt.votes} votos</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-[11.5px] text-slate-500 mt-3 num">{post.totalVotes} respuestas · cierra el 30/04</div>
        </>
      );
    case 'birthday':
      return (
        <div className="flex items-center gap-3">
          <div className="text-[40px]">🎂</div>
          <div className="flex-1">
            <div className="text-[13.5px] text-slate-700">{post.body}</div>
            <div className="mt-2 flex items-center gap-2">
              <Avatar emp={post.recipient} size={32} />
              <div className="text-[12.5px] font-semibold text-slate-900">{post.recipient.name}</div>
              <span className="text-[11.5px] text-slate-500">
                · {post.recipient.position}
              </span>
            </div>
          </div>
        </div>
      );
    case 'training':
      return (
        <>
          <div className="text-[14px] font-semibold text-slate-900 mb-1">{post.title}</div>
          <div className="text-[13.5px] text-slate-700">{post.body}</div>
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-slate-200 bg-slate-50 text-[12px] text-slate-700 font-semibold cursor-pointer hover:bg-slate-100">
            Inscribirme <IconChevRight size={12} />
          </div>
        </>
      );
    case 'anniversary':
      return (
        <div className="flex items-center gap-3">
          <div className="text-[40px]">🏆</div>
          <div className="flex-1">
            <div className="text-[13.5px] text-slate-700">{post.body}</div>
            <div className="mt-2 flex items-center gap-2">
              <Avatar emp={post.recipient} size={32} />
              <div className="text-[12.5px] font-semibold text-slate-900">{post.recipient.name}</div>
            </div>
          </div>
        </div>
      );
    default:
      return <div className="text-[13.5px] text-slate-700">{post.body}</div>;
  }
}

function PostFooter({ post, liked, onLike }) {
  const reactionEntries = Object.entries(post.reactions || {});
  const total = reactionEntries.reduce((a, [, n]) => a + n, 0);

  return (
    <>
      <div className="mt-4 flex items-center gap-2 text-[11.5px] text-slate-500">
        <div className="flex -space-x-1">
          {reactionEntries.slice(0, 3).map(([emoji], i) => (
            <span
              key={emoji}
              className="w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] shadow-sm"
              style={{ zIndex: 10 - i }}
            >
              {emoji}
            </span>
          ))}
        </div>
        <span className="num">{total} reacciones</span>
        <span>·</span>
        <span className="num">{post.comments} comentarios</span>
      </div>
      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-1">
        <button
          onClick={onLike}
          className={`flex-1 h-9 rounded-md text-[12.5px] font-semibold flex items-center justify-center gap-1.5 ${
            liked ? 'text-brand-700 bg-brand-50' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <span>{liked ? '❤️' : '🤍'}</span> Me gusta
        </button>
        <button className="flex-1 h-9 rounded-md text-[12.5px] font-semibold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1.5">
          💬 Comentar
        </button>
        <button className="flex-1 h-9 rounded-md text-[12.5px] font-semibold text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1.5">
          🔁 Compartir
        </button>
      </div>
    </>
  );
}

function FeedSidebar() {
  const cumples = BIRTHDAYS.slice(0, 4);
  const ingresos = EMPLOYEES.slice(140, 145);

  return (
    <div className="space-y-4 sticky top-6">
      <Card pad={false}>
        <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
          <IconCake size={14} className="text-brand-600" />
          <div className="text-[13px] font-semibold text-slate-900">Cumpleaños esta semana</div>
        </div>
        <div className="divide-y divide-slate-100">
          {cumples.map((b) => (
            <div key={b.id} className="px-4 py-2.5 flex items-center gap-2.5">
              <Avatar emp={b} size={28} />
              <div className="flex-1 min-w-0">
                <div className="text-[12.5px] font-medium text-slate-900 truncate">{b.name}</div>
                <div className="text-[11px] text-slate-500 truncate">{b.area}</div>
              </div>
              <div className="num text-[11.5px] text-slate-600 font-semibold">{b.birthday}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card pad={false}>
        <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
          <IconUser size={14} className="text-emerald-600" />
          <div className="text-[13px] font-semibold text-slate-900">Nuevos ingresos</div>
        </div>
        <div className="divide-y divide-slate-100">
          {ingresos.map((e) => (
            <div key={e.id} className="px-4 py-2.5 flex items-center gap-2.5">
              <Avatar emp={e} size={28} />
              <div className="flex-1 min-w-0">
                <div className="text-[12.5px] font-medium text-slate-900 truncate">{e.name}</div>
                <div className="text-[11px] text-slate-500 truncate">
                  {e.position} · {e.sucursal.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card pad={false}>
        <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
          <IconClipboard size={14} className="text-sky-600" />
          <div className="text-[13px] font-semibold text-slate-900">Trending</div>
        </div>
        <div className="px-4 py-3 space-y-2">
          {[
            ['#beneficios2026', 47],
            ['#offsitecomercial', 31],
            ['#capacitaciones', 18],
            ['#cumpleaños', 12],
            ['#cultura', 9],
          ].map(([tag, n]) => (
            <div key={tag} className="flex items-center justify-between text-[12px]">
              <span className="text-brand-700 font-semibold">{tag}</span>
              <span className="num text-slate-500">{n} posts</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="text-[12px] text-slate-500 leading-relaxed">
          Tu compañía publicó <span className="font-semibold text-slate-900 num">8 posts</span>{' '}
          esta semana. El engagement promedio es del{' '}
          <span className="font-semibold text-slate-900 num">62%</span>.
        </div>
      </Card>
    </div>
  );
}
