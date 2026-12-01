import { Fragment, type ReactNode } from 'react';

/**
 * Renders content markup:
 *   **term**        → highlighted legal term
 *   [[TTK md. 124]] → article badge
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[\[(.+?)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1] !== undefined) {
      parts.push(
        <bdi key={i++} className="term">
          {m[1]}
        </bdi>,
      );
    } else if (m[2] !== undefined) {
      parts.push(
        <span key={i++} className="article-badge">
          {m[2]}
        </span>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <span className={className}>{parts}</span>;
}

/** Turkish text block (LTR) */
export function Tr({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div dir="ltr" lang="tr" className={`font-tr text-left ${className}`}>
      {children}
    </div>
  );
}

/** Inline Turkish span (isolated bidi) */
export function TrInline({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" lang="tr" className={`font-tr ${className}`}>
      {children}
    </bdi>
  );
}
