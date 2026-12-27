import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {theme, ShotProps} from "./theme";

// 24 parameterized shot primitives. Catalog shots reference these by name in
// catalog/shots.json (remotion_component). Every component animates in on a
// spring, settles, and holds - the final state is always readable.

const usePop = (delay = 0) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping: 14, stiffness: 160}});
};

const Stage: React.FC<ShotProps & {children: React.ReactNode}> = ({background, foreground, children}) => (
  <AbsoluteFill style={{background: background ?? theme.paper, color: foreground ?? theme.ink, fontFamily: theme.font, alignItems: "center", justifyContent: "center", padding: "6%"}}>
    {children}
  </AbsoluteFill>
);

export const HeroTitle: React.FC<ShotProps> = (p) => {
  const s = usePop();
  return <Stage {...p}><div style={{fontSize: 110, fontWeight: 900, textAlign: "center", lineHeight: 1.05, transform: `scale(${0.8 + 0.2 * s})`, opacity: s}}>{p.title ?? "One big idea"}</div>{p.subtitle ? <div style={{fontSize: 40, marginTop: 28, opacity: s}}>{p.subtitle}</div> : null}</Stage>;
};

export const KineticWords: React.FC<ShotProps> = (p) => {
  const words = (p.title ?? "Words land one by one").split(" ");
  return <Stage {...p}><div style={{display: "flex", flexWrap: "wrap", gap: 18, justifyContent: "center", maxWidth: "90%"}}>{words.map((w, i) => <Word key={i} word={w} delay={i * 5} accent={i === words.length - 1 ? (p.accent ?? theme.accent) : undefined} />)}</div></Stage>;
};
const Word: React.FC<{word: string; delay: number; accent?: string}> = ({word, delay, accent}) => {
  const s = usePop(delay);
  return <span style={{fontSize: 92, fontWeight: 900, color: accent, transform: `translateY(${(1 - s) * 60}px) scale(${0.7 + 0.3 * s})`, opacity: s}}>{word}</span>;
};

export const NumberCounter: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const target = p.value ?? 1000;
  const shown = Math.round(interpolate(frame, [0, Math.min(45, durationInFrames - 12)], [0, target], {extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3)}));
  return <Stage {...p}>{p.subtitle ? <div style={{fontSize: 38, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase"}}>{p.subtitle}</div> : null}<div style={{fontSize: 190, fontWeight: 900, color: p.accent ?? theme.accent}}>{p.prefix ?? ""}{shown.toLocaleString()}{p.suffix ?? ""}</div>{p.title ? <div style={{fontSize: 42}}>{p.title}</div> : null}</Stage>;
};

export const BarRace: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const items = p.items ?? ["Option A|40", "Option B|85"];
  return <Stage {...p}><div style={{width: "82%"}}>{items.map((it, i) => { const [label, v] = it.split("|"); const w = interpolate(frame, [i * 6, 40 + i * 6], [0, Number(v)], {extrapolateRight: "clamp"}); return <div key={i} style={{marginBottom: 36}}><div style={{fontSize: 40, fontWeight: 800, marginBottom: 10}}>{label}</div><div style={{height: 64, width: `${w}%`, background: i === items.length - 1 ? (p.accent ?? theme.accent) : theme.blue, borderRadius: 12}} /></div>; })}</div></Stage>;
};

export const ReceiptCard: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const items = p.items ?? ["Item one|$40", "Item two|$25", "Total|$65"];
  return <Stage {...p}><div style={{background: theme.white, borderRadius: 18, padding: "48px 56px", width: "72%", boxShadow: "0 24px 60px rgba(0,0,0,0.18)", fontFamily: "monospace"}}>{items.map((it, i) => { const [label, v] = it.split("|"); const on = frame > i * 14; const last = i === items.length - 1; return <div key={i} style={{display: "flex", justifyContent: "space-between", fontSize: last ? 52 : 42, fontWeight: last ? 900 : 500, borderTop: last ? "3px dashed #999" : "none", paddingTop: last ? 20 : 8, opacity: on ? 1 : 0}}><span>{label}</span><span>{v}</span></div>; })}</div></Stage>;
};

