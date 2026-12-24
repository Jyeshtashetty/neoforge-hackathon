from __future__ import annotations

import networkx as nx


def build_cs_topic_graph() -> nx.DiGraph:
    """Directed graph where edge (A -> B) means A is a prerequisite for B."""
    g = nx.DiGraph()
    edges = [
        ("arrays_hashmaps", "two_pointers"),
        ("arrays_hashmaps", "binary_search"),
        ("arrays_hashmaps", "lru_cache"),
        ("linked_lists", "lru_cache"),
        ("binary_search", "rotated_binary_search"),
        ("recursion", "trees"),
        ("recursion", "backtracking"),
        ("recursion", "1d_dp"),
        ("trees", "post_order_traversal"),
        ("stacks_queues", "graph_bfs_dfs"),
        ("graph_bfs_dfs", "dijkstra"),
        ("heaps", "dijkstra"),
        ("1d_dp", "2d_dp"),
        ("big_o", "2d_dp"),
        ("sql_basics", "sql_window_functions"),
    ]
    g.add_edges_from(edges)
    return g


TOPIC_ALIASES: dict[str, str] = {
    "recursion": "recursion",
    "basic recursion": "recursion",
    "arrays": "arrays_hashmaps",
    "hash maps": "arrays_hashmaps",
    "arrays and hash maps": "arrays_hashmaps",
    "big-o": "big_o",
    "time complexity": "big_o",
    "binary search": "binary_search",
    "rotated sorted array": "rotated_binary_search",
    "rotated binary search": "rotated_binary_search",
    "stacks": "stacks_queues",
    "queues": "stacks_queues",
    "linked list": "linked_lists",
    "linked list reversal": "linked_lists",
    "binary trees": "trees",
    "post-order traversal": "post_order_traversal",
    "1d dp": "1d_dp",
    "1d dynamic programming": "1d_dp",
    "2d dp": "2d_dp",
    "2d dynamic programming": "2d_dp",
    "dynamic programming": "2d_dp",
    "graph bfs": "graph_bfs_dfs",
    "graph dfs": "graph_bfs_dfs",
    "dijkstra": "dijkstra",
    "dijkstra's algorithm": "dijkstra",
    "backtracking": "backtracking",
    "heaps": "heaps",
    "priority queues": "heaps",
    "lru cache": "lru_cache",
    "sql window functions": "sql_window_functions",
}


def normalize_topic(raw: str) -> str:
    key = raw.strip().lower()
    if key in TOPIC_ALIASES:
        return TOPIC_ALIASES[key]
    for alias, canonical in TOPIC_ALIASES.items():
        if alias in key:
            return canonical
    return key.replace(" ", "_")


def recommend_next_topics(
    mastered_topics: set[str],
    struggle_topics: set[str],
) -> list[dict]:
    """Rank struggle topics by how many of their prerequisites are already mastered."""
    g = build_cs_topic_graph()
    recommendations: list[dict] = []

    for topic in struggle_topics:
        norm = normalize_topic(topic)
        if norm not in g:
            recommendations.append(
                {
                    "topic": norm,
                    "readiness": 1.0,
                    "mastered_prereqs": [],
                    "missing_prereqs": [],
                }
            )
            continue

        prereqs = list(g.predecessors(norm))
        mastered_prereqs = [p for p in prereqs if p in mastered_topics]
        missing_prereqs = [p for p in prereqs if p not in mastered_topics]
        readiness = len(mastered_prereqs) / len(prereqs) if prereqs else 1.0
        recommendations.append(
            {
                "topic": norm,
                "readiness": round(readiness, 2),
                "mastered_prereqs": mastered_prereqs,
                "missing_prereqs": missing_prereqs,
            }
        )

    recommendations.sort(key=lambda r: (-r["readiness"], len(r["missing_prereqs"]), r["topic"]))
    return recommendations
