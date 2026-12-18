import { TRLComposition } from "./TRLAssessment";
import { JobsComposition } from "./OpportuNet";
import { BookComposition } from "./BooKeeper";
import { BlueComposition } from "./BluCarb";
import { BuoyComposition } from "./Sediment";
import { SagipComposition } from "./SagipAni";
import { ZeroContinentComposition } from "./ZeroContinent";
import { ZeroDesktopComposition } from "./ZeroDesktop";
import { MyComposition } from "./Composition";
import { PondWiseComposition } from "./PondWise";
import { FieldFixComposition } from "./FieldFix";
import { TechBazaarComposition } from "./TechBazaar";
import { PortfolioComposition } from "./Portfolio";
import { ElpmsComposition } from "./Elpms";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <PondWiseComposition />
      <FieldFixComposition />
      <TechBazaarComposition />
      <PortfolioComposition />
      <ElpmsComposition />
      <ZeroDesktopComposition />
      <TRLComposition />
      <ZeroContinentComposition />
      <SagipComposition />
      <BuoyComposition />
      <BlueComposition />
      <BookComposition />
      <JobsComposition />
    </>
  );
};
