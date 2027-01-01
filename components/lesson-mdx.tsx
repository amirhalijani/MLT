import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { slugify } from "@/lib/content";

function Block({ title, children, kind = "definition" }: { title?: string; children: ReactNode; kind?: string }) {
  return <section className={`math-block math-${kind}`}>
    {title && <div className="math-block-title">{title}</div>}
    <div>{children}</div>
  </section>;
}
export const lessonComponents: MDXComponents = {
  Definition: ({ title, children }: any) => <Block title={title || "تعریف"} kind="definition">{children}</Block>,
  Theorem: ({ title, children }: any) => <Block title={title || "قضیه"} kind="theorem">{children}</Block>,
  Lemma: ({ title, children }: any) => <Block title={title || "لم"} kind="lemma">{children}</Block>,
  Proposition: ({ title, children }: any) => <Block title={title || "گزاره"} kind="proposition">{children}</Block>,
  Corollary: ({ title, children }: any) => <Block title={title || "نتیجه"} kind="corollary">{children}</Block>,
  Proof: ({ children }: any) => <details className="proof-block" open><summary>اثبات</summary><div>{children}</div></details>,
  Note: ({ title, children }: any) => <aside className="lesson-note"><strong>{title || "یادداشت"}</strong><div>{children}</div></aside>,
  h2: ({ children, ...props }: any) => <h2 id={slugify(String(children))} {...props}>{children}</h2>,
  h3: ({ children, ...props }: any) => <h3 id={slugify(String(children))} {...props}>{children}</h3>,
  a: ({ href, children, ...props }: any) => <a href={href} {...props}>{children}</a>,
};
