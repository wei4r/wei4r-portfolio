import * as runtime from "react/jsx-runtime";
import Link from "next/link";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";
import { Callout } from "./Callout";

const useMDXComponent = (code: string) => {
  const fn = new Function(code);
  return fn({ ...runtime }).default;
};

function MdxLink({
  href = "",
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isInternal = href.startsWith("/") && !href.startsWith("//");
  if (isInternal) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  const isExternal = href.startsWith("http://") || href.startsWith("https://");
  return (
    <a
      href={href}
      {...props}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function MdxImage({ alt = "", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    // Markdown images can be any public path or remote URL.
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} {...props} className="blog-inline-image" />
  );
}

const sharedComponents = {
  a: MdxLink,
  img: MdxImage,
  Callout,
};

export function MdxContent({ code }: { code: string }) {
  const Component = useMDXComponent(code);
  return <Component components={sharedComponents} />;
}
