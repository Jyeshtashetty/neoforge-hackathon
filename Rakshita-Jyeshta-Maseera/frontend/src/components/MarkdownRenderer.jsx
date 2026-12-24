import React, { useState } from 'react';
import { Check, Copy, FileCode2, Sparkles } from 'lucide-react';

function CodeBlock({ lang, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-[#2D2B28] bg-[#1C1B1A] text-[#F4F1EA] shadow-sm">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#242321] border-b border-[#2D2B28] text-xs text-[#A39E93]">
        <span className="font-mono-code uppercase tracking-wider text-[11px]">{lang || 'text'}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 hover:text-[#FAF9F5] transition-colors cursor-pointer"
        >
          {copied ? <Check size={13} className="text-[#D97757]" /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed font-mono-code">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function extractArtifacts(text) {
  const artifacts = [];
  const regex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let match;
  let idx = 1;
  while ((match = regex.exec(text)) !== null) {
    const lang = match[1] || 'text';
    const code = match[2].trim();
    if (code.split('\n').length >= 4 || code.length >= 140) {
      artifacts.push({
        id: `art_${idx}`,
        title: lang === 'html' ? `Interactive Preview #${idx}` : `Code Snippet (${lang.toUpperCase()}) #${idx}`,
        lang,
        code,
      });
      idx += 1;
    }
  }
  return artifacts;
}

function renderInline(line) {
  const parts = line.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono-code text-[0.86em] px-1.5 py-0.5 rounded bg-[var(--bg-user)] border border-[var(--border-subtle)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-[var(--text-primary)]">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function MarkdownRenderer({ content, onOpenArtifact, isStreaming = false }) {
  const blocks = [];
  const regex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      blocks.push({ type: 'text', value: content.slice(lastIndex, match.index) });
    }
    blocks.push({ type: 'code', lang: match[1] || 'text', value: match[2].trim() });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < content.length) {
    blocks.push({ type: 'text', value: content.slice(lastIndex) });
  }

  const artifacts = extractArtifacts(content);

  return (
    <div className="font-editorial text-[16.5px] text-[var(--text-primary)] max-w-[68ch] space-y-3">
      {blocks.map((blk, i) => {
        if (blk.type === 'code') {
          return <CodeBlock key={i} lang={blk.lang} code={blk.value} />;
        }
        const lines = blk.value.split('\n');
        return (
          <div key={i} className="space-y-2.5">
            {lines.map((line, li) => {
              const trimmed = line.trim();
              if (!trimmed) return null;
              if (trimmed.startsWith('### ')) {
                return <h3 key={li} className="text-lg font-semibold mt-4 mb-1">{renderInline(trimmed.slice(4))}</h3>;
              }
              if (trimmed.startsWith('## ')) {
                return <h2 key={li} className="text-xl font-semibold mt-4 mb-1">{renderInline(trimmed.slice(3))}</h2>;
              }
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                return (
                  <div key={li} className="flex gap-2.5 pl-1">
                    <span className="text-[var(--accent)] mt-1">•</span>
                    <span>{renderInline(trimmed.slice(2))}</span>
                  </div>
                );
              }
              return <p key={li}>{renderInline(line)}</p>;
            })}
          </div>
        );
      })}

      {isStreaming && (
        <span className="inline-block w-2 h-4 ml-1 align-middle bg-[var(--accent)] animate-pulse rounded-xs" />
      )}

      {artifacts.length > 0 && (
        <div className="pt-2 flex flex-wrap gap-2.5 font-sans">
          {artifacts.map((art) => (
            <button
              key={art.id}
              onClick={() => onOpenArtifact?.(art)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-user)] border border-[var(--border-subtle)] transition-all text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <FileCode2 size={16} />
              </div>
              <div>
                <div className="text-[13px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {art.title}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] flex items-center gap-1">
                  <Sparkles size={11} /> Click to open side preview
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
