# Portfolio site (marpally-anirudh)

Single-page React + Vite profile: Java-focused summary, Concentrix experience, projects (math LLM, TeLLaMA, Cineworld, educational CMS), skills, education, floating chat assistant.

## Local

```bash
cd portfolio
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview   # optional local check of dist/
```

## Chat assistant

**Without a server:** the widget answers from `src/data/knowledgeBase.json` (FAQ + keyword matching). No API key needed.

**With OpenAI (recommended setup):** browsers cannot call OpenAI directly (CORS + secret leak). Use the included proxy:

1. Copy `.env.example` → `.env` in `portfolio/` for Vite vars only.
2. Create `.env` (or export env vars) with **`OPENAI_API_KEY`** for the proxy process only — never prefix with `VITE_`.
3. Terminal A: `npm run chat-proxy` → listens on `http://localhost:8787`
4. Terminal B: create `.env` with `VITE_CHAT_API_URL=http://localhost:8787` then `npm run dev`

Deploy: host the static site as usual, and deploy `server/openai-proxy.mjs` as a small Node service (e.g. Render Web Service) with `OPENAI_API_KEY` set server-side; point `VITE_CHAT_API_URL` at that URL **at build time** for production.

## Deploy (examples)

- **Render — Static Site:** root directory `portfolio`, build `npm install && npm run build`, publish directory `dist`.
- **GitHub Pages** — see below.

Static hosting alone is enough for the site; the chat works offline via the knowledge base, or add the proxy for GPT-backed replies.

### GitHub Pages (recommended flow)

Use this when the **Git repo root is this portfolio folder** (same level as `package.json`), which keeps `.github/workflows` paths correct.

1. Push the repo to GitHub (`main` or `master`).
2. Repo → **Settings** → **Pages** → **Build and deployment** → Source: **GitHub Actions**.
3. Merge or push to `main`/`master`; workflow **Deploy to GitHub Pages** builds with  
   `GITHUB_PAGES_BASE=/<repository-name>/` so asset URLs match  
   `https://<user>.github.io/<repository-name>/`.

Your live URL will look like:  
`https://<your-username>.github.io/<repo-name>/`

**Special case — username.github.io repo (site at root `https://user.github.io/`):**  
Edit the workflow env step and set `GITHUB_PAGES_BASE` to `/` (and push again):

```yaml
env:
  GITHUB_PAGES_BASE: /
```

**Monorepo** (portfolio in a subfolder): move `.github/workflows/deploy-pages.yml` to the **repository root**, then add `defaults.run.working-directory: portfolio` to the job and set artifact path accordingly (or use `npm ci --prefix portfolio` and upload `portfolio/dist`).

### GPT chat on Pages

If you use **`VITE_CHAT_API_URL`**, add it as a **repository secret** and pass it into the build step:

```yaml
env:
  GITHUB_PAGES_BASE: /${{ github.event.repository.name }}/
  VITE_CHAT_API_URL: ${{ secrets.VITE_CHAT_API_URL }}
```

Then redeploy.
