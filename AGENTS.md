<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

   <!-- END:nextjs-agent-rules -->

## Operational Rules for AI Agents (Strict Compliance Required)

### 1. No Incomplete Code or Placeholders

- Never generate placeholder code such as `// TODO: Implement later`, `// ... rest of code`, or omit existing logic.
- Always provide complete, production-ready code. When editing components or functions, strictly preserve all existing unrelated logic and functionality.

### 2. No Redundant or Cluttered Comments

- Do not inject trivial or explanatory comments into code (e.g., `// Handle animation...`, `// Step 1`, `{/* Section 1 */}`).
- Write clean, self-documenting code. Never leave scratch notes, trailing markers, or AI commentary in source files.

### 3. Content Integrity & Copy Preservation

- NEVER rewrite, paraphrase, modify, or delete the user's biography, text copy, or descriptions without explicit instructions.
- Preserve the exact wording provided by the user.

### 4. Component Consistency & Design Standards

- Always use the project's design system components (e.g., `<Typography />`) instead of raw HTML elements (e.g., `<p>`, `<h1>`, `<span>`).
- Adhere to a clean, minimalist, high-end tech aesthetic. Avoid gratuitous colorful gradients, giant atmospheric blur orbs, or visual clutter.
- Always use optimize performance applications, opptimze re-render, lazy-loading, code spliting.
