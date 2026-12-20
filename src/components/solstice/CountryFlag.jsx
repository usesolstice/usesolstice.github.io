import { cn } from "@/lib/utils";

const CODE_MAP = {
  en: "en",
  "zh-cn": "zh-CN",
  zh: "zh-CN",
  ja: "ja",
  jp: "ja",
  ru: "ru",
  id: "id",
  "pt-br": "pt-BR",
  pt: "pt-BR",
  es: "es",
  th: "th",
  vi: "vi",
  fil: "fil",
  ph: "fil",
  hi: "hi",
  in: "hi",
};

function renderFlagMarkup(key) {
  switch (key) {
    case "en":
      return (
        <>
          <rect width="18" height="12" fill="#b22234" />
          <path d="M0 1.85h18M0 4.62h18M0 7.38h18M0 10.15h18" stroke="#fff" strokeWidth="1.2" />
          <rect width="8.5" height="6.5" fill="#3c3b6e" />
          <circle cx="2" cy="1.8" r=".5" fill="#fff" />
          <circle cx="4.2" cy="1.8" r=".5" fill="#fff" />
          <circle cx="6.4" cy="1.8" r=".5" fill="#fff" />
          <circle cx="3.1" cy="3.3" r=".5" fill="#fff" />
          <circle cx="5.3" cy="3.3" r=".5" fill="#fff" />
          <circle cx="2" cy="4.8" r=".5" fill="#fff" />
          <circle cx="4.2" cy="4.8" r=".5" fill="#fff" />
          <circle cx="6.4" cy="4.8" r=".5" fill="#fff" />
        </>
      );
    case "zh-CN":
      return (
        <>
          <rect width="18" height="12" fill="#de2910" />
          <polygon points="3.6,1.8 4.2,3.6 2.7,2.5 4.5,2.5 3,3.6" fill="#ffde00" />
          <circle cx="6.2" cy="1.6" r=".45" fill="#ffde00" />
          <circle cx="7" cy="2.6" r=".45" fill="#ffde00" />
          <circle cx="7" cy="3.9" r=".45" fill="#ffde00" />
          <circle cx="6.1" cy="4.9" r=".45" fill="#ffde00" />
        </>
      );
    case "ja":
      return (
        <>
          <rect width="18" height="12" fill="#fff" />
          <circle cx="9" cy="6" r="3.4" fill="#bc002d" />
        </>
      );
    case "ru":
      return (
        <>
          <rect width="18" height="4" fill="#fff" />
          <rect y="4" width="18" height="4" fill="#0039a6" />
          <rect y="8" width="18" height="4" fill="#d52b1e" />
        </>
      );
    case "id":
      return (
        <>
          <rect width="18" height="6" fill="#ce1126" />
          <rect y="6" width="18" height="6" fill="#fff" />
        </>
      );
    case "pt-BR":
      return (
        <>
          <rect width="18" height="12" fill="#009c3b" />
          <polygon points="9,1.5 16.2,6 9,10.5 1.8,6" fill="#ffdf00" />
          <circle cx="9" cy="6" r="2.4" fill="#002776" />
        </>
      );
    case "es":
      return (
        <>
          <rect width="6" height="12" fill="#006847" />
          <rect x="6" width="6" height="12" fill="#fff" />
          <rect x="12" width="6" height="12" fill="#ce1126" />
          <circle cx="9" cy="6" r="1.3" fill="#8b5a2b" />
        </>
      );
    case "th":
      return (
        <>
          <rect width="18" height="12" fill="#a51931" />
          <rect y="2" width="18" height="8" fill="#f4f5f8" />
          <rect y="4" width="18" height="4" fill="#2d2a4a" />
        </>
      );
    case "vi":
      return (
        <>
          <rect width="18" height="12" fill="#da251d" />
          <polygon
            points="9,2.4 9.9,5 12.6,5 10.4,6.6 11.2,9.2 9,7.6 6.8,9.2 7.6,6.6 5.4,5 8.1,5"
            fill="#ff0"
          />
        </>
      );
    case "fil":
      return (
        <>
          <rect width="18" height="6" fill="#0038a8" />
          <rect y="6" width="18" height="6" fill="#ce1126" />
          <polygon points="0,0 7.8,6 0,12" fill="#fff" />
          <circle cx="2.7" cy="6" r="1.4" fill="#fcd116" />
        </>
      );
    case "hi":
      return (
        <>
          <rect width="18" height="4" fill="#ff9933" />
          <rect y="4" width="18" height="4" fill="#fff" />
          <rect y="8" width="18" height="4" fill="#138808" />
          <circle cx="9" cy="6" r="1.4" fill="none" stroke="#000080" strokeWidth=".7" />
        </>
      );
    default:
      return null;
  }
}

export default function CountryFlag({ code, className }) {
  const normalized = CODE_MAP[String(code || "").toLowerCase()];
  const artwork = renderFlagMarkup(normalized);
  if (!artwork) return null;

  return (
    <svg
      width={18}
      height={12}
      viewBox="0 0 18 12"
      aria-hidden="true"
      className={cn(
        "inline-block h-3 w-[18px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-white/20 shadow-[0_1px_2px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      {artwork}
    </svg>
  );
}
