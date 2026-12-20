import { useEffect } from "react";
import { ArrowUpRight, CreditCard, ShieldCheck, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { BRAND } from "@/lib/solstice-assets";
import { LINKS } from "@/lib/solstice-data";

export default function CheckoutModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity"
      />

      <div
        className="checkout-modal-enter relative max-h-[92vh] w-full max-w-[540px] overflow-y-auto rounded-3xl p-px shadow-[0_36px_100px_-20px_rgba(0,0,0,0.96),0_0_80px_-24px_rgba(239,68,84,0.45)]"
        style={{
          backgroundImage:
            "linear-gradient(140deg, rgba(239,68,84,0.85), rgba(228,190,120,0.5) 48%, rgba(245,158,11,0.38) 80%, rgba(255,255,255,0.14))",
        }}
      >
        <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#100c18]/96 p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-65 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(239,68,84,0.34), transparent 70%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full opacity-45 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(245,158,11,0.22), transparent 70%)" }}
          />

          {/* Header */}
          <div className="relative flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Image src={BRAND.logo} alt="Solstice" className="h-5 w-[86px] shrink-0" fittingType="fit" />
                <span className="rounded-full border border-sol-gold/35 bg-sol-gold/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] tabular-nums text-sol-gold">
                  €1 Lifetime
                </span>
              </div>
              <h3
                id="checkout-modal-title"
                className="mt-3 font-display text-[22px] font-bold leading-tight tracking-[-0.03em] tabular-nums text-sol-ink sm:text-[24px]"
              >
                Get Solstice — €1 Lifetime
              </h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-sol-mist">
                One-time payment · Instant lifetime access &amp; every future update included
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout modal"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.12] bg-white/[0.04] text-sol-mist transition-colors hover:border-sol-crimson/65 hover:text-sol-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* 2 Payment Option Cards */}
          <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Option 1: Stripe (Recommended / Instant) */}
            <a
              href={LINKS.stripe}
              target="_blank"
              rel="noopener noreferrer"
              className="sheen group flex flex-col rounded-2xl border border-white/20 p-4 text-left text-white shadow-[0_18px_42px_-16px_rgba(239,68,84,0.8)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              style={{
                backgroundImage: "linear-gradient(135deg, #ef4454 0%, #f59e0b 100%)",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.1em] text-white">
                  Recommended · Instant
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-white/90 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>

              <div className="mt-3.5 flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-black/20 text-white">
                  <CreditCard className="h-4 w-4" />
                </span>
                <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-white">
                  Pay with Stripe
                </span>
              </div>

              <p className="mt-2.5 text-[12px] leading-snug text-white/90">
                Card, Apple Pay, Google Pay &amp; global checkout
              </p>
            </a>

            {/* Option 2: FunPay (Marketplace / Buyer Protected) */}
            <a
              href={LINKS.funpay}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-white/[0.12] bg-white/[0.04] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#e4be78]/65 hover:bg-[#e4be78]/[0.06] hover:shadow-[0_14px_34px_-16px_rgba(228,190,120,0.45)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-sol-gold/30 bg-sol-gold/10 px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.1em] text-sol-gold">
                  Buyer Protected
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-sol-mist transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sol-gold" />
              </div>

              <div className="mt-3.5 flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-sol-gold/30 bg-sol-gold/10 text-sol-gold">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-sol-ink">
                  Pay with FunPay
                </span>
              </div>

              <p className="mt-2.5 text-[12px] leading-snug text-sol-mist">
                Escrow-protected checkout · Great for CIS / RU &amp; regional cards
              </p>
            </a>
          </div>

          {/* Compact Thai Buyer Strip */}
          <div className="relative mt-4 flex flex-col gap-2.5 rounded-2xl border border-sol-gold/20 bg-[linear-gradient(120deg,rgba(228,190,120,0.08),rgba(239,68,84,0.06))] px-3.5 py-3 sm:flex-row sm:items-center">
            <p lang="th" className="flex-1 text-pretty text-[12px] leading-relaxed text-sol-ink/90">
              🇹🇭 คนไทยที่อยากซื้อ Solstice ทัก DM มาได้เลยครับ! รองรับการโอนผ่านบัญชีไทย / TrueMoney Wallet
            </p>
            <a
              href={LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-sol-gold/40 bg-sol-gold/15 px-3 py-1.5 text-[11.5px] font-semibold text-sol-gold transition-colors hover:border-sol-gold/75 hover:bg-sol-gold/25 hover:text-sol-ink"
            >
              Join Discord
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
