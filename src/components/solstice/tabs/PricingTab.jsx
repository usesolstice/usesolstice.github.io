import Faq from "../Faq";
import Pricing from "../Pricing";

export default function PricingTab({ onOpenCheckout }) {
  return (
    <>
      <Pricing onOpenCheckout={onOpenCheckout} />
      <Faq />
    </>
  );
}