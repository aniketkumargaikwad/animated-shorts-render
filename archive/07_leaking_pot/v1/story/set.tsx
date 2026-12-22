// 07 leaking pot - set entry: photo assets, the bazaar, its lights, and the stacked keyword subtitles.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Stage} from './stage';
import {useStd} from '../../engine/look/phstd';
import {makeMats, Bazaar, TEX, MOD, Lights as L, type BM} from './bazaar';
import {WORDS} from './timeline';
import {FRAMES, show} from './captions';
export const Lights = L;
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '07_leaking_pot/mix.wav', bed: null};   // voice + effects + music, built by tools/mix.py
export const useSetData = () => { const s = useStd(TEX, MOD); return useMemo(() => (s ? makeMats(s) : null), [s]); };
export const SetBefore: React.FC<{d: BM | null; f: number; st: Stage; cam: THREE.Vector3; vel?: any; tod?: any}> = ({d, f, st, cam}) => (d ? <Bazaar m={d} f={f} cam={cam} people={st.people} /> : null);
export const SetAfter: React.FC<any> = () => null;
type Fr = {w: {t: string; s: number; key: boolean}[]; s: number; e: number};
const TL: Fr[] = (() => { let i = 0; const out = FRAMES.map((l) => { const w = l.split(' ').map((t) => ({t: show(t), s: WORDS[i++]?.[1] ?? 0, key: t.includes('*')})); return {w, s: w[0].s, e: WORDS[i - 1]?.[2] ?? 0}; }); if (i !== WORDS.length) throw new Error(`captions: ${i} words, voice has ${WORDS.length}`); return out.map((o, k) => ({...o, e: Math.min(o.e + 0.35, out[k + 1]?.s ?? 1e9)})); })();
const LIME = '#d6f73a', SH = '0 0 2px rgba(0,0,0,.95), 0 5px 10px rgba(0,0,0,.8), 0 0 34px rgba(0,0,0,.6)';
export const Caption: React.FC<{f: number; width: number}> = ({f, width}) => { const t = f / 30, i = TL.findIndex((o) => t >= o.s - 0.02 && t < o.e); if (i < 0) return null;
  const F = TL[i], k = width / 1080, a = F.w.findIndex((w) => w.key), b = F.w.length - 1 - [...F.w].reverse().findIndex((w) => w.key), pre = F.w.slice(0, a), key = F.w.slice(a, b + 1), post = F.w.slice(b + 1), flip = i % 2 === 1;
  const kl = key.map((w) => w.t).join(' ').length, big = Math.min(206, 1060 / Math.max(3.4, kl * 0.62)), pop = (s: number, o = 0.72) => { const u = Math.min(1, Math.max(0, (t - s + 0.03) / 0.13)), q = 1 - (1 - u) ** 3; return {opacity: Math.min(1, u * 2.2), transform: `translateY(${(1 - q) * 22 * k}px) scale(${o + (1 - o) * (q + 0.1 * Math.sin(Math.PI * u))})`}; };
  const row = (ws: Fr['w'], px: number, col: string, st: React.CSSProperties) => ws.length ? <div style={{display: 'flex', gap: px * 0.24 * k, fontSize: px * k, lineHeight: col === LIME ? 1.3 : 1.05, color: col, whiteSpace: 'nowrap', ...st}}>{ws.map((w, j) => <span key={j} style={{display: 'inline-block', transformOrigin: '50% 80%', ...pop(w.s)}}>{w.t}</span>)}</div> : null;
  return <div style={{position: 'absolute', left: 65 * k, width: 895 * k, top: 1085 * k, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', fontFamily: '"CapPop", "CapDeva", sans-serif', fontWeight: 800, letterSpacing: -1.2 * k, textShadow: SH}}><div style={{display: 'flex', flexDirection: 'column'}}>
    {row(pre, 80, '#fff', {alignSelf: flip ? 'flex-end' : 'flex-start', marginBottom: -big * 0.02 * k, zIndex: 2, paddingLeft: 26 * k, paddingRight: 26 * k})}{row(key, big, LIME, {alignSelf: 'center', fontWeight: 800, textShadow: SH + ', 0 0 26px rgba(190,240,40,.35)'})}{row(post, 80, '#fff', {alignSelf: flip ? 'flex-start' : 'flex-end', marginTop: -big * 0.06 * k, zIndex: 2, paddingLeft: 30 * k, paddingRight: 30 * k})}
  </div></div>; };
