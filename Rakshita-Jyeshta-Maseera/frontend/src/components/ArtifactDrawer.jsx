import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Code2, Copy, Download, Eye, X } from 'lucide-react';

export default function ArtifactDrawer({ artifact, onClose }) {
  const [tab, setTab] = useState(artifact?.lang === 'html' ? 'preview' : 'code');
  const [copied, setCopied] = useState(false);

  if (!artifact) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(artifact.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const ext = artifact.lang || 'txt';
    const blob = new Blob([artifact.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studybuddy_artifact.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.aside
      initial={{ x: 40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 40, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      className="w-full lg:w-[45%] h-[50vh] lg:h-full border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col shrink-0 z-20"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate">{artifact.title}</div>
          <div className="text-[11px] text-[var(--text-secondary)] font-mono-code">{artifact.lang}</div>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex bg-[var(--bg-surface)] p-0.5 rounded-lg border border-[var(--border-subtle)] mr-1">
            <button
              onClick={() => setTab('preview')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors ${
                tab === 'preview' ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              <Eye size={12} /> Preview
            </button>
            <button
              onClick={() => setTab('code')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors ${
                tab === 'code' ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              <Code2 size={12} /> Code
            </button>
          </div>
          <button
            onClick={handleCopy}
            title="Copy"
            className="p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer"
          >
            {copied ? <Check size={15} className="text-[var(--accent)]" /> : <Copy size={15} />}
          </button>
          <button
            onClick={handleDownload}
            title="Download"
            className="p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer"
          >
            <Download size={15} />
          </button>
          <button
            onClick={onClose}
            title="Close Artifact"
            className="p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {tab === 'preview' && artifact.lang === 'html' ? (
          <iframe
            title="Artifact Preview"
            srcDoc={artifact.code}
            sandbox="allow-scripts"
            className="w-full h-full rounded-xl border border-[var(--border-subtle)] bg-white"
          />
        ) : tab === 'preview' ? (
          <div className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-editorial text-sm leading-relaxed whitespace-pre-wrap">
            {artifact.code}
          </div>
        ) : (
          <pre className="p-4 rounded-xl bg-[#1C1B1A] text-[#F4F1EA] font-mono-code text-[13px] leading-relaxed overflow-auto h-full">
            <code>{artifact.code}</code>
          </pre>
        )}
      </div>
    </motion.aside>
  );
}
