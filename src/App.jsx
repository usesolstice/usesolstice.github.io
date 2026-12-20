import { useState } from "react";
import AmbientBackdrop from "@/components/solstice/AmbientBackdrop";
import CheckoutModal from "@/components/solstice/CheckoutModal";
import Footer from "@/components/solstice/Footer";
import IntroPreloader from "@/components/solstice/IntroPreloader";
import NextTabPill from "@/components/solstice/NextTabPill";
import TabNav from "@/components/solstice/TabNav";
import FeaturesTab from "@/components/solstice/tabs/FeaturesTab";
import LiveAppTab from "@/components/solstice/tabs/LiveAppTab";
import OverviewTab from "@/components/solstice/tabs/OverviewTab";
import PricingTab from "@/components/solstice/tabs/PricingTab";
import RouteEngineTab from "@/components/solstice/tabs/RouteEngineTab";
import { useTabs } from "@/lib/useTabs";
import { LanguageProvider } from "@/lib/i18n";

const TAB_VIEWS = {
  overview: OverviewTab,
  "live-app": LiveAppTab,
  "route-engine": RouteEngineTab,
  features: FeaturesTab,
  pricing: PricingTab,
};

export default function App() {
  const { tab, setTab } = useTabs();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const openCheckout = () => setCheckoutOpen(true);
  const TabView = TAB_VIEWS[tab] || OverviewTab;

  return (
    <LanguageProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-sol-void text-sol-ink">
        <IntroPreloader />
        <AmbientBackdrop />
        <TabNav tab={tab} onSelect={setTab} onOpenCheckout={openCheckout} />

        <main className="relative z-10 pt-[7.1rem] sm:pt-[7.4rem]">
          <div key={tab} className="tab-enter">
            <TabView onSelect={setTab} onOpenCheckout={openCheckout} />
            <NextTabPill tab={tab} onSelect={setTab} />
          </div>
        </main>

        <Footer onSelect={setTab} />
        <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
