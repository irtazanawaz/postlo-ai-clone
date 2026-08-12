import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import type { BlockContent } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";
import { slugify } from "@/lib/toc";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="text-base leading-8 mb-5" style={{ color: "var(--color-muted2)" }}>
        {children}
      </p>
    ),
    h2: ({ children, value }) => {
      const text = (value.children as Array<{ text?: string }> | undefined)
        ?.map((c) => c.text ?? "").join("") ?? "";
      return (
        <h2
          id={slugify(text)}
          className="scroll-mt-28 text-2xl font-semibold mt-10 mb-4"
          style={{ color: "var(--color-off-white)" }}
        >
          {children}
        </h2>
      );
    },
    h3: ({ children, value }) => {
      const text = (value.children as Array<{ text?: string }> | undefined)
        ?.map((c) => c.text ?? "").join("") ?? "";
      return (
        <h3
          id={slugify(text)}
          className="scroll-mt-28 text-xl font-semibold mt-8 mb-3"
          style={{ color: "var(--color-off-white)" }}
        >
          {children}
        </h3>
      );
    },
    h4: ({ children }) => (
      <h4
        className="text-lg font-semibold mt-6 mb-2"
        style={{ color: "var(--color-off-white)" }}
      >
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote
        className="pl-5 my-6 text-base italic leading-8"
        style={{
          borderLeft: "3px solid var(--color-primary)",
          color: "var(--color-muted2)",
        }}
      >
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside mb-5 space-y-1.5" style={{ color: "var(--color-muted2)" }}>
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside mb-5 space-y-1.5" style={{ color: "var(--color-muted2)" }}>
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="text-base leading-7">{children}</li>,
    number: ({ children }) => <li className="text-base leading-7">{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold" style={{ color: "var(--color-off-white)" }}>
        {children}
      </strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code
        className="text-sm px-1.5 py-0.5 rounded font-mono"
        style={{ background: "var(--color-dark4)", color: "var(--color-primary-soft)" }}
      >
        {children}
      </code>
    ),
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
        className="underline underline-offset-2 transition-colors hover:opacity-80"
        style={{ color: "var(--color-primary-soft)" }}
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const src = urlFor(value).width(800).format("webp").quality(80).url();
      return (
        <figure className="my-8">
          <div className="relative w-full rounded-xl overflow-hidden aspect-[16/9]">
            <Image
              src={src}
              alt={value.alt ?? ""}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
          {value.caption && (
            <figcaption
              className="text-center text-sm mt-2"
              style={{ color: "var(--color-muted)" }}
            >
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    codeBlock: ({ value }) => (
      <pre
        className="my-6 p-5 rounded-xl overflow-x-auto text-sm leading-7 font-mono"
        style={{ background: "var(--color-dark4)", color: "var(--color-muted2)" }}
      >
        {value.filename && (
          <div
            className="text-[11px] mb-3 pb-2 font-sans"
            style={{ color: "var(--color-muted)", borderBottom: "1px solid var(--color-border)" }}
          >
            {value.filename}
          </div>
        )}
        <code>{value.code}</code>
      </pre>
    ),
  },
};

export default function PortableTextRenderer({ content }: { content: BlockContent }) {
  return <PortableText value={content} components={components} />;
}
