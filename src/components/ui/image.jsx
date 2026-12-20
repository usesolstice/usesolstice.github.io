import * as React from "react";
import { cn } from "@/lib/utils";

const BASE = (import.meta.env.BASE_URL || "/").replace(/\/?$/, "/");

function resolveAssetUrl(src) {
  if (!src) return "";
  if (/^(https?:|data:|blob:|\/\/)/i.test(src)) return src;
  return `${BASE}${String(src).replace(/^\/+/, "")}`;
}

const Image = React.forwardRef(
  (
    {
      src,
      fittingType = "fill",
      className,
      alt = "",
      // Ignore legacy responsive-image props so they don't leak onto DOM
      originWidth: _ow,
      originHeight: _oh,
      focalPointX: _fx,
      focalPointY: _fy,
      quality: _q,
      ...props
    },
    ref,
  ) => {
    const resolvedSrc = resolveAssetUrl(src);
    const hasObjectFit = /\bobject-(contain|cover|fill|none|scale-down)\b/.test(className || "");
    const fitClass = hasObjectFit ? "" : fittingType === "fit" ? "object-contain" : "object-cover";

    if (!resolvedSrc) return null;

    return <img ref={ref} src={resolvedSrc} alt={alt} className={cn(fitClass, className)} {...props} />;
  },
);

Image.displayName = "Image";

export { Image };
