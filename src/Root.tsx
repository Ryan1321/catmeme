import "./index.css";
import { Composition } from "remotion";
import { ChargerVsMom } from "./compositions/ChargerVsMom";
import { ChasingHomeShort } from "./compositions/ChasingHomeShort";
import { HernandoAndRhyzShort } from "./compositions/HernandoAndRhyzShort";
import { LoveLifeShort } from "./compositions/LoveLifeShort";
import { MiniMeShort } from "./compositions/MiniMeShort";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ChargerVsMom"
        component={ChargerVsMom}
        durationInFrames={510}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LoveLifeShort"
        component={LoveLifeShort}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="ChasingHomeShort"
        component={ChasingHomeShort}
        durationInFrames={840}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HernandoAndRhyzShort"
        component={HernandoAndRhyzShort}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MiniMeShort"
        component={MiniMeShort}
        durationInFrames={1095}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
