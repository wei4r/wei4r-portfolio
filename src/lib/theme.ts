export const THEME_KEY = "wei4r-theme";
export const LEGACY_BLOG_THEME_KEY = "wei4r-blog-theme";

export type SiteTheme = "light" | "dark";

export const themeBootScript = `(function(){try{var stored=localStorage.getItem("${THEME_KEY}")||localStorage.getItem("${LEGACY_BLOG_THEME_KEY}");var theme=stored==="light"||stored==="dark"?stored:(location.pathname==="/blog"||location.pathname.indexOf("/blog/")===0?"light":"dark");document.documentElement.setAttribute("data-theme",theme);}catch(e){var fallback=location.pathname==="/blog"||location.pathname.indexOf("/blog/")===0?"light":"dark";document.documentElement.setAttribute("data-theme",fallback);}try{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;requestAnimationFrame(function(){requestAnimationFrame(function(){document.documentElement.classList.add("theme-animate");});});}catch(e){}})();`;

export function defaultThemeForPath(pathname: string): SiteTheme {
  return pathname === "/blog" || pathname.startsWith("/blog/") ? "light" : "dark";
}

export function readStoredTheme(): SiteTheme | null {
  try {
    const stored =
      localStorage.getItem(THEME_KEY) ?? localStorage.getItem(LEGACY_BLOG_THEME_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

export function resolveTheme(pathname: string): SiteTheme {
  return readStoredTheme() ?? defaultThemeForPath(pathname);
}

export function applyTheme(theme: SiteTheme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export function saveTheme(theme: SiteTheme) {
  applyTheme(theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Private mode can block storage; the page theme still updates.
  }
  window.dispatchEvent(new Event("wei4r-theme"));
}
