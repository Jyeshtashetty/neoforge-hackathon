import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  ArrowUp,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Database,
  Edit3,
  Menu,
  MessageSquare,
  Moon,
  Network,
  Paperclip,
  Plus,
  RotateCcw,
  Square,
  Sun,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  X,
} from 'lucide-react';
import ThreeOrb from './components/ThreeOrb';
import MarkdownRenderer from './components/MarkdownRenderer';
import ArtifactDrawer from './components/ArtifactDrawer';
import { BenchmarkPanel, MemoryInspectorPanel, TopicGraphPanel } from './components/StudyPanels';

const MODELS = [
  { id: 'structured', label: 'Structured Memory + Graph' },
  { id: 'full_history', label: 'Full-History Baseline' },
  { id: 'naive', label: 'Naive Vector' },
  { id: 'lyzr', label: 'Lyzr Agent Studio' },
];

const STARTER_PROMPTS = [
  'Am I still struggling with basic recursion?',
  'Recommend one 15-minute practice problem in Python with a 1-line hint.',
  'What score did I get on my Operating Systems midterm?',
  'Show me a clean Python template for Dijkstra with a min-heap.',
];

const INITIAL_THREADS = [
  {
    id: 't_new',
    title: 'New Study Session',
    group: 'Today',
    messages: [],
  },
  {
    id: 't_dp',
    title: 'Dynamic Programming Check-in',
    group: 'Yesterday',
    messages: [
      { id: 'm1', role: 'user', content: 'What is my current status with dynamic programming?' },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'You now understand **1D dynamic programming** (like Climbing Stairs and House Robber), while **2D DP** (Knapsack and Edit Distance) is still an active focus area.\n\nSince you prefer 15-minute Python drills with a 1-line hint first, want to try a starter 2D grid problem?',
        thoughtSeconds: '1.2',
        tokens: 742,
        context: ['[MASTERED | 1d_dp | session 22] Understands 1D DP now', '[STRUGGLE | 2d_dp | session 22] 2D DP still confuses me'],
      },
    ],
  },
  {
    id: 't_rec',
    title: 'Recursion & Linked Lists Review',
    group: 'Previous 7 Days',
    messages: [
      { id: 'm3', role: 'user', content: 'Am I still struggling with basic recursion?' },
      {
        id: 'm4',
        role: 'assistant',
        content:
          'No — you mastered basic recursion in Session 11 after solving Fibonacci, factorial, and tree depth on your own. Your earlier struggle was superseded, so we can focus on **Backtracking** or **2D DP** next.',
        thoughtSeconds: '0.9',
        tokens: 688,
        context: ['[MASTERED | recursion | session 11] Solved Fibonacci, factorial, and max tree depth'],
      },
    ],
  },
];

