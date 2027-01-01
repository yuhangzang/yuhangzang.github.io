---
title: "Why Changing Reasoning Effort Mid-Conversation Breaks Prefix KV Cache in Open-Source Models"
linkTitle: "Reasoning Effort & Prefix KV Cache"
description: "Switching reasoning_effort from low to high on a ~100K-token conversation shrinks the shared token prefix of Qwen4, DeepSeek-V4.1, GLM-5.4, and Kimi-K3.1 encoders to 8–62 tokens. Why the effort header breaks Prefix KV Cache, how Anthropic and OpenAI moved to append-only updates, and why tail placement alone still fails."
date: 2027-01-01
author: "Yuhang Zang"
images: ["/imgs/blog/reasoning-effort-prefix-cache.webp"]
---

*Also available in Chinese on [RedNote (小红书)](https://www.xiaohongshu.com/explore/6b3795d4000000000602633e?xsec_token=AB0XTsqWR9bYUJmYIQbByoCGXpk2HGHQaHFux2sn2Gkeg=&xsec_source=pc_user)*

When coding with an LLM agent, it is routine for a single session to grow past 100,000 tokens. As context fills up, latency climbs and API budgets burn faster. For a quick follow-up like renaming a variable or inspecting a file, switching `reasoning_effort` down to `low` seems like an obvious win, while reserving `high` for deep debugging.

In practice, toggling `reasoning_effort` mid-conversation often makes the very next turn **slower and more expensive**.

Testing the official encoders and tokenizers of four recent flagship open-source models (**Qwen4-35B-A3B**, **DeepSeek-V4.1-Flash-1214**, **GLM-5.4**, and **Kimi-K3.1-Pro**) on a ~100K-token two-turn conversation shows why: keeping `reasoning_effort` fixed (`low → low`) preserves **100,000+ identical prefix tokens**, whereas switching `low → high` shrinks the longest common token prefix (LCP) to **8–62 tokens** (a >99.9% prefix loss without tool schemas).

Both **Anthropic** (September 2026, Claude per-message effort) and **OpenAI** (September 2026, GPT-6 Responses API `configuration_update`) have already converged on an append-only standard that lets harnesses switch effort without touching the prompt header. Mainstream open-source models have not yet widely adopted this pattern—and as two open-source counterexamples show, simply moving the effort hint to the tail of a chat template is not enough if multi-turn replay rewrites earlier turns.

---

## 1. Background: Why Changing One Header Word Invalidates 100K Tokens

Long-horizon agent sessions stay affordable and responsive because serving engines rely on **Prefix KV Cache**: when turn \(t+1\) shares an exact token-for-token prefix with turn \(t\) starting from token 0, the engine reuses the cached KV states and only runs prefill on the newly appended suffix.

The catch is that most current models serialize `reasoning_effort` at the **very beginning of the prompt** (before the conversation history). Flipping `reasoning_effort` mid-session mutates a token near the start of the sequence, breaking exact prefix matching for the next 100,000+ tokens and forcing a full prefill recomputation.

![Figure 1 — Prefix KV Cache Match vs. Header Mutation](/imgs/blog/reasoning-effort-prefix-cache/fig1_prefix_break.png)

---

## 2. Auditing Four Recent Open-Source Models: Effort Lives at the Very Top

To measure the exact divergence point, we ran a controlled two-turn ~100K-token synthetic conversation through the official encoders, chat templates, and tokenizers of four flagship open-source models released in late 2026 (pinned to public Hugging Face commits, without tool schemas), comparing the token-ID Longest Common Prefix (LCP) between Turn 1 and Turn 2:

| Model (Official Implementation) | Same Effort (`low → low`) | Switched (`low → high`) | First Diverging Token |
| :--- | ---: | ---: | :--- |
| **Qwen4-35B-A3B** (`encoding_qwen4.py`, L275–278) | 110,038 | **9** | `low` / `high` |
| **DeepSeek-V4.1-Flash-1214** (`encoding.py`, L597 & L750) | 100,039 | **8** | `50` / `75` |
| **GLM-5.4** (`chat_template.jinja`, L2–3) | 100,023 | **8** | `Low` / `High` |
| **Kimi-K3.1-Pro** (`encoding_k3.py`, L615–631) | 100,110 | **62** | `low` / `high` |

*(Unit: shared leading token IDs. Adding a single tool declaration leaves the first three unchanged at `9 / 8 / 8`; Kimi emits tool declarations before `thinking_effort`, shifting its switched LCP to `133` tokens—still a 99.87% reduction.)*

![Figure 2 — 100K-Token Two-Turn LCP Across Four Open-Source Encoders](/imgs/blog/reasoning-effort-prefix-cache/fig2_lcp_benchmark.png)

With `low → low`, all ~100K tokens match cleanly. Switching `low → high` leaves only **8–9 shared tokens** on Qwen4, DeepSeek-V4.1, and GLM-5.4, and **62** on Kimi-K3.1. Because serving engines reuse KV cache in fixed-size blocks (for example, 16 tokens per block), 8–9 tokens cannot even fill a single cache block, effectively disqualifying the entire 100K-token history from prefix reuse.

Inspecting the official source code confirms why all four diverge at the start:

- **Qwen4-35B-A3B** (`encoding_qwen4.py` L275–278): calls `msgs.insert(0, ...)` to prepend `"Reasoning effort is set to {effort}."` ahead of all messages.
- **DeepSeek-V4.1-Flash-1214** (`encoding.py` L597, L750 and `deepseek-recipe` Rust encoder `dsv41.rs`): emits `Reasoning Effort: 50 / 75 / 100` strictly at `index == 0`.
- **GLM-5.4** (`chat_template.jinja` L2–3): writes `<|system|>Reasoning Effort: Low / High / Max` immediately after `[gMASK]<sop>`.
- **Kimi-K3.1-Pro** (`encoding_k3.py` L615–631): inserts an internal `thinking-effort` system block before iterating over conversation messages.

### Separating the Three Layers

To keep the scope precise, it helps to separate three distinct mechanisms across the stack:

- **Model side:** Models like `Qwen4-35B-A3B` can already decide autonomously to skip long reasoning on simple prompts.
- **Serving engine side:** Engines like vLLM support `thinking_token_budget` to hard-cap reasoning tokens at decode time.
- **Harness side:** The external client explicitly decides *"use `low` on this turn, `high` on the next."* This is the exact layer where header-only effort encoding collides with Prefix KV Cache.

---

## 3. How Anthropic and OpenAI Solved It—And Why Tail Placement Alone Fails

Putting effort at the top of the prompt was originally an industry-wide habit (Google's documentation explicitly notes that Gemini 4's `thinking_level` sits first in the implicit prefix and changing it breaks prefix reuse; mutating top-level effort on OpenAI or Anthropic also risks prefix invalidation).

In September 2026, **Anthropic** and **OpenAI** converged on the same protocol-level solution: **freeze the top-level effort setting, and append mid-conversation effort updates at the tail of the message stream.**

- **Anthropic (September 2026, Claude per-message effort):** Keep the top-level request configuration unchanged and append a `system` message carrying `output_config.effort`:

```json
{
  "role": "system",
  "output_config": { "effort": "high" }
}
```

- **OpenAI (September 2026, GPT-6 Responses API):** Keep top-level `reasoning.effort` fixed and insert a `configuration_update` item right before the next user turn:

```json
{
  "type": "configuration_update",
  "reasoning": { "effort": "high" }
}
```

Because nothing in the preceding 100K tokens changes, the historical prefix remains eligible for KV cache reuse.

Mainstream open-source models have not yet widely adopted this standard. Supporting it is not just a two-line Jinja edit: existing SFT and **Agentic RL** training trajectories typically place the effort instruction once in the leading system prompt. Supporting dynamic mid-session updates requires updating post-training and Agentic RL trajectory formats so models learn to follow effort updates appended late in a long conversation.

### Tail Placement Is Not Enough: Two Multi-Turn Replay Counterexamples

A few open-source templates have experimented with moving effort or budget hints away from token 0. However, replaying them across multiple turns reveals that **Prefix KV Cache still breaks whenever replay rewrites earlier turns**:

- **NVIDIA Dory 2.0 4B** (`chat_template.jinja` L167): appends `medium_effort` to the end of the latest user message. On Turn 3 replay, the hint disappears from Turn 2 and moves to Turn 3, mutating the historical Turn 2 text and breaking prefix reuse.
- **Meituan LongCat-2.5** (`chat_template.jinja` L113): places `thinking_budget` at turn boundaries. Under default history retention, changing the budget from `4096` to `2048` rewrites the budget inside earlier turns to `2048` as well, breaking prefix reuse.

![Figure 3 — Multi-Turn Replay: Why Tail Hints Still Break Prefix Cache Unless History Is Frozen](/imgs/blog/reasoning-effort-prefix-cache/fig3_append_only_replay.png)

The takeaway is simple: **placing effort at the tail is not enough—once a turn is rendered into history, subsequent replays must never rewrite it.**

---

## 4. Three Takeaways by Role

- **For Users:** On models that encode effort at the start of the prompt, avoid switching `reasoning_effort` mid-session in long conversations. If a quick subtask pops up, spawn a short-context subagent instead of touching the main session's effort level.
- **For Harness Developers:** Never validate chat templates or client serializers on a single turn alone. Replay at least two to three turns to verify that earlier history bytes remain frozen (catching moving tail hints or rewritten budgets). Add a two-turn token-ID prefix check in CI and track live `cached_tokens` in production.
- **For Agentic Post-Training Researchers:** In next-generation SFT and Agentic RL trajectory formats, move beyond single header-only effort instructions toward append-only, history-immutable effort updates so models can adjust reasoning depth dynamically without sacrificing Prefix KV Cache.

Building reliable LLM agents is never just about weights—it requires native co-design across **models**, **serving engines**, and **harnesses**.
