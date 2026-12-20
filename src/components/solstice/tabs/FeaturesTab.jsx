import BentoFeatures from "../BentoFeatures";
import LanguageShowcase from "../LanguageShowcase";
import RegionCoverage from "../RegionCoverage";
import RegionEmblems from "../RegionEmblems";

export default function FeaturesTab() {
  return (
    <>
      <BentoFeatures />
      <RegionEmblems />
      <RegionCoverage />
      <LanguageShowcase />
    </>
  );
}