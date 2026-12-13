// SHOTS 8–9 — close-up of A's phone, then the push-in hand-off.
// Owner request 2026-12-13: the phone shows the REAL YouTube app (dark mode) with the
// real Breaking School channel, built from the owner's own screenshot
// (banner / avatar / thumbnails cropped into public/phone/, originals in ep1/brand/channel/).
// Shot 8: home screen -> YouTube -> search "Breaking School" -> channel -> tap the
//         "গ্যাসীয় বিনিময়" video -> player opens with a loading circle.
// Shot 9: the camera pushes in until the 16:9 player fills the frame width while the
//         rest of the app fades to black; hold 0.5 s = hand-off frame.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {INK, PIC_H, PIC_W} from '../config';
import {TL, keys, shot, tw} from '../anim';
import {Stage, girlActors} from './stage';

const P = TL.cues.phone;
const TYPED = TL.cues.typed;
const KEYS = TL.cues.keys;
const SKIN = '#C98B5B';
const UI = 'Roboto, "Hind Siliguri", Arial, sans-serif';
const BG = '#0f0f0f', FG = '#f1f1f1', SUB = '#aaaaaa', CHIP = '#272727';

// the real channel (from the owner's screenshot)
const CHANNEL = {name: 'Breaking School', handle: '@BreakingSchool-v7d', subs: '65 subscribers', about: 'Break the records'};
export const VIDEOS = [
  {title: 'গ্যাসীয় বিনিময় | SSC TYPEWISE MCQ SOLVE', img: 'phone/thumb_gasiyo.jpg', meta: '105 views · 9 days ago'},
  {title: 'খাদ্য, পুষ্টি ও পরিপাক || SSC Biology Chapter', img: 'phone/thumb_khaddo.jpg', meta: '117 views · 10 days ago'},
];

// phone geometry in picture pixels
const PH = {x: 280, y: 40, w: 520, h: 1080, bezel: 18};
const SCR = {x: PH.x + PH.bezel, y: PH.y + PH.bezel, w: PH.w - PH.bezel * 2, h: PH.h - PH.bezel * 2};
const STATUS = 36;
const PLAYER = {x: 0, y: STATUS, w: SCR.w, h: Math.round((SCR.w * 9) / 16)}; // 16:9 player (screen coords)

// channel page layout (screen coords), shared by the drawing and the tap targets
const CH = {bannerY: STATUS + 50, bannerH: 126, rowY: STATUS + 188, subY: STATUS + 330, tabsY: STATUS + 384, chipsY: STATUS + 436, listY: STATUS + 486, rowH: 132, thumbW: 214};

const KB_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const KB_TOP = SCR.h - 300;
const keyPos = (ch: string) => {
  if (ch === ' ') return {x: SCR.w / 2, y: KB_TOP + 3 * 62 + 40};
  const c = ch.toLowerCase();
  for (let r = 0; r < 3; r++) {
    const i = KB_ROWS[r].indexOf(c);
    if (i >= 0) {
      const kw = SCR.w / 10;
      return {x: kw * i + kw / 2 + r * kw * 0.5, y: KB_TOP + r * 62 + 36};
    }
  }
  return {x: SCR.w / 2, y: KB_TOP};
};

// tap targets (screen coords)
const TAP = {
  open: {x: SCR.w * 0.375, y: 210},
  search: {x: SCR.w - 40, y: STATUS + 28},
  channel: {x: 70, y: STATUS + 134},
  video: {x: 14 + CH.thumbW / 2, y: CH.listY + 60},
};

// red rounded play button (YouTube app logo shape)
const YtMark: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 100 70">
    <rect x="0" y="0" width="100" height="70" rx="17" fill="#FF0000" />
    <path d="M 40 20 L 66 35 L 40 50 Z" fill="#fff" />
  </svg>
);
const YtLogo: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', gap: 4}}>
    <YtMark w={34} />
    <span style={{fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 22, letterSpacing: -1, color: FG}}>YouTube</span>
  </div>
);

