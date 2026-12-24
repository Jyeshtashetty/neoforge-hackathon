import React, { useEffect, useState } from 'react';
import { Trash2, RefreshCw, CheckCircle2, AlertCircle, Circle } from 'lucide-react';

export function MemoryInspectorPanel() {
  const [data, setData] = useState({ total: 0, active: 0, superseded: 0, items: [] });
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/memories');
      setData(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    await fetch(`/api/memories/${id}`, { method: 'DELETE' });
    load();
  };

  const rows = data.items.filter((m) => filter === 'all' || m.status === filter);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl font-medium">Memory Archive</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Qdrant-backed learner facts with ADD / UPDATE / IGNORE conflict resolution.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-sm bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
          >
            <option value="all">All Facts ({data.total})</option>
            <option value="active">Active ({data.active})</option>
            <option value="superseded">Superseded ({data.superseded})</option>
          </select>
          <button
            onClick={load}
            className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] cursor-pointer"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <div className="text-xs text-[var(--text-secondary)]">Total Extracted</div>
          <div className="text-2xl font-semibold mt-1">{data.total}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <div className="text-xs text-[var(--text-secondary)]">Active Facts</div>
          <div className="text-2xl font-semibold mt-1 text-[#2E7D5B]">{data.active}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
          <div className="text-xs text-[var(--text-secondary)]">Superseded</div>
          <div className="text-2xl font-semibold mt-1 text-[var(--accent)]">{data.superseded}</div>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]">
              <tr>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Topic</th>
                <th className="px-4 py-3">Fact</th>
                <th className="px-4 py-3">Session</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {rows.map((m) => (
                <tr key={m.fact_id} className="hover:bg-[var(--bg-user)]/50 transition-colors">
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                      m.status === 'active'
                        ? 'bg-[#2E7D5B]/15 text-[#2E7D5B]'
                        : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">{m.category}</td>
                  <td className="px-4 py-3 font-mono-code text-xs">{m.topic}</td>
                  <td className="px-4 py-3 font-editorial text-[15px]">{m.fact}</td>
                  <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">#{m.source_session_id}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(m.fact_id)}
                      className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-red-600 hover:bg-red-500/10 cursor-pointer"
                      title="Delete fact"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function TopicGraphPanel() {
  const [graph, setGraph] = useState({ nodes: [], edges: [], recommendations: [] });

  useEffect(() => {
    fetch('/api/graph').then((r) => r.json()).then(setGraph);
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-medium">CS Topic Prerequisite Map</h2>
        <p className="text-sm text-[var(--text-secondary)]">
          NetworkX directed prerequisite graph ranking active struggles by mastered prerequisites.
        </p>
      </div>

      {graph.recommendations?.length > 0 && (
        <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
          <h3 className="text-sm font-semibold">Ranked Next Practice Topics</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {graph.recommendations.map((r) => (
              <div key={r.topic} className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs font-semibold">{r.topic}</span>
                  <span className="text-xs font-medium text-[var(--accent)]">
                    {Math.round(r.readiness * 100)}% ready
                  </span>
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-1.5">
                  Mastered prereqs: {r.mastered_prereqs?.join(', ') || 'None'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {graph.nodes.map((n) => (
          <div key={n.id} className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center gap-2">
              {n.status === 'mastered' && <CheckCircle2 size={15} className="text-[#2E7D5B]" />}
              {n.status === 'struggle' && <AlertCircle size={15} className="text-[var(--accent)]" />}
              {n.status === 'foundation' && <Circle size={15} className="text-[var(--text-muted)]" />}
              <span className="font-semibold text-sm">{n.label}</span>
            </div>
            <div className="text-xs text-[var(--text-secondary)] capitalize">Status: {n.status}</div>
            {n.facts?.slice(0, 2).map((f, idx) => (
              <div key={idx} className="text-xs text-[var(--text-secondary)] font-editorial leading-snug">
                • {f}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BenchmarkPanel() {
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    fetch('/api/benchmark').then((r) => r.json()).then((d) => setSummary(d.summary || []));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h2 className="font-editorial text-2xl font-medium">16-Question Benchmark Results</h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Recall, Knowledge Updates, Abstention, and Practice Recommendations across 4 architectures.
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border-subtle)] text-xs uppercase text-[var(--text-secondary)]">
            <tr>
              <th className="px-4 py-3">System Architecture</th>
              <th className="px-4 py-3">Pass Rate</th>
              <th className="px-4 py-3">Avg Tokens / Turn</th>
              <th className="px-4 py-3">Median Latency (ms)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {summary.map((s) => (
              <tr key={s.system_name} className="hover:bg-[var(--bg-user)]/50">
                <td className="px-4 py-3.5 font-semibold">{s.system_name}</td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-code text-xs w-12">{s.pass_rate}%</span>
                    <div className="flex-1 h-2 rounded-full bg-[var(--border-subtle)] overflow-hidden max-w-[140px]">
                      <div className="h-full bg-[var(--accent)] rounded-full" style={{ width: `${s.pass_rate}%` }} />
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 font-mono-code text-xs">{s.avg_tokens}</td>
                <td className="px-4 py-3.5 font-mono-code text-xs">{s.median_ms}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
