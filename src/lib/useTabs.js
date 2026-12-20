import { useCallback, useEffect, useState } from "react";
import { TABS, resolveTabId } from "./solstice-tabs";

export function useTabs() {
  const [tab, setTabState] = useState(TABS[0].id);

  useEffect(() => {
    const sync = () => setTabState(resolveTabId(window.location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const setTab = useCallback((id) => {
    setTabState(id);
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return { tab, setTab };
}