export const PhoneFrame: React.FC<ShotProps> = (p) => {
  const s = usePop();
  return <Stage {...p}><div style={{width: 420, height: 820, border: `14px solid ${theme.ink}`, borderRadius: 56, background: theme.white, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 36, transform: `translateY(${(1 - s) * 80}px)`, opacity: s}}><div style={{fontSize: 54, fontWeight: 900, textAlign: "center"}}>{p.title ?? "App screen"}</div>{p.subtitle ? <div style={{fontSize: 34, marginTop: 20, textAlign: "center"}}>{p.subtitle}</div> : null}</div></Stage>;
};

export const CursorTap: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 30], [-260, 90], {extrapolateRight: "clamp"});
  const y = interpolate(frame, [0, 30], [180, 30], {extrapolateRight: "clamp"});
  const ripple = interpolate(frame, [32, 48], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <Stage {...p}><div style={{position: "relative", background: p.accent ?? theme.blue, color: theme.white, fontSize: 52, fontWeight: 900, padding: "34px 72px", borderRadius: 999}}>{p.title ?? "Try it free"}<div style={{position: "absolute", left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, fontSize: 64}}>➤</div><div style={{position: "absolute", left: "50%", top: "50%", width: 40 + ripple * 160, height: 40 + ripple * 160, marginLeft: -(20 + ripple * 80), marginTop: -(20 + ripple * 80), border: `5px solid ${theme.highlight}`, borderRadius: "50%", opacity: 1 - ripple}} /></div></Stage>;
};

