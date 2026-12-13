import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';

function KnownIssue({ title, status, children }: { title: string; status: string; children: ReactNode }) {
  return (
    <aside className="known-issue" aria-label={title}>
      <strong>{title}</strong>
      <div>{children}</div>
      <p className="known-issue-status">{status}</p>
    </aside>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    KnownIssue,
    // Screenshots open full size on click.
    img: (props) => <ImageZoom {...(props as React.ComponentProps<typeof ImageZoom>)} />,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
