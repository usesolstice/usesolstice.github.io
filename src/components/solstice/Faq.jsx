import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useI18n } from "@/lib/i18n";
import { LINKS } from "@/lib/solstice-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  const { t } = useI18n();
  return (
    <section id="faq" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow={t.faq.eyebrow}
          title={t.faq.title}
          description={t.faq.desc}
        />

        <Reveal delay={100} className="mt-10">
          <Accordion type="single" collapsible className="space-y-2.5">
            {t.faq.items.map((item, index) => (
              <AccordionItem
                key={item.q}
                value={`faq-${index}`}
                className="overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 transition-colors data-[state=open]:border-sol-gold/25"
              >
                <AccordionTrigger className="py-4 text-left text-[14px] font-medium leading-snug text-sol-ink hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 pr-4 text-[13.5px] leading-relaxed text-sol-mist">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <p className="mt-7 text-center text-[12.5px] text-sol-mist">
          {t.faq.moreStart}
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noreferrer"
            className="text-sol-gold/90 underline decoration-sol-gold/30 underline-offset-4 transition-colors hover:text-sol-gold"
          >
            {t.faq.moreLink}
          </a>
          {t.faq.moreEnd}
        </p>
      </div>
    </section>
  );
}
