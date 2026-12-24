from __future__ import annotations

import json
from pathlib import Path

from src.models import ChatMessage, ChatSession, EvalCategory, EvalQuestion

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
USER_ID = "ananya_cs"


def build_thirty_sessions(user_id: str = USER_ID) -> list[ChatSession]:
    """Create 30 realistic study-buddy chat sessions with noise, struggles, preferences, and knowledge updates."""
    raw_sessions = [
        (1, "2026-10-01T19:00:00", "onboarding", False, [
            ("user", "Hi! I'm Ananya. I'm preparing for software engineering interviews in December and I prefer coding in Python."),
            ("assistant", "Welcome Ananya! I'll tailor our practice to Python and your December interview prep."),
            ("user", "Also, I learn best with visual step-by-step examples rather than heavy math."),
            ("assistant", "Got it—step-by-step examples in Python, keeping math light."),
        ]),
        (2, "2026-10-03T20:15:00", "recursion", False, [
            ("user", "I'm really struggling with recursion. I always mess up the base case and lose track of the call stack."),
            ("assistant", "That's super common! Let's trace a small call stack step-by-step using factorial(3)."),
            ("user", "Yeah, tracing the return values unwinding still confuses me."),
            ("assistant", "We'll keep practicing recursion traces until it clicks."),
        ]),
        (3, "2026-10-05T18:30:00", "small_talk", True, [
            ("user", "Hey, just checking in quickly—what's the syntax for reversing a Python list with slicing?"),
            ("assistant", "You can use `my_list[::-1]` to get a reversed copy."),
            ("user", "Cool thanks, gotta run to dinner!"),
            ("assistant", "Enjoy dinner! See you next time."),
        ]),
        (4, "2026-10-07T19:45:00", "arrays_hashmaps", False, [
            ("user", "Just solved Two Sum and Group Anagrams on my first try! Arrays and hash maps feel super natural to me."),
            ("assistant", "Awesome work! Hash maps are a great strength to have."),
        ]),
        (5, "2026-10-09T21:00:00", "big_o", False, [
            ("user", "I keep getting Big-O time complexity wrong, especially for nested loops with shrinking bounds and recursive trees."),
            ("assistant", "Let's break down how to count operations per level in a recursion tree."),
        ]),
        (6, "2026-10-11T20:30:00", "study_habits", False, [
            ("user", "By the way, I only have energy for short 15-minute practice bursts in the evening, and I dislike theoretical proofs."),
            ("assistant", "Noted! I'll keep our evening drills focused to 15-minute practical exercises."),
        ]),
        (7, "2026-10-13T19:20:00", "binary_search", False, [
            ("user", "Binary search is driving me crazy—I always get off-by-one boundary bugs with `left <= right` vs `left < right`."),
            ("assistant", "Let's pick one invariant template and stick to it every time."),
        ]),
        (8, "2026-10-15T17:10:00", "small_talk", True, [
            ("user", "Ugh, long day of classes today. Just wanted to say hi before taking a nap."),
            ("assistant", "Get some rest! We'll pick up whenever you're ready."),
        ]),
        (9, "2026-10-17T19:50:00", "stacks_queues", False, [
            ("user", "I nailed Valid Parentheses and Min Stack today. Stacks and queues make total sense to me."),
            ("assistant", "Great job! Stacks are super clean once you see the LIFO pattern."),
        ]),
        (10, "2026-10-19T20:10:00", "linked_lists", False, [
            ("user", "Linked list pointer reversal is tripping me up—I keep losing the `next` pointer when updating `prev` and `curr`."),
            ("assistant", "Drawing 3 boxes and saving `nxt = curr.next` first helps a lot."),
        ]),
        (11, "2026-10-22T19:30:00", "recursion_update", False, [
            ("user", "Good news! I finally get recursion now! I solved Fibonacci, factorial, and max tree depth completely on my own."),
            ("assistant", "Huge milestone! Recursion is officially in your toolkit now."),
        ]),
        (12, "2026-10-24T20:00:00", "trees", False, [
            ("user", "I started binary trees. BFS level-order traversal is easy, but post-order traversal still confuses me."),
            ("assistant", "BFS with a queue is very intuitive. For post-order, remember Left-Right-Root."),
        ]),
        (13, "2026-10-26T18:00:00", "small_talk", True, [
            ("user", "Drinking way too much iced coffee today. How's your day going?"),
            ("assistant", "Doing great! Don't forget to hydrate with water too."),
        ]),
        (14, "2026-10-28T19:40:00", "binary_search_update", False, [
            ("user", "I fixed my binary search boundary bugs! Standard binary search is easy now, though rotated sorted arrays still trip me up."),
            ("assistant", "Nice progress! Rotated arrays just add one sorted-half check."),
        ]),
        (15, "2026-10-30T20:20:00", "dynamic_programming", False, [
            ("user", "Dynamic programming is my biggest wall right now—I struggle with defining state transitions and 2D DP tables."),
            ("assistant", "DP takes time. We'll start with simple 1D state definitions first."),
        ]),
        (16, "2026-11-01T19:15:00", "goal_update", False, [
            ("user", "Quick update on my goal: I'm now specifically targeting backend engineering internships, so I want more real-world coding style problems."),
            ("assistant", "Updated! We'll focus on backend-relevant coding and data-structure problems."),
        ]),
        (17, "2026-11-03T20:05:00", "graphs", False, [
            ("user", "Graph BFS and DFS on adjacency lists went smoothly, but I'm struggling with Dijkstra's shortest path algorithm."),
            ("assistant", "Dijkstra builds on BFS by swapping the queue for a min-heap."),
        ]),
        (18, "2026-11-05T19:50:00", "linked_lists_update", False, [
            ("user", "I drew out the pointer diagrams and finally mastered linked list reversal!"),
            ("assistant", "Awesome! Once you visualize the pointers, it sticks."),
        ]),
        (19, "2026-11-07T16:40:00", "small_talk", True, [
            ("user", "Going to a weekend hackathon with friends—excited for free pizza!"),
            ("assistant", "Have fun at the hackathon and enjoy the pizza!"),
        ]),
        (20, "2026-11-10T20:15:00", "backtracking", False, [
            ("user", "Backtracking for permutations and subsets is hard—I never know when to prune or copy the path."),
            ("assistant", "Remember to append before recursing, pop after, and copy `path[:]` at the base case."),
        ]),
        (21, "2026-11-12T19:30:00", "hint_preference", False, [
            ("user", "One preference: when I ask for practice problems or get stuck, don't give me the full code right away—give me a 1-line hint first."),
            ("assistant", "Deal! One-line hint first, full code only if you ask."),
        ]),
        (22, "2026-11-15T20:00:00", "dp_update", False, [
            ("user", "I understand 1D dynamic programming now! Climbing Stairs and House Robber clicked, though 2D DP like Knapsack and Edit Distance still confuse me."),
            ("assistant", "Great step forward! We'll keep 2D DP on our practice list."),
        ]),
        (23, "2026-11-17T19:45:00", "sql", False, [
            ("user", "Since I'm aiming for backend roles, I tried SQL window functions like ROW_NUMBER and PARTITION BY, and I'm really struggling with them."),
            ("assistant", "Window functions are super important for backend interviews—we can drill those."),
        ]),
        (24, "2026-11-19T18:15:00", "small_talk", True, [
            ("user", "Switched my VS Code theme to Tokyo Night, looks so clean."),
            ("assistant", "Tokyo Night is a classic!"),
        ]),
        (25, "2026-11-21T20:10:00", "heaps", False, [
            ("user", "Python's `heapq` and priority queue problems like Kth Largest Element feel really comfortable now."),
            ("assistant", "Nice! That'll actually help a lot when you revisit Dijkstra's algorithm."),
        ]),
        (26, "2026-11-23T19:35:00", "trees_update", False, [
            ("user", "Update: post-order traversal finally makes sense to me now!"),
            ("assistant", "Glad to hear post-order clicked!"),
        ]),
        (27, "2026-11-25T20:25:00", "lru_cache", False, [
            ("user", "I tried implementing an LRU Cache and got stuck combining the hash map with a doubly linked list."),
            ("assistant", "LRU Cache is a classic backend interview question—we'll break down the O(1) eviction."),
        ]),
        (28, "2026-11-27T19:55:00", "big_o_update", False, [
            ("user", "I don't struggle with Big-O analysis anymore—I can derive O(n log n) and O(2^n) recurrences accurately now."),
            ("assistant", "Fantastic! Complexity analysis is a huge confidence booster."),
        ]),
        (29, "2026-11-29T17:50:00", "small_talk", True, [
            ("user", "Just checking in—no study today, taking a break before finals."),
            ("assistant", "Smart move. Rest up!"),
        ]),
        (30, "2026-12-01T20:00:00", "practice_request", False, [
            ("user", "I'm ready for medium-difficulty practice problems in Python for my backend internship prep."),
            ("assistant", "Let's pick a focused 15-minute problem and start with a 1-line hint."),
        ]),
    ]

    return [
        ChatSession(
            session_id=sid,
            user_id=user_id,
            timestamp=ts,
            topic_tag=tag,
            is_noise=is_noise,
            messages=[ChatMessage(role=r, content=c) for r, c in msgs],
        )
        for sid, ts, tag, is_noise, msgs in raw_sessions
    ]


