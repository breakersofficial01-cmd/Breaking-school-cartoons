// SHOT 10 — end screen (owner request 2026-12-13):
//   "বোর্ডপ্রশ্নভিত্তিক দাগানো বই ও সম্পূর্ণ ক্লাস কমেন্টে"
// written in the owner's font Li Ador Noirrit (ANSI/Bijoy build, used ONLY here).
// The font maps Bangla glyphs to Latin code points, so the text below is the Bijoy
// encoding of the Unicode line (checked by rendering it next to the Unicode text):
//   বোর্ডপ্রশ্নভিত্তিক = ‡evW©cªkœwfwËK   দাগানো = `vMv‡bv   বই = eB   ও = I
//   সম্পূর্ণ = m¤ú~Y©   ক্লাস = K¬vm   কমেন্টে = K‡g‡›U
import React from 'react';
import {Boy, Singara, Star} from '../characters/Boy';
import {PIC_H, PIC_W} from '../config';
import {backOut, idle, shot, tw} from '../anim';

export const END_TEXT = {
  unicode: 'বোর্ডপ্রশ্নভিত্তিক দাগানো বই ও সম্পূর্ণ ক্লাস কমেন্টে',
  line1: '‡evW©cªkœwfwËK `vMv‡bv eB I', // বোর্ডপ্রশ্নভিত্তিক দাগানো বই ও
  line2: 'm¤ú~Y© K¬vm', // সম্পূর্ণ ক্লাস
  highlight: 'K‡g‡›U', // কমেন্টে
};
const FONT = '"Li Ador Noirrit ANSI"';
const AMBER = '#FFB21E';

const pop = (t: number, at: number) => tw(t, at, at + 0.35, 0, 1, backOut);

const textStyle = (size: number): React.CSSProperties => ({
  fontFamily: FONT, fontWeight: 700, fontSize: size, lineHeight: 1.25, color: '#fff', whiteSpace: 'nowrap',
  textShadow: '0 6px 0 #062417, 0 0 24px rgba(0,0,0,.35)', WebkitTextStroke: '2px #062417',
});

export const EndScreen: React.FC<{t: number}> = ({t}) => {
  const S = shot(10);
  const l = t - S.start;
  const k1 = pop(t, S.start + 0.2), k2 = pop(t, S.start + 0.5), k3 = pop(t, S.start + 0.8);
  const hiBounce = l > 1.15 ? 1 + Math.abs(Math.sin((l - 1.15) * 5)) * 0.06 : 1;
  const arrowY = Math.abs(Math.sin(l * 6)) * 18;
  const boysUp = tw(t, S.start + 0.45, S.start + 0.85, 360, 0, backOut);
  const base = PIC_H + 250 + boysUp;
  const glint = tw(t, S.start + 1.6, S.start + 1.75, 0, 1) * (1 - tw(t, S.start + 1.9, S.start + 2.2, 0, 1));
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: 'radial-gradient(circle at 50% 35%, #1f7a4b 0%, #0f4a2d 55%, #072b1a 100%)'}}>
      {/* slow rotating light rays + twinkles */}
      <svg width={PIC_W} height={PIC_H} style={{position: 'absolute', inset: 0, opacity: 0.18}}>
        <g transform={`translate(${PIC_W / 2} ${PIC_H * 0.36}) rotate(${l * 12})`}>
          {Array.from({length: 12}).map((_, i) => (
            <path key={i} d="M 0 0 L -60 -900 L 60 -900 Z" fill="#fff" transform={`rotate(${i * 30})`} />
          ))}
        </g>
      </svg>
      <svg width={PIC_W} height={PIC_H} style={{position: 'absolute', inset: 0}}>
        {/* twinkles kept clear of the two text lines (y 170–420) */}
        {[[90, 110], [990, 100], [150, 560], [930, 580], [540, 70]].map(([x, y], i) => (
          <Star key={i} x={x} y={y} r={14 * (0.5 + 0.5 * Math.abs(Math.sin(l * 4 + i)))} fill={AMBER} />
        ))}
      </svg>
      {/* the message */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        <div style={{...textStyle(86), transform: `scale(${k1})`, opacity: Math.min(1, k1 * 1.5)}}>{END_TEXT.line1}</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26, transform: `scale(${k2})`, opacity: Math.min(1, k2 * 1.5)}}>
          <span style={textStyle(104)}>{END_TEXT.line2}</span>
          <span style={{...textStyle(118), color: AMBER, display: 'inline-block', transform: `scale(${k3 * hiBounce})`}}>{END_TEXT.highlight}</span>
        </div>
      </div>
      {/* comment bubble + bouncing arrow */}
      <svg width={PIC_W} height={PIC_H} style={{position: 'absolute', inset: 0, opacity: tw(t, S.start + 1.0, S.start + 1.3, 0, 1)}}>
        <g transform={`translate(${PIC_W / 2} ${470 + arrowY * 0.7}) scale(0.85)`}>
          <path d="M -60 -40 h 120 a 18 18 0 0 1 18 18 v 52 a 18 18 0 0 1 -18 18 h -70 l -30 26 v -26 h -20 a 18 18 0 0 1 -18 -18 v -52 a 18 18 0 0 1 18 -18 z" fill="#fff" stroke="#062417" strokeWidth={6} />
          {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={4} r={8} fill="#0f4a2d" />)}
          <path d="M -22 100 h 44 v 40 h 26 l -48 52 l -48 -52 h 26 z" fill={AMBER} stroke="#062417" strokeWidth={6} strokeLinejoin="round" />
        </g>
      </svg>
      {/* the three boys pop up from the bottom */}
      <svg width={PIC_W} height={PIC_H} style={{position: 'absolute', inset: 0}}>
        <Boy id="B" x={250} y={base + 40} scale={1.05} pose={idle(t, 'B', {mouth: 'grin', eyes: 'happy', turn: 0.3, handR: <Singara bitten />, armR: {sh: 8, el: -70}})} />
        <Boy id="C" x={830} y={base} scale={1.0} pose={idle(t, 'C', {mouth: 'sly', eyes: 'half', turn: -0.3, browTilt: -6, glint, armR: {sh: -20, el: -150 * Math.min(1, glint * 3)}})} />
        <Boy id="A" x={540} y={base + 20} scale={1.05} pose={idle(t, 'A', {mouth: 'grin', wink: l > 1.3 && l < 1.9, armL: {sh: 150 + Math.sin(l * 8) * 6, el: -10}})} />
      </svg>
    </div>
  );
};
