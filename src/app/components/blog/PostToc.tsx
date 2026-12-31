"use client";

import { useEffect, useId, useState } from "react";
import type { TocItem } from "@/lib/posts";
import { space_mono } from "@/app/fonts";

const NAV_OFFSET = 96;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function headingId(url: string): string {
  return decodeURIComponent(url.replace(/^#/, ""));
}

export function PostToc({
  items,
  locale,
  variant,
}: {
  items: TocItem[];
  locale: "en" | "zh-TW";
  variant: "mobile" | "desktop";
}) {
  const label = locale === "zh-TW" ? "目錄" : "On this page";
  const mobileLabel = locale === "zh-TW" ? "目錄" : "Contents";
  const navId = useId();
  const [activeUrl, setActiveUrl] = useState(items[0]?.url ?? "");

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(headingId(item.url)))
      .filter((heading): heading is HTMLElement => heading !== null);

    if (headings.length === 0) {
      return;
    }

    const updateActive = () => {
      const marker = NAV_OFFSET + 12;
      let current = headings[0];
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= marker) {
          current = heading;
        } else {
          break;
        }
      }
      setActiveUrl(`#${current.id}`);
    };

    const observer = new IntersectionObserver(
      () => {
        updateActive();
      },
      {
        rootMargin: `-${NAV_OFFSET}px 0px -55% 0px`,
        threshold: [0, 1],
      }
    );

    for (const heading of headings) {
      observer.observe(heading);
    }
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActive);
    };
  }, [items]);

  const scrollToHeading = (url: string) => {
    const heading = document.getElementById(headingId(url));
    if (!heading) {
      return;
    }
    const top =
      heading.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({
      top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    history.replaceState(null, "", url);
    setActiveUrl(url);
  };

  const list = (
    <ol className="blog-toc-list">
      {items.map((item) => {
        const active = item.url === activeUrl;
        return (
          <li
            key={item.url}
            className={item.depth === 3 ? "blog-toc-sub" : undefined}
          >
            <a
              href={item.url}
              aria-current={active ? "location" : undefined}
              className={active ? "is-active" : undefined}
              onClick={(event) => {
                event.preventDefault();
                scrollToHeading(item.url);
              }}
            >
              {item.title}
            </a>
          </li>
        );
      })}
    </ol>
  );

  if (variant === "mobile") {
    return (
      <details className="blog-toc-mobile">
        <summary className={space_mono.className}>{mobileLabel}</summary>
        <nav aria-label={mobileLabel}>{list}</nav>
      </details>
    );
  }

  return (
    <aside className="blog-toc-desktop">
      <nav aria-labelledby={navId}>
        <p id={navId} className={`blog-toc-label ${space_mono.className}`}>
          {label}
        </p>
        {list}
      </nav>
    </aside>
  );
}
