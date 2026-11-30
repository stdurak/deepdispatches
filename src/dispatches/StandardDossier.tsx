
import type { ReactNode } from 'react';

interface RichTextNode {
  text?: string;
  children?: RichTextNode[];
}

function renderBodyContent(body: unknown): ReactNode {
  if (!body) {
    return null;
  }

  if (typeof body === 'string') {
    const paragraphs = body.split(/\n{2,}/);
    return paragraphs
      .map((para) => para.trim())
      .filter(Boolean)
      .map((para, idx) => <p key={`para-${idx}`}>{para}</p>);
  }

  if (Array.isArray(body)) {
    return body.map((item, idx) => {
      if (typeof item === 'string') {
        const trimmed = item.trim();
        return trimmed ? <p key={`arr-str-${idx}`}>{trimmed}</p> : null;
      }

      if (item && typeof item === 'object') {
        const node = item as RichTextNode;
        if (typeof node.text === 'string' && node.text.trim()) {
          return <p key={`arr-obj-${idx}`}>{node.text.trim()}</p>;
        }
        if (Array.isArray(node.children)) {
          const combined = node.children
            .map((child) => (typeof child?.text === 'string' ? child.text : ''))
            .join('')
            .trim();
          return combined ? <p key={`arr-child-${idx}`}>{combined}</p> : null;
        }
      }

      return null;
    });
  }

  if (typeof body === 'object') {
    const node = body as RichTextNode;
    if (typeof node.text === 'string' && node.text.trim()) {
      return <p>{node.text.trim()}</p>;
    }
    if (Array.isArray(node.children)) {
      return renderBodyContent(node.children);
    }
  }

  return null;
}

export default function StandardDossier({ article }: { article: any }) {
  const bodyContent = renderBodyContent(article?.body);

  return (
    <>
      <div className="max-w-3xl mx-auto px-6 space-y-4">
        <div className="flex items-center gap-3 text-xs font-mono text-[#CCFF00]">
          <span>{article?.number}</span>
          {article?.category && (
            <>
              <span>·</span>
              <span>{article.category}</span>
            </>
          )}
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
          {article?.title}
        </h1>
        {article?.subtitle && (
          <p className="text-lg text-[#CCFF00]/90 font-light italic">
            {article.subtitle}
          </p>
        )}
        <div className="text-xs text-slate-500 font-mono pt-2 border-b border-slate-800/80 pb-6 flex items-center gap-4">
          {article?.readTime && <span>Reading Time: {article.readTime}</span>}
          {article?.status && (
            <>
              <span>·</span>
              <span>Status: {article.status}</span>
            </>
          )}
        </div>
      </div>

      {article?.image && (
        <div className="max-w-5xl mx-auto px-4 md:px-6 mt-12">
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-[#081630] min-h-[350px] md:min-h-[550px] flex items-center justify-center">
            <img
              src={article.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-30 scale-110 pointer-events-none"
            />
            <img
              src={article.image}
              alt={article.title || ''}
              className="relative z-10 max-h-[600px] w-auto max-w-full object-contain mx-auto my-auto shadow-2xl py-4"
            />
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-6 prose prose-invert prose-lg text-slate-300 font-light leading-relaxed space-y-6 mt-12 pb-20 prose-headings:text-white prose-headings:font-bold prose-a:text-[#CCFF00] prose-strong:text-white prose-blockquote:border-l-[#CCFF00] prose-blockquote:text-slate-200">
        {bodyContent || <p>{article?.summary}</p>}
      </div>
    </>
  );
}