export const CardFan: React.FC<ShotProps> = (p) => {
  const items = p.items ?? ["One", "Two", "Three"];
  return <Stage {...p}><div style={{display: "flex", gap: 28}}>{items.map((it, i) => <FanCard key={i} label={it} delay={i * 7} tilt={(i - (items.length - 1) / 2) * 6} />)}</div></Stage>;
};
const FanCard: React.FC<{label: string; delay: number; tilt: number}> = ({label, delay, tilt}) => {
  const s = usePop(delay);
  return <div style={{width: 340, height: 460, background: theme.white, borderRadius: 24, boxShadow: "0 20px 50px rgba(0,0,0,0.16)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, fontWeight: 900, padding: 24, textAlign: "center", transform: `translateY(${(1 - s) * 160}px) rotate(${tilt * s}deg)`, opacity: s}}>{label}</div>;
};

export const SplitCompare: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [10, 50], [18, 62], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const items = p.items ?? ["Before", "After"];
  return <AbsoluteFill style={{fontFamily: theme.font}}><div style={{position: "absolute", inset: 0, background: "#CBD5E1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, fontWeight: 900, color: theme.ink}}>{items[0]}</div><div style={{position: "absolute", top: 0, bottom: 0, left: `${split}%`, right: 0, background: p.accent ?? theme.teal, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 84, fontWeight: 900, color: theme.white, overflow: "hidden"}}>{items[1]}</div><div style={{position: "absolute", top: 0, bottom: 0, left: `${split}%`, width: 8, background: theme.white}} /></AbsoluteFill>;
};

export const ProgressRing: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const target = p.value ?? 80;
  const pct = interpolate(frame, [0, 45], [0, target], {extrapolateRight: "clamp"});
  const r = 220; const c = 2 * Math.PI * r;
  return <Stage {...p}><svg width={560} height={560} viewBox="0 0 560 560"><circle cx={280} cy={280} r={r} fill="none" stroke="#E5E7EB" strokeWidth={44} /><circle cx={280} cy={280} r={r} fill="none" stroke={p.accent ?? theme.accent} strokeWidth={44} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform="rotate(-90 280 280)" /></svg><div style={{position: "absolute", fontSize: 120, fontWeight: 900}}>{Math.round(pct)}%</div>{p.title ? <div style={{fontSize: 42, marginTop: 24}}>{p.title}</div> : null}</Stage>;
};

export const SpeechBubble: React.FC<ShotProps> = (p) => {
  const s = usePop();
  return <Stage {...p}><div style={{background: theme.white, border: `6px solid ${theme.ink}`, borderRadius: 36, padding: "44px 56px", fontSize: 62, fontWeight: 800, maxWidth: "80%", textAlign: "center", transform: `scale(${0.7 + 0.3 * s})`, opacity: s}}>{p.title ?? "Wait, really?"}</div>{p.subtitle ? <div style={{fontSize: 36, marginTop: 26, fontWeight: 700}}>{p.subtitle}</div> : null}</Stage>;
};

export const CharacterPop: React.FC<ShotProps> = (p) => {
  const s = usePop();
  const frame = useCurrentFrame();
  const bounce = Math.abs(Math.sin(frame / 9)) * 14;
  return <Stage {...p}><div style={{fontSize: 260, transform: `translateY(${-bounce}px) scale(${0.6 + 0.4 * s})`, opacity: s}}>●</div><div style={{fontSize: 64, fontWeight: 900, color: p.accent ?? theme.accent, textAlign: "center"}}>{p.title ?? "Whoa."}</div>{p.subtitle ? <div style={{fontSize: 38, marginTop: 14}}>{p.subtitle}</div> : null}</Stage>;
};

export const LowerThird: React.FC<ShotProps> = (p) => {
  const s = usePop(8);
  return <AbsoluteFill style={{background: p.background ?? "#E8EEF5", fontFamily: theme.font}}><div style={{position: "absolute", left: "6%", bottom: "10%", background: theme.ink, color: theme.white, padding: "26px 40px", borderRadius: 16, transform: `translateX(${(1 - s) * -120}px)`, opacity: s}}><div style={{fontSize: 52, fontWeight: 900}}>{p.title ?? "Speaker name"}</div><div style={{fontSize: 34, color: theme.highlight}}>{p.subtitle ?? "Role, place"}</div></div></AbsoluteFill>;
};

export const CaptionBand: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const words = (p.title ?? "Captions timed to every spoken word").split(" ");
  const active = Math.floor(frame / 7);
  return <Stage {...p}><div style={{background: "rgba(0,0,0,0.82)", color: theme.white, fontSize: 58, fontWeight: 800, padding: "30px 44px", borderRadius: 18, maxWidth: "86%", textAlign: "center", lineHeight: 1.25}}>{words.map((w, i) => <span key={i} style={{color: i <= active ? theme.highlight : theme.white}}>{w} </span>)}</div></Stage>;
};

export const LogoLockup: React.FC<ShotProps> = (p) => {
  const s = usePop();
  return <Stage {...p}><div style={{width: 150, height: 150, borderRadius: 36, background: p.accent ?? theme.accent, color: theme.white, fontSize: 92, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.6 + 0.4 * s})`, opacity: s}}>{(p.title ?? "V").charAt(0)}</div><div style={{fontSize: 84, fontWeight: 900, marginTop: 34, opacity: s}}>{p.title ?? "Video CutDirector"}</div>{p.subtitle ? <div style={{fontSize: 38, marginTop: 12, opacity: s}}>{p.subtitle}</div> : null}</Stage>;
};

export const ChartDraw: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 50], [0, 1], {extrapolateRight: "clamp"});
  const points = "60,420 260,360 460,380 660,240 860,150 1040,90";
  return <Stage {...p}>{p.title ? <div style={{fontSize: 54, fontWeight: 900, marginBottom: 20}}>{p.title}</div> : null}<svg width={1100} height={500} viewBox="0 0 1100 500"><polyline points={points} fill="none" stroke={p.accent ?? theme.blue} strokeWidth={12} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - draw)} /><circle cx={1040} cy={90} r={20} fill={theme.accent} opacity={draw > 0.95 ? 1 : 0} /></svg>{p.subtitle ? <div style={{fontSize: 38}}>{p.subtitle}</div> : null}</Stage>;
};

export const ChecklistBuild: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const items = p.items ?? ["Step one", "Step two", "Step three"];
  return <Stage {...p}><div style={{width: "76%"}}>{items.map((it, i) => { const on = frame > i * 16; return <div key={i} style={{display: "flex", gap: 24, alignItems: "center", fontSize: 56, fontWeight: 800, marginBottom: 34, opacity: on ? 1 : 0.15, transform: `translateX(${on ? 0 : 40}px)`}}><span style={{width: 64, height: 64, borderRadius: 16, background: on ? theme.teal : "#CBD5E1", color: theme.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44}}>✓</span>{it}</div>; })}</div></Stage>;
};

export const MapPinDrop: React.FC<ShotProps> = (p) => {
  const s = usePop(10);
  return <Stage {...p}><div style={{fontSize: 200, color: p.accent ?? theme.accent, transform: `translateY(${(1 - s) * -220}px)`, opacity: s}}>▼</div><div style={{fontSize: 64, fontWeight: 900, textAlign: "center"}}>{p.title ?? "Right here"}</div>{p.subtitle ? <div style={{fontSize: 38, marginTop: 12}}>{p.subtitle}</div> : null}</Stage>;
};

export const TimelineScrub: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  const items = p.items ?? ["Month 1", "Month 6", "Month 12"];
  const pos = interpolate(frame, [0, 60], [4, 92], {extrapolateRight: "clamp"});
  return <Stage {...p}>{p.title ? <div style={{fontSize: 60, fontWeight: 900, marginBottom: 60, textAlign: "center"}}>{p.title}</div> : null}<div style={{width: "84%", height: 16, background: "#CBD5E1", borderRadius: 8, position: "relative"}}><div style={{position: "absolute", left: 0, width: `${pos}%`, height: 16, background: p.accent ?? theme.accent, borderRadius: 8}} /><div style={{position: "absolute", left: `${pos}%`, top: -26, width: 68, height: 68, marginLeft: -34, borderRadius: "50%", background: theme.ink}} /></div><div style={{display: "flex", justifyContent: "space-between", width: "84%", marginTop: 34, fontSize: 36, fontWeight: 700}}>{items.map((it, i) => <span key={i}>{it}</span>)}</div></Stage>;
};

export const QuoteCard: React.FC<ShotProps> = (p) => {
  const s = usePop();
  return <Stage {...p}><div style={{fontSize: 120, color: p.accent ?? theme.highlight, lineHeight: 0.6}}>“</div><div style={{fontSize: 68, fontWeight: 800, textAlign: "center", maxWidth: "82%", lineHeight: 1.2, opacity: s}}>{p.title ?? "The best sentence, pulled out."}</div>{p.subtitle ? <div style={{fontSize: 36, marginTop: 30, fontWeight: 700}}>{p.subtitle}</div> : null}</Stage>;
};

export const PriceTag: React.FC<ShotProps> = (p) => {
  const s = usePop(14);
  return <Stage {...p}>{p.subtitle ? <div style={{fontSize: 56, color: "#64748B", textDecoration: "line-through"}}>{p.subtitle}</div> : null}<div style={{background: theme.highlight, color: theme.ink, fontSize: 130, fontWeight: 900, padding: "30px 70px", borderRadius: 28, transform: `rotate(-3deg) scale(${0.7 + 0.3 * s})`, opacity: s}}>{p.title ?? "$49"}</div></Stage>;
};

export const WaveformBars: React.FC<ShotProps> = (p) => {
  const frame = useCurrentFrame();
  return <Stage {...p}><div style={{display: "flex", gap: 10, alignItems: "center", height: 320}}>{Array.from({length: 36}).map((_, i) => { const h = 40 + Math.abs(Math.sin(frame / 6 + i * 0.7)) * 240; return <div key={i} style={{width: 22, height: h, borderRadius: 11, background: p.accent ?? theme.blue}} />; })}</div>{p.title ? <div style={{fontSize: 44, fontWeight: 800, marginTop: 36}}>{p.title}</div> : null}</Stage>;
};

export const PanelGrid: React.FC<ShotProps> = (p) => {
  const items = p.items ?? ["Setup", "Escalate", "Punchline"];
  const colors = [theme.blue, theme.teal, theme.accent];
  return <Stage {...p}><div style={{display: "flex", gap: 24, width: "92%"}}>{items.map((it, i) => <Panel key={i} label={it} delay={i * 9} color={colors[i % colors.length]} big={i === items.length - 1} />)}</div></Stage>;
};
const Panel: React.FC<{label: string; delay: number; color: string; big: boolean}> = ({label, delay, color, big}) => {
  const s = usePop(delay);
  return <div style={{flex: big ? 1.35 : 1, height: 620, background: color, color: theme.white, borderRadius: 24, border: `6px solid ${theme.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, fontWeight: 900, padding: 24, textAlign: "center", transform: `translateY(${(1 - s) * 120}px)`, opacity: s}}>{label}</div>;
};

export const EndCard: React.FC<ShotProps> = (p) => {
  const s = usePop();
  return <Stage {...p}><div style={{fontSize: 84, fontWeight: 900, textAlign: "center", maxWidth: "84%", lineHeight: 1.12, opacity: s}}>{p.title ?? "Send this to a friend"}</div>{p.subtitle ? <div style={{fontSize: 40, marginTop: 28, background: p.accent ?? theme.accent, color: theme.white, padding: "18px 44px", borderRadius: 999, fontWeight: 800, opacity: s}}>{p.subtitle}</div> : null}</Stage>;
};