// simple line icons
const Icon: React.FC<{d: string; size?: number}> = ({d, size = 24}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={FG} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const IC = {
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z M15.5 15.5 L21 21',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 20a2 2 0 0 0 4 0',
  cast: 'M3 7V5h18v14h-7 M3 11a8 8 0 0 1 8 8 M3 15a4 4 0 0 1 4 4 M3 19h.01',
  back: 'M19 12H5 M11 6l-6 6 6 6',
  more: 'M12 5h.01 M12 12h.01 M12 19h.01',
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3',
};

const Spinner: React.FC<{t: number; size: number}> = ({t, size}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{transform: `rotate(${(t * 360) % 360}deg)`}}>
    <circle cx="20" cy="20" r="15" fill="none" stroke="#3a3a3a" strokeWidth="4" />
    <path d="M 20 5 A 15 15 0 0 1 35 20" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Avatar: React.FC<{size: number}> = ({size}) => (
  <Img src={staticFile('phone/avatar.jpg')} style={{width: size, height: size, borderRadius: size, objectFit: 'cover', flexShrink: 0}} />
);

const clamp2: React.CSSProperties = {display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'};

const SearchBar: React.FC<{text: React.ReactNode}> = ({text}) => (
  <div style={{height: 56, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px'}}>
    <Icon d={IC.back} />
    <div style={{flex: 1, height: 40, borderRadius: 20, background: CHIP, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: 'Arial', fontSize: 19}}>{text}</div>
    <div style={{width: 40, height: 40, borderRadius: 20, background: CHIP, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon d={IC.mic} size={20} /></div>
  </div>
);

// ---------------------------------------------------------------- screen states
const Screen: React.FC<{t: number}> = ({t}) => {
  const sty: React.CSSProperties = {position: 'absolute', inset: 0, background: BG, color: FG, fontFamily: UI};
  const status = (
    <div style={{height: STATUS, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 22px', fontFamily: 'Arial', fontSize: 16, fontWeight: 700, color: FG}}>
      <span>2:25</span><span>▂▄▆ ▮ 41%</span>
    </div>
  );
  // 1) phone home screen
  if (t < P.open + 0.15) {
    const apps = ['#34A853', 'YT', '#4285F4', '#FBBC05', '#9C27B0', '#00ACC1', '#FF7043', '#5C6BC0', '#8D6E63', '#26A69A', '#EC407A', '#7CB342'];
    return (
      <div style={{...sty, background: 'linear-gradient(160deg,#1d2b4f,#4b2d6b)'}}>
        {status}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22, padding: '40px 22px'}}>
          {apps.map((c, i) => (
            <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
              {c === 'YT' ? <div style={{width: 80, height: 80, borderRadius: 20, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><YtMark w={52} /></div> : <div style={{width: 80, height: 80, borderRadius: 20, background: c}} />}
              <div style={{fontFamily: 'Arial', fontSize: 15, color: '#fff'}}>{c === 'YT' ? 'YouTube' : ''}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // 2) YouTube home, then search with the keyboard
  if (t < P.result) {
    const typing = t >= P.searchTap + 0.1;
    const n = KEYS.filter((k) => t >= k).length;
    const kbUp = tw(t, P.searchTap, P.searchTap + 0.25, 300, 0);
    const pressed = KEYS.findIndex((k) => t >= k && t < k + 0.09);
    return (
      <div style={sty}>
        {status}
        {typing ? (
          <SearchBar text={<>
            {n === 0 ? <span style={{color: SUB}}>Search YouTube</span> : TYPED.slice(0, n)}
            {Math.floor(t * 3) % 2 === 0 ? <span style={{width: 2, height: 22, background: '#3ea6ff', marginLeft: 2}} /> : null}
          </>} />
        ) : (
          <div style={{height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px'}}>
            <YtLogo />
            <div style={{display: 'flex', gap: 22}}><Icon d={IC.cast} /><Icon d={IC.bell} /><Icon d={IC.search} /></div>
          </div>
        )}
        <div style={{display: 'flex', gap: 8, padding: '6px 12px'}}>
          {['All', 'Music', 'Live', 'Education', 'Gaming'].map((c, i) => (
            <div key={c} style={{padding: '6px 12px', borderRadius: 8, background: i === 0 ? FG : CHIP, color: i === 0 ? BG : FG, fontFamily: 'Arial', fontSize: 15}}>{c}</div>
          ))}
        </div>
        {[0, 1].map((i) => (
          <div key={i} style={{marginTop: 12}}>
            <div style={{height: 272, background: '#262626'}} />
            <div style={{display: 'flex', gap: 10, padding: 12}}>
              <div style={{width: 36, height: 36, borderRadius: 18, background: '#333'}} />
              <div style={{flex: 1}}><div style={{height: 14, background: '#333', borderRadius: 4, width: '90%'}} /><div style={{height: 12, background: '#2a2a2a', borderRadius: 4, width: '60%', marginTop: 8}} /></div>
            </div>
          </div>
        ))}
        {typing ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: KB_TOP - 14 + kbUp, height: 320, background: '#1f1f1f', paddingTop: 8}}>
            {KB_ROWS.map((row, r) => (
              <div key={r} style={{display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 12}}>
                {[...row].map((ch) => {
                  const on = pressed >= 0 && TYPED[pressed].toLowerCase() === ch;
                  return <div key={ch} style={{width: SCR.w / 10 - 6, height: 50, borderRadius: 7, background: on ? '#6b6b6b' : '#3c3c3c', color: FG, fontFamily: 'Arial', fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ch}</div>;
                })}
              </div>
            ))}
            <div style={{margin: '0 auto', width: 260, height: 50, borderRadius: 7, background: pressed >= 0 && TYPED[pressed] === ' ' ? '#6b6b6b' : '#3c3c3c'}} />
          </div>
        ) : null}
      </div>
    );
  }
  // 3) search results: channel first, then its newest video
  if (t < P.channelTap + 0.15) {
    return (
      <div style={sty}>
        {status}
        <SearchBar text={TYPED} />
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '20px 18px', borderBottom: '1px solid #272727'}}>
          <Avatar size={104} />
          <div>
            <div style={{fontFamily: 'Arial', fontWeight: 700, fontSize: 22}}>{CHANNEL.name}</div>
            <div style={{fontSize: 15, color: SUB, marginTop: 4}}>{CHANNEL.handle} · {CHANNEL.subs}</div>
            <div style={{marginTop: 10, display: 'inline-block', background: FG, color: BG, borderRadius: 18, padding: '6px 16px', fontFamily: 'Arial', fontWeight: 700, fontSize: 15}}>Subscribe</div>
          </div>
        </div>
        <div style={{marginTop: 12}}>
          <Img src={staticFile(VIDEOS[0].img)} style={{width: SCR.w, height: PLAYER.h, objectFit: 'cover'}} />
          <div style={{display: 'flex', gap: 10, padding: 12}}>
            <Avatar size={36} />
            <div>
              <div style={{fontWeight: 600, fontSize: 18, lineHeight: 1.35, ...clamp2}}>{VIDEOS[0].title}</div>
              <div style={{fontSize: 14, color: SUB, marginTop: 4}}>{CHANNEL.name} · {VIDEOS[0].meta}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  // 4) the channel page (like the owner's screenshot, as a viewer sees it)
  if (t < P.videoTap + 0.15) {
    return (
      <div style={sty}>
        {status}
        <div style={{position: 'absolute', top: STATUS, left: 0, right: 0, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px'}}>
          <Icon d={IC.back} />
          <div style={{display: 'flex', gap: 22}}><Icon d={IC.search} /><Icon d={IC.more} /></div>
        </div>
        <Img src={staticFile('phone/banner.jpg')} style={{position: 'absolute', left: 14, top: CH.bannerY, width: SCR.w - 28, height: CH.bannerH, borderRadius: 10, objectFit: 'cover'}} />
        <div style={{position: 'absolute', left: 14, top: CH.rowY, display: 'flex', alignItems: 'center', gap: 14}}>
          <Avatar size={92} />
          <div>
            <div style={{fontFamily: 'Arial', fontWeight: 700, fontSize: 30, letterSpacing: -0.5}}>{CHANNEL.name}</div>
            <div style={{fontSize: 16, color: FG, marginTop: 2}}>{CHANNEL.handle}</div>
            <div style={{fontSize: 15, color: SUB, marginTop: 2}}>{CHANNEL.subs}</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 14, top: CH.rowY + 104, fontSize: 16, color: SUB}}>{CHANNEL.about} <span style={{color: FG, fontWeight: 700}}>...more</span></div>
        <div style={{position: 'absolute', left: 14, right: 14, top: CH.subY, height: 40, borderRadius: 20, background: FG, color: BG, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Arial', fontWeight: 700, fontSize: 16}}>Subscribe</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: CH.tabsY, height: 44, display: 'flex', gap: 26, padding: '0 16px', fontFamily: 'Arial', fontSize: 17, borderBottom: '1px solid #272727'}}>
          {['Home', 'Videos', 'Shorts', 'Posts'].map((x) => (
            <span key={x} style={{color: x === 'Videos' ? FG : SUB, fontWeight: x === 'Videos' ? 700 : 400, borderBottom: x === 'Videos' ? `3px solid ${FG}` : 'none', paddingTop: 10, height: 31}}>{x}</span>
          ))}
        </div>
        <div style={{position: 'absolute', left: 14, top: CH.chipsY, display: 'flex', gap: 8}}>
          {['Latest', 'Popular', 'Oldest'].map((c, i) => (
            <div key={c} style={{padding: '6px 14px', borderRadius: 8, background: i === 0 ? FG : CHIP, color: i === 0 ? BG : FG, fontFamily: 'Arial', fontSize: 15}}>{c}</div>
          ))}
        </div>
        {VIDEOS.map((v, i) => (
          <div key={i} style={{position: 'absolute', left: 14, right: 10, top: CH.listY + i * CH.rowH, display: 'flex', gap: 12}}>
            <Img src={staticFile(v.img)} style={{width: CH.thumbW, height: Math.round((CH.thumbW * 9) / 16), borderRadius: 10, objectFit: 'cover', flexShrink: 0}} />
            <div style={{minWidth: 0}}>
              <div style={{fontSize: 17, lineHeight: 1.35, ...clamp2}}>{v.title}</div>
              <div style={{fontSize: 13, color: SUB, marginTop: 4}}>{v.meta}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  // 5) player: black 16:9 box with a loading circle, video info below
  return (
    <div style={sty}>
      {status}
      <div style={{position: 'absolute', left: PLAYER.x, top: PLAYER.y, width: PLAYER.w, height: PLAYER.h, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Spinner t={t} size={44} />
      </div>
      <div style={{position: 'absolute', top: PLAYER.y + PLAYER.h + 12, left: 14, right: 14}}>
        <div style={{fontWeight: 700, fontSize: 20, lineHeight: 1.35}}>{VIDEOS[0].title}</div>
        <div style={{fontSize: 14, color: SUB, marginTop: 6}}>{VIDEOS[0].meta}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14}}>
          <Avatar size={40} />
          <span style={{fontFamily: 'Arial', fontWeight: 700, fontSize: 17}}>{CHANNEL.name}</span>
          <span style={{fontSize: 14, color: SUB}}>65</span>
          <div style={{marginLeft: 'auto', background: FG, color: BG, borderRadius: 18, padding: '6px 16px', fontFamily: 'Arial', fontWeight: 700, fontSize: 15}}>Subscribe</div>
        </div>
      </div>
    </div>
  );
};

// where A's thumb is (screen coords) and whether it is pressing
const thumbAt = (t: number) => {
  const rest = {x: SCR.w + 40, y: SCR.h - 80};
  const targets: {at: number; p: {x: number; y: number}}[] = [
    {at: P.open, p: TAP.open},
    {at: P.searchTap, p: TAP.search},
    ...KEYS.map((k, i) => ({at: k, p: keyPos(TYPED[i])})),
    {at: P.channelTap, p: TAP.channel},
    {at: P.videoTap, p: TAP.video},
  ];
  let best = null as null | {at: number; p: {x: number; y: number}};
  for (const g of targets) if (Math.abs(t - g.at) < 0.35 && (!best || Math.abs(t - g.at) < Math.abs(t - best.at))) best = g;
  if (!best) return {...rest, press: 0};
  const d = Math.abs(t - best.at);
  const k = d < 0.06 ? 1 : 1 - (d - 0.06) / 0.29;
  const isKey = KEYS.includes(best.at);
  const from = isKey ? {x: best.p.x + 20, y: best.p.y + 40} : rest;
  return {x: from.x + (best.p.x - from.x) * k, y: from.y + (best.p.y - from.y) * k, press: d < 0.06 ? 1 : 0};
};

export const PhoneShots: React.FC<{t: number}> = ({t}) => {
  const s8 = shot(8), s9 = shot(9);
  // shot 9: scale so the player is as wide as the picture, centred vertically
  const z = tw(t, s9.start, s9.start + 0.5, 0, 1);
  const box = {x: SCR.x + PLAYER.x, y: SCR.y + PLAYER.y, w: PLAYER.w, h: PLAYER.h};
  const zsEnd = PIC_W / box.w;
  const zs = 1 + (zsEnd - 1) * z;
  const targetY = (PIC_H - box.h * zsEnd) / 2;
  const rx = box.x * (1 - z), ry = box.y + (targetY - box.y) * z;
  const sway = t < s9.start ? Math.sin(t * 1.3) * 4 : 0;
  const push = keys(t, [[s8.start, 1], [s8.end, 1.04]]);
  const tx = z > 0 ? rx - box.x * zs : (PIC_W / 2) * (1 - push);
  const ty = z > 0 ? ry - box.y * zs : (PIC_H / 2) * (1 - push);
  const scale = z > 0 ? zs : push;
  const th = thumbAt(t);
  const tapRipple = [P.open, P.searchTap, P.channelTap, P.videoTap].find((a) => t >= a && t < a + 0.35);
  const rip = tapRipple != null ? (t - tapRipple) / 0.35 : -1;
  const ripP = tapRipple === P.open ? TAP.open : tapRipple === P.searchTap ? TAP.search : tapRipple === P.channelTap ? TAP.channel : TAP.video;
  // centre of the player on screen (for the loading circle above the fade)
  const spinCx = rx + (box.w * zs) / 2, spinCy = ry + (box.h * zs) / 2;
  const spinSize = 44 * (1 + 0.6 * z);
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: '#000'}}>
      <Stage world="field" cam={{pos: [5, 1.5, 3], target: [5, 1.6, -8], fov: 45}} t={t} actors={girlActors()} blur={12} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty + sway}px) scale(${scale})`}}>
        <div style={{position: 'absolute', left: PH.x, top: PH.y, width: PH.w, height: PH.h, borderRadius: 60, background: '#111', border: `5px solid ${INK}`, boxSizing: 'border-box', boxShadow: '0 20px 60px rgba(0,0,0,.45)'}} />
        <div style={{position: 'absolute', left: SCR.x, top: SCR.y, width: SCR.w, height: SCR.h, borderRadius: 44, overflow: 'hidden', background: BG}}>
          <Screen t={t} />
          {rip >= 0 ? <div style={{position: 'absolute', left: ripP.x - 40 * (0.4 + rip), top: ripP.y - 40 * (0.4 + rip), width: 80 * (0.4 + rip), height: 80 * (0.4 + rip), borderRadius: '50%', background: 'rgba(255,255,255,.22)', opacity: 1 - rip}} /> : null}
        </div>
        {/* hands (A's skin): left hand grips the left edge, right thumb taps */}
        <svg width={PIC_W} height={PIC_H} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
          <path d={`M ${PH.x - 70} ${PIC_H + 40} Q ${PH.x - 60} ${PIC_H - 300} ${PH.x + 10} ${PIC_H - 330} Q ${PH.x + 60} ${PIC_H - 330} ${PH.x + 50} ${PIC_H - 250} Q ${PH.x + 40} ${PIC_H - 120} ${PH.x + 90} ${PIC_H + 40} Z`} fill={SKIN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M ${PH.x + PH.w + 80} ${PIC_H + 40} Q ${PH.x + PH.w + 60} ${PIC_H - 260} ${PH.x + PH.w - 10} ${PIC_H - 300} L ${PH.x + PH.w - 40} ${PIC_H + 40} Z`} fill={SKIN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          {z === 0 ? (
            <g transform={`translate(${SCR.x + th.x} ${SCR.y + th.y + (th.press ? 4 : 0)})`}>
              <path d="M -26 0 Q -30 -30 0 -32 Q 30 -30 26 0 L 60 260 L -10 280 Z" fill={SKIN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <ellipse cx={0} cy={-14} rx={16} ry={12} fill="#E9B48C" />
            </g>
          ) : null}
        </svg>
      </div>
      {/* shot 9: everything except the player fades to black; the loading circle stays */}
      {z > 0 ? (
        <>
          <div style={{position: 'absolute', inset: 0, background: '#000', opacity: z}} />
          <div style={{position: 'absolute', left: spinCx - spinSize / 2, top: spinCy - spinSize / 2}}>
            <Spinner t={t} size={spinSize} />
          </div>
        </>
      ) : null}
    </div>
  );
};
