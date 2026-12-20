import SolsticeDesktop from "../app/SolsticeDesktop";

export default function LiveAppTab() {
  return (
    <section className="px-2.5 pb-2 pt-4 sm:px-6 sm:pt-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-1.5 px-1">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-sol-gold/85">
              Live app · v5.8.8
            </p>
            <h2 className="mt-1.5 text-[22px] font-bold leading-tight tracking-[-0.03em] text-sol-ink sm:text-[26px]">
              The whole window, clickable.
            </h2>
          </div>
          <p className="max-w-md text-[12px] leading-relaxed text-sol-mist">
            Queue a run, open the inspector, edit what you already own and switch the exporter — every
            control below behaves like the desktop build.
          </p>
        </div>

        <SolsticeDesktop />
      </div>
    </section>
  );
}