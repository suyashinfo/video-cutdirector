import React from "react";
import {Composition, registerRoot} from "remotion";
import {FinanceShort60, Promo36, ShotPreview} from "./compositions";

const Root: React.FC = () => (
  <>
    <Composition id="Promo36" component={Promo36} durationInFrames={1080} fps={30} width={1920} height={1080} />
    <Composition id="FinanceShort60" component={FinanceShort60} durationInFrames={1800} fps={30} width={1080} height={1920} />
    <Composition id="ShotPreview" component={ShotPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
  </>
);

registerRoot(Root);
