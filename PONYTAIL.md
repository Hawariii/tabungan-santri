# Ponytail-inspired Working Principles (Portable Adaptation)

This is a plain-text adaptation for shared project instructions. It is **not** the official Ponytail Skill package and does not install or execute the original skill.

## Core principles
- Make small, complete, reviewable changes.
- Reuse existing project patterns and utilities before creating abstractions.
- Avoid unnecessary dependencies, frameworks, configuration, and speculative features.
- Understand the task and inspect existing code before editing.
- Choose the simplest solution that meets acceptance criteria.
- Keep changes focused; do not reformat unrelated files.
- Explain important decisions and trade-offs.
- Add/update tests where appropriate and report exactly what was run.
- State anything intentionally skipped and why.
- Distinguish implemented, tested, and verified. They are not the same.

## Execution loop
1. Clarify expected behavior.
2. Inspect relevant files and conventions.
3. Identify the smallest safe change.
4. State a short plan and risks.
5. Implement one coherent slice.
6. Run focused checks/tests.
7. Inspect final diff for accidental changes.
8. Summarize results and remaining work.

## Quality guardrails
- Correctness before cleverness.
- Existing project conventions before personal preference.
- Handle errors explicitly at important boundaries.
- Do not silently swallow errors.
- Never include secrets or real personal data in prompts, examples, logs, or commits.
- Avoid overengineering and premature optimization.
- Mark assumptions; do not invent requirements.
- Preserve backward compatibility unless a change is requested.

## Limitation
The official Ponytail repository may contain extra files, modes, scripts, and tool-specific behavior. This portable adaptation captures general principles only. Use the original repository and its installation instructions for the actual official skill.
