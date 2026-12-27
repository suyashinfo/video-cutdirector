import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {theme} from "./theme";
import {
  BarRace, CaptionBand, CardFan, CharacterPop, ChecklistBuild, CursorTap,
  EndCard, HeroTitle, KineticWords, LogoLockup, NumberCounter, PanelGrid,
  PhoneFrame, QuoteCard, ReceiptCard, SpeechBubble, SplitCompare, TimelineScrub,
} from "./shots";

// Promo36: 36s at 30fps = 1080 frames. Mirrors examples/product-promo-36s.json.
export const Promo36: React.FC = () => (
  <AbsoluteFill style={{background: theme.paper}}>
    <Sequence from={0} durationInFrames={90}><KineticWords title="Still doing this by hand?" /></Sequence>
    <Sequence from={90} durationInFrames={90}><SplitCompare items={["The old way", "The new way"]} /></Sequence>
    <Sequence from={180} durationInFrames={120}><HeroTitle title="Meet the product" subtitle="Built for the job you do daily" /></Sequence>
    <Sequence from={300} durationInFrames={120}><CardFan items={["Capture", "Process", "Deliver"]} /></Sequence>
    <Sequence from={420} durationInFrames={150}><PhoneFrame title="One flow" subtitle="Start to finish, no handoffs" /></Sequence>
    <Sequence from={570} durationInFrames={90}><CaptionBand title="Flip it on. Done." /></Sequence>
    <Sequence from={660} durationInFrames={120}><BarRace items={["Manual|40", "CutDirector|85"]} /></Sequence>
    <Sequence from={780} durationInFrames={120}><QuoteCard title="It gave our team Fridays back." subtitle="A real customer, named with permission" /></Sequence>
    <Sequence from={900} durationInFrames={90}><CursorTap title="Try it free" /></Sequence>
    <Sequence from={990} durationInFrames={90}><LogoLockup title="Video CutDirector" subtitle="Brief to QC, directed" /></Sequence>
  </AbsoluteFill>
);

// FinanceShort60: 60s at 30fps = 1800 frames, 1080x1920. Key content stays in
// the central 60% height band via component padding. Mirrors
// examples/finance-short-60s.json.
export const FinanceShort60: React.FC = () => (
  <AbsoluteFill style={{background: theme.paper}}>
    <Sequence from={0} durationInFrames={120}><NumberCounter subtitle="One number" value={1240} prefix="$" title="every single year" /></Sequence>
    <Sequence from={120} durationInFrames={120}><CharacterPop title="Wait, what?" /></Sequence>
    <Sequence from={240} durationInFrames={180}><SpeechBubble title="It is only a small fee." subtitle="Is it, though?" /></Sequence>
    <Sequence from={420} durationInFrames={240}><ReceiptCard items={["Fee|$18", "Interest|$64", "Late charge|$25", "Total|$107"]} /></Sequence>
    <Sequence from={660} durationInFrames={180}><NumberCounter subtitle="What it really costs" value={1284} prefix="$" title="per year, verified" /></Sequence>
    <Sequence from={840} durationInFrames={180}><BarRace items={["Option A|85", "Option B|35"]} /></Sequence>
    <Sequence from={1020} durationInFrames={180}><TimelineScrub title="Waiting costs more" items={["Month 1", "Month 6", "Month 12"]} /></Sequence>
    <Sequence from={1200} durationInFrames={180}><ChecklistBuild items={["List every fee", "Pay the costly one first", "Automate the minimum"]} /></Sequence>
    <Sequence from={1380} durationInFrames={180}><PanelGrid items={["Small fee", "Every month", "Big total"]} /></Sequence>
    <Sequence from={1560} durationInFrames={120}><EndCard title="Send this to a friend" subtitle="Save it for payday" /></Sequence>
    <Sequence from={1680} durationInFrames={120}><NumberCounter subtitle="One number" value={1240} prefix="$" title="every single year" /></Sequence>
  </AbsoluteFill>
);

// ShotPreview: audition one primitive at a time in Remotion Studio.
export const ShotPreview: React.FC = () => (
  <AbsoluteFill style={{background: theme.paper}}>
    <KineticWords title="Preview any shot here" />
  </AbsoluteFill>
);
