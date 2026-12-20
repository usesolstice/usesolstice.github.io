import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ, LINKS } from "@/lib/solstice-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="FAQ"
          title="The questions before the €1."
          description="Straight answers, no sales script. If something is still unclear, the Discord is open."
        />

        <Reveal delay={100} className="mt-10">
          <Accordion type="single" collapsible className="space-y-2.5">
            {FAQ.map((item, index) => (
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
          Something else?{" "}
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noreferrer"
            className="text-sol-gold/90 underline decoration-sol-gold/30 underline-offset-4 transition-colors hover:text-sol-gold"
          >
            Ask in the Discord
          </a>{" "}
          — build notes and support are public.
        </p>
      </div>
    </section>
  );
}