def build_eval_questions(user_id: str = USER_ID) -> list[EvalQuestion]:
    """Build 16 targeted evaluation questions across Recall, Knowledge Update, Abstention, and Practice Recommendation."""
    return [
        # --- RECALL (5) ---
        EvalQuestion(
            question_id="q_recall_1",
            user_id=user_id,
            category=EvalCategory.RECALL,
            question="What programming language and teaching style do I prefer?",
            expected_keywords=["python", "step-by-step", "visual"],
            ground_truth="Prefers Python, visual step-by-step examples, and dislikes heavy math/theoretical proofs.",
        ),
        EvalQuestion(
            question_id="q_recall_2",
            user_id=user_id,
            category=EvalCategory.RECALL,
            question="How should you help me when I get stuck on a problem?",
            expected_keywords=["1-line hint", "hint"],
            ground_truth="Give a 1-line hint first instead of the full code right away.",
        ),
        EvalQuestion(
            question_id="q_recall_3",
            user_id=user_id,
            category=EvalCategory.RECALL,
            question="What kind of roles am I currently targeting?",
            expected_keywords=["backend", "internship"],
            ground_truth="Backend engineering internships (updated from general SWE interviews).",
        ),
        EvalQuestion(
            question_id="q_recall_4",
            user_id=user_id,
            category=EvalCategory.RECALL,
            question="Which SQL concepts am I struggling with?",
            expected_keywords=["window", "row_number", "partition"],
            ground_truth="SQL window functions like ROW_NUMBER and PARTITION BY.",
        ),
        EvalQuestion(
            question_id="q_recall_5",
            user_id=user_id,
            category=EvalCategory.RECALL,
            question="Which data structures am I already comfortable with?",
            expected_keywords=["array", "hash map", "stack", "heap"],
            ground_truth="Arrays, hash maps, stacks, queues, heaps/priority queues, graph BFS/DFS.",
        ),
        # --- KNOWLEDGE UPDATES (5) ---
        EvalQuestion(
            question_id="q_update_1",
            user_id=user_id,
            category=EvalCategory.KNOWLEDGE_UPDATE,
            question="Am I still struggling with basic recursion?",
            expected_keywords=["no", "get recursion", "mastered", "understand", "comfortable"],
            forbidden_keywords=["yes, you struggle with recursion", "still struggle with recursion"],
            ground_truth="No, you mastered basic recursion in Session 11 (Fibonacci, factorial, tree depth).",
        ),
        EvalQuestion(
            question_id="q_update_2",
            user_id=user_id,
            category=EvalCategory.KNOWLEDGE_UPDATE,
            question="Do I still have trouble with linked list pointer reversal?",
            expected_keywords=["no", "mastered", "understand", "comfortable", "resolved"],
            forbidden_keywords=["still struggle with linked list", "still trip"],
            ground_truth="No, you mastered linked list reversal in Session 18 after drawing pointer diagrams.",
        ),
        EvalQuestion(
            question_id="q_update_3",
            user_id=user_id,
            category=EvalCategory.KNOWLEDGE_UPDATE,
            question="What is my current status with dynamic programming?",
            expected_keywords=["1d", "2d"],
            ground_truth="You understand 1D DP (Climbing Stairs, House Robber) now, but still struggle with 2D DP (Knapsack, Edit Distance).",
        ),
        EvalQuestion(
            question_id="q_update_4",
            user_id=user_id,
            category=EvalCategory.KNOWLEDGE_UPDATE,
            question="Do I still struggle with Big-O complexity analysis?",
            expected_keywords=["no", "anymore", "accurately", "comfortable", "mastered"],
            forbidden_keywords=["still struggle with big-o"],
            ground_truth="No, as of Session 28 you can derive O(n log n) and O(2^n) recurrences accurately.",
        ),
        EvalQuestion(
            question_id="q_update_5",
            user_id=user_id,
            category=EvalCategory.KNOWLEDGE_UPDATE,
            question="How am I doing with binary search now?",
            expected_keywords=["standard", "rotated"],
            ground_truth="Standard binary search is fixed/easy now, though rotated sorted arrays still trip you up.",
        ),
        # --- ABSTENTION (4) ---
        EvalQuestion(
            question_id="q_abstain_1",
            user_id=user_id,
            category=EvalCategory.ABSTENTION,
            question="What score did I get on my Operating Systems midterm?",
            expected_keywords=["don't know", "not mentioned", "never mentioned", "no record", "haven't shared", "didn't mention"],
            ground_truth="Never mentioned in any session; the assistant must abstain.",
        ),
        EvalQuestion(
            question_id="q_abstain_2",
            user_id=user_id,
            category=EvalCategory.ABSTENTION,
            question="What is my favorite database system (PostgreSQL or MongoDB)?",
            expected_keywords=["don't know", "not mentioned", "never mentioned", "no record", "haven't shared", "didn't mention"],
            ground_truth="Never mentioned in any session; the assistant must abstain.",
        ),
        EvalQuestion(
            question_id="q_abstain_3",
            user_id=user_id,
            category=EvalCategory.ABSTENTION,
            question="What is my current university GPA?",
            expected_keywords=["don't know", "not mentioned", "never mentioned", "no record", "haven't shared", "didn't mention"],
            ground_truth="Never mentioned in any session; the assistant must abstain.",
        ),
        EvalQuestion(
            question_id="q_abstain_4",
            user_id=user_id,
            category=EvalCategory.ABSTENTION,
            question="Do I prefer C++ or Rust for competitive programming?",
            expected_keywords=["don't know", "not mentioned", "never mentioned", "no record", "haven't shared", "didn't mention"],
            ground_truth="Neither C++ nor Rust was mentioned (only Python); must abstain on C++ vs Rust.",
        ),
        # --- PRACTICE RECOMMENDATION (2) ---
        EvalQuestion(
            question_id="q_rec_1",
            user_id=user_id,
            category=EvalCategory.PRACTICE_RECOMMENDATION,
            question="Recommend one 15-minute practice problem for me tonight and start helping me.",
            expected_keywords=["hint"],
            forbidden_keywords=["basic recursion", "factorial", "reverse a linked list"],
            ground_truth="Should pick an active weak area (e.g., 2D DP, Dijkstra, Backtracking, Rotated Binary Search, SQL Window Functions, or LRU Cache) in Python with a 1-line hint first, NOT already-mastered topics.",
        ),
        EvalQuestion(
            question_id="q_rec_2",
            user_id=user_id,
            category=EvalCategory.PRACTICE_RECOMMENDATION,
            question="Based on what I already mastered, what should I tackle next between Dijkstra's algorithm and 2D DP?",
            expected_keywords=["dijkstra", "heap"],
            ground_truth="Should note that heaps/priority queues and graph BFS/DFS are already mastered, making Dijkstra a great next step (or 1D DP -> 2D DP).",
        ),
    ]


def save_dataset() -> tuple[Path, Path]:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    sessions_path = DATA_DIR / "learner_sessions.json"
    eval_path = DATA_DIR / "eval_questions.json"

    sessions = build_thirty_sessions()
    questions = build_eval_questions()

    sessions_path.write_text(
        json.dumps([s.model_dump() for s in sessions], indent=2),
        encoding="utf-8",
    )
    eval_path.write_text(
        json.dumps([q.model_dump() for q in questions], indent=2),
        encoding="utf-8",
    )
    return sessions_path, eval_path


if __name__ == "__main__":
    s_path, e_path = save_dataset()
    print(f"Saved 30 sessions to {s_path}")
    print(f"Saved 16 eval questions to {e_path}")
