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
    </>
  );
};