function ThoughtAccordion({ seconds, tokens, context }) {
  const [open, setOpen] = useState(false);
  if (!seconds && !context?.length) return null;

  return (
    <div className="mb-2.5">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
      >
        {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
        <span>
          Thought for {seconds || '1.0'}s{tokens ? ` · ${tokens} tokens` : ''}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] space-y-1">
              {context?.length ? (
                context.map((line, i) => (
                  <div key={i} className="font-mono-code text-[11px] leading-relaxed">
                    {line}
                  </div>
                ))
              ) : (
                <div>Retrieved active learner memories from Qdrant.</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeView, setActiveView] = useState('chat'); // chat | memories | graph | benchmark
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState('t_new');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  const [backend, setBackend] = useState('structured');
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeArtifact, setActiveArtifact] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [feedback, setFeedback] = useState({});

  const textareaRef = useRef(null);
  const scrollRef = useRef(null);
  const fileInputRef = useRef(null);
  const abortRef = useRef(null);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) || threads[0],
    [threads, activeThreadId]
  );

  const isEmptyChat = activeView === 'chat' && activeThread.messages.length === 0;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  // Keyboard shortcut Cmd/Ctrl + \
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === '\\') {
        e.preventDefault();
        setSidebarOpen((s) => !s);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Auto-resize textarea up to 6 lines
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 144) + 'px';
  }, [input]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeThread.messages.length, isGenerating]);

  const createNewChat = () => {
    const id = 't_' + Date.now();
    setThreads((prev) => [{ id, title: 'New Study Session', group: 'Today', messages: [] }, ...prev]);
    setActiveThreadId(id);
    setActiveView('chat');
    setActiveArtifact(null);
    setMobileMenuOpen(false);
  };

  const deleteThread = (id, e) => {
    e.stopPropagation();
    setThreads((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (next.length === 0) {
        const fresh = { id: 't_' + Date.now(), title: 'New Study Session', group: 'Today', messages: [] };
        setActiveThreadId(fresh.id);
        return [fresh];
      }
      if (id === activeThreadId) setActiveThreadId(next[0].id);
      return next;
    });
  };

  const startRename = (t, e) => {
    e.stopPropagation();
    setEditingId(t.id);
    setEditingTitle(t.title);
  };

  const commitRename = (id) => {
    if (editingTitle.trim()) {
      setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, title: editingTitle.trim() } : t)));
    }
    setEditingId(null);
  };

  const handleStop = () => {
    abortRef.current?.abort();
    setIsGenerating(false);
  };

  const sendMessage = async (overrideText) => {
    const text = (overrideText ?? input).trim();
    if (!text || isGenerating) return;

    const fullQuestion = attachment ? `${text}\n\n[Attached file: ${attachment.name}]\n\`\`\`\n${attachment.content.slice(0, 1500)}\n\`\`\`` : text;
    const userMsg = { id: 'u_' + Date.now(), role: 'user', content: text, attachment: attachment?.name };
    const assistantPlaceholderId = 'a_' + (Date.now() + 1);

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThreadId
          ? {
              ...t,
              title: t.messages.length === 0 ? text.slice(0, 34) + (text.length > 34 ? '…' : '') : t.title,
              messages: [...t.messages, userMsg, { id: assistantPlaceholderId, role: 'assistant', content: '', pending: true }],
            }
          : t
      )
    );

    if (!overrideText) setInput('');
    setAttachment(null);
    setIsGenerating(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ backend, question: fullQuestion }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Request failed');

      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThreadId
            ? {
                ...t,
                messages: t.messages.map((m) =>
                  m.id === assistantPlaceholderId
                    ? {
                        ...m,
                        content: data.answer,
                        thoughtSeconds: (data.latency_ms / 1000).toFixed(1),
                        tokens: data.total_tokens,
                        context: data.context,
                        pending: false,
                      }
                    : m
                ),
              }
            : t
        )
      );
    } catch (err) {
      const msgText = err.name === 'AbortError' ? '*Generation stopped.*' : `Error: ${err.message}`;
      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThreadId
            ? {
                ...t,
                messages: t.messages.map((m) =>
                  m.id === assistantPlaceholderId ? { ...m, content: msgText, pending: false } : m
                ),
              }
            : t
        )
      );
    } finally {
      setIsGenerating(false);
      abortRef.current = null;
    }
  };

  const handleRegenerate = (msgIndex) => {
    const prevUser = [...activeThread.messages].slice(0, msgIndex).reverse().find((m) => m.role === 'user');
    if (prevUser) sendMessage(prevUser.content);
  };

  const handleCopyMsg = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAttachment({ name: file.name, content: String(reader.result || '') });
    reader.readAsText(file);
    e.target.value = '';
  };

  const groupedThreads = useMemo(() => {
    const groups = { Today: [], Yesterday: [], 'Previous 7 Days': [] };
    threads.forEach((t) => {
      (groups[t.group] || groups.Today).push(t);
    });
    return groups;
  }, [threads]);

  const Composer = (
    <motion.div
      layoutId="composer-shell"
      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      className="w-full max-w-[740px] mx-auto"
    >
      <div className="rounded-[22px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-[0_6px_28px_rgba(31,30,29,0.06)] focus-within:border-[var(--border-strong)] transition-colors px-4 pt-3 pb-2.5">
        {attachment && (
          <div className="mb-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs">
              <Paperclip size={12} className="text-[var(--accent)]" />
              {attachment.name}
              <button onClick={() => setAttachment(null)} className="hover:text-red-500 cursor-pointer">
                <X size={12} />
              </button>
            </span>
          </div>
        )}

        <textarea
          ref={textareaRef}
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="How can I help with your study session today?"
          className="w-full resize-none bg-transparent outline-none text-[15px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] max-h-[144px]"
        />

        <div className="flex items-center justify-between pt-2 mt-1">
          <div className="flex items-center gap-1.5">
            <input ref={fileInputRef} type="file" accept=".py,.txt,.md,.json,.js" className="hidden" onChange={handleFileChange} />
            <button
              onClick={() => fileInputRef.current?.click()}
              title="Attach code or notes"
              className="p-2 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <Paperclip size={16} />
            </button>

            <select
              value={backend}
              onChange={(e) => setBackend(e.target.value)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] outline-none hover:border-[var(--border-strong)] cursor-pointer"
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {isGenerating ? (
            <button
              onClick={handleStop}
              title="Stop generating"
              className="w-8 h-8 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
            >
              <Square size={12} fill="currentColor" />
            </button>
          ) : (
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              title="Send message"
              className="w-8 h-8 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-35 text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
            >
              <ArrowUp size={16} strokeWidth={2.3} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );

  const SidebarContent = (
    <div className="h-full w-[260px] bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] flex flex-col justify-between select-none">
      <div className="p-3 space-y-3 overflow-y-auto flex-1">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <BookOpen size={17} className="text-[var(--accent)]" />
            <span className="font-editorial text-lg font-medium tracking-tight">StudyBuddy</span>
          </div>
          <button
            onClick={createNewChat}
            title="New chat"
            className="p-1.5 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer"
          >
            <Plus size={17} />
          </button>
        </div>

        <div className="space-y-1">
          {[
            { id: 'chat', label: 'Study Chat', icon: MessageSquare },
            { id: 'memories', label: 'Memory Archive', icon: Database },
            { id: 'graph', label: 'Topic Graph', icon: Network },
            { id: 'benchmark', label: 'Benchmarks', icon: BarChart3 },
          ].map((nav) => {
            const Icon = nav.icon;
            const active = activeView === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => { setActiveView(nav.id); setMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-user)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-user)]/60'
                }`}
              >
                <Icon size={15} className={active ? 'text-[var(--accent)]' : ''} />
                <span>{nav.label}</span>
              </button>
            );
          })}
        </div>

        <div className="pt-2 space-y-4">
          {Object.entries(groupedThreads).map(([group, list]) =>
            list.length ? (
              <div key={group}>
                <div className="px-2.5 mb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {group}
                </div>
                <div className="space-y-0.5">
                  {list.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => { setActiveThreadId(t.id); setActiveView('chat'); setMobileMenuOpen(false); }}
                      className={`group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] cursor-pointer transition-colors ${
                        activeView === 'chat' && activeThreadId === t.id
                          ? 'bg-[var(--bg-user)] text-[var(--text-primary)] font-medium'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-user)]/60'
                      }`}
                    >
                      {editingId === t.id ? (
                        <input
                          autoFocus
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onBlur={() => commitRename(t.id)}
                          onKeyDown={(e) => e.key === 'Enter' && commitRename(t.id)}
                          onClick={(e) => e.stopPropagation()}
                          className="w-full bg-[var(--bg-canvas)] px-1.5 py-0.5 rounded text-xs outline-none border border-[var(--accent)]"
                        />
                      ) : (
                        <span className="truncate pr-2">{t.title}</span>
                      )}
                      <div className="hidden group-hover:flex items-center gap-1 shrink-0">
                        <button onClick={(e) => startRename(t, e)} className="p-0.5 hover:text-[var(--accent)] cursor-pointer">
                          <Edit3 size={12} />
                        </button>
                        <button onClick={(e) => deleteThread(t.id, e)} className="p-0.5 hover:text-red-500 cursor-pointer">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>

      {/* Minimalist bottom user bar */}
      <div className="p-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-full bg-[var(--accent)] text-white text-xs font-semibold flex items-center justify-center shrink-0">
            A
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate">Ananya</div>
            <span className="inline-block text-[10px] px-1.5 py-0.2 rounded bg-[var(--bg-user)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
              Free Plan
            </span>
          </div>
        </div>
        <button
          onClick={() => setDark((d) => !d)}
          title="Toggle Light / Espresso Dark mode"
          className="p-2 rounded-lg hover:bg-[var(--bg-user)] text-[var(--text-secondary)] cursor-pointer"
        >
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </div>
  );

  return (
    <LayoutGroup>
      <div className="paper-grain" />
      <div className="h-screen w-screen flex overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {/* Desktop Collapsible Sidebar */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="hidden md:block h-full overflow-hidden shrink-0"
            >
              {SidebarContent}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer Sidebar */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/35 md:hidden flex"
            >
              <motion.div
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
                className="h-full"
              >
                {SidebarContent}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Workspace + Optional Split-Screen Artifact */}
        <div className="flex-1 flex flex-col lg:flex-row min-w-0 h-full overflow-hidden">
          <div className="flex-1 flex flex-col min-w-0 h-full relative">
            {/* Minimalist Top Bar */}
            <header className="h-12 px-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="md:hidden p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
                >
                  <Menu size={18} />
                </button>
                <button
                  onClick={() => setSidebarOpen((s) => !s)}
                  title="Toggle sidebar (Ctrl+\)"
                  className="hidden md:flex p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
                >
                  <Menu size={17} />
                </button>
                <span className="text-xs text-[var(--text-secondary)] font-medium truncate">
                  {activeView === 'chat' ? activeThread.title : activeView.toUpperCase()}
                </span>
              </div>
            </header>

            {activeView === 'memories' && <div className="flex-1 overflow-y-auto"><MemoryInspectorPanel /></div>}
            {activeView === 'graph' && <div className="flex-1 overflow-y-auto"><TopicGraphPanel /></div>}
            {activeView === 'benchmark' && <div className="flex-1 overflow-y-auto"><BenchmarkPanel /></div>}

            {activeView === 'chat' && isEmptyChat && (
              <div className="flex-1 flex flex-col items-center justify-center px-4 pb-12">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center mb-7"
                >
                  <ThreeOrb size={140} isTyping={input.trim().length > 0} isThinking={isGenerating} />
                  <h1 className="font-editorial text-3xl sm:text-4xl font-normal tracking-tight mt-3">
                    Good afternoon, Ananya
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)] mt-1.5">
                    Your cross-session memory is active · 28 active facts · 18 updated
                  </p>
                </motion.div>

                {Composer}

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2 max-w-[740px]">
                  {STARTER_PROMPTS.map((p) => (
                    <button
                      key={p}
                      onClick={() => sendMessage(p)}
                      className="px-3.5 py-2 rounded-full text-xs text-[var(--text-secondary)] bg-[var(--bg-surface)] hover:bg-[var(--bg-user)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeView === 'chat' && !isEmptyChat && (
              <>
                <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-6 pt-4 pb-6 space-y-6">
                  <div className="max-w-[740px] mx-auto space-y-6">
                    {activeThread.messages.map((msg, idx) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={msg.role === 'user' ? 'flex justify-end' : 'flex items-start gap-3'}
                      >
                        {msg.role === 'user' ? (
                          <div className="max-w-[82%] px-4 py-2.5 rounded-2xl bg-[var(--bg-user)] border border-[var(--border-subtle)] text-[15px] leading-relaxed">
                            {msg.attachment && (
                              <div className="text-[11px] text-[var(--text-secondary)] mb-1 flex items-center gap-1">
                                <Paperclip size={11} /> {msg.attachment}
                              </div>
                            )}
                            {msg.content}
                          </div>
                        ) : (
                          <>
                            <div className="mt-1 shrink-0">
                              <ThreeOrb size={28} isThinking={Boolean(msg.pending)} />
                            </div>
                            <div className="flex-1 min-w-0 group">
                              <ThoughtAccordion
                                seconds={msg.thoughtSeconds}
                                tokens={msg.tokens}
                                context={msg.context}
                              />
                              <MarkdownRenderer
                                content={msg.pending ? 'Thinking' : msg.content}
                                isStreaming={Boolean(msg.pending)}
                                onOpenArtifact={setActiveArtifact}
                              />
                              {!msg.pending && (
                                <div className="mt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button
                                    onClick={() => handleCopyMsg(msg.id, msg.content)}
                                    className="p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
                                    title="Copy response"
                                  >
                                    {copiedId === msg.id ? <Check size={14} className="text-[var(--accent)]" /> : <Copy size={14} />}
                                  </button>
                                  <button
                                    onClick={() => handleRegenerate(idx)}
                                    className="p-1.5 rounded-lg hover:bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
                                    title="Regenerate"
                                  >
                                    <RotateCcw size={14} />
                                  </button>
                                  <button
                                    onClick={() => setFeedback((f) => ({ ...f, [msg.id]: 'up' }))}
                                    className={`p-1.5 rounded-lg hover:bg-[var(--bg-surface)] cursor-pointer ${
                                      feedback[msg.id] === 'up' ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                                    }`}
                                    title="Helpful"
                                  >
                                    <ThumbsUp size={14} />
                                  </button>
                                  <button
                                    onClick={() => setFeedback((f) => ({ ...f, [msg.id]: 'down' }))}
                                    className={`p-1.5 rounded-lg hover:bg-[var(--bg-surface)] cursor-pointer ${
                                      feedback[msg.id] === 'down' ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                                    }`}
                                    title="Not helpful"
                                  >
                                    <ThumbsDown size={14} />
                                  </button>
                                </div>
                              )}
                            </div>
                          </>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Bottom-docked frosted composer */}
                <div className="px-4 pb-4 pt-2 bg-[var(--frosted-bg)] backdrop-blur-md">
                  {Composer}
                </div>
              </>
            )}
          </div>

          <AnimatePresence>
            {activeArtifact && (
              <ArtifactDrawer artifact={activeArtifact} onClose={() => setActiveArtifact(null)} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </LayoutGroup>
  );
}
