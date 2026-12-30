export const BLOG_THEME_KEY = "wei4r-blog-theme";

export type BlogTheme = "light" | "dark";

export const blogThemeBootScript = `(function(){try{var t=localStorage.getItem("${BLOG_THEME_KEY}");document.documentElement.setAttribute("data-blog-theme",t==="dark"?"dark":"light");}catch(e){document.documentElement.setAttribute("data-blog-theme","light");}})();`;

export function readBlogTheme(): BlogTheme {
  try {
    return localStorage.getItem(BLOG_THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyBlogTheme(theme: BlogTheme) {
  document.documentElement.setAttribute("data-blog-theme", theme);
  try {
    localStorage.setItem(BLOG_THEME_KEY, theme);
  } catch {
    // Private mode can block storage; the page theme still updates.
  }
}
