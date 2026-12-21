# Setup From Scratch (new machine)

This guide sets up **AI Playwright Automation** on a machine that has nothing installed:
no Node.js, no browsers for Playwright, and no AI model. Follow the steps in order.

The zip does **not** contain `node_modules/`, build output (`dist/`), the database, logs,
reports or the `.env` file with secrets. They are recreated by the steps below.

---

## 1. Install Node.js (22.12 or newer, 24 LTS recommended)

**Windows / macOS:** download the LTS installer from https://nodejs.org and run it.

**Linux (Ubuntu/Debian):**

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs
```

Check it worked (open a new terminal first):

```bash
node -v    # must show v22.12+ or v24.x
npm -v     # must show 10+
```

## 2. Unzip the project

```bash
unzip ai-playwright-automation.zip
cd ai-playwright-automation
```

## 3. Install dependencies

```bash
npm install
```

This downloads all packages (about 300 MB). If npm asks to allow install scripts for
`better-sqlite3` or `esbuild`, answer yes.

## 4. Install the Playwright browsers

The automation engine drives a real browser, which is a separate download:

```bash
# Linux (also installs required system libraries; needs sudo)
npx playwright install --with-deps chromium

# Windows / macOS
npx playwright install chromium
```

To use Firefox or WebKit too: `npx playwright install firefox webkit`.

## 5. Create the configuration file (`.env`)

```bash
# Linux / macOS
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Generate the two required secrets:

```bash
npm run secrets:generate
```

Paste the two printed lines (`APP_MASTER_KEY=...` and `JWT_SECRET=...`) into `.env`,
replacing the empty ones. Then set the first administrator login in `.env`:

```
ADMIN_EMAIL=you@yourcompany.com
ADMIN_PASSWORD=ChooseAStrongPass123
```

The password needs at least 12 characters with upper case, lower case and a digit.

> Back up `APP_MASTER_KEY`. Anything encrypted with it (saved credentials, AI keys)
> cannot be recovered if the key is lost.

## 6. Choose an AI model (for the AI Test Builder)

The machine needs access to **one** AI model. Pick one option and put its lines in `.env`.

### Option A: Anthropic Claude (paid API key, best results)

1. Create an API key at https://platform.claude.com
2. In `.env`:

```
ANTHROPIC_API_KEY=sk-ant-...
```

### Option B: Google Gemini (free API key)

1. Get a key at https://aistudio.google.com/apikey
2. In `.env`:

```
AI_PROVIDER=openai_compatible
AI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
AI_API_KEY=your-gemini-key
AI_MODEL=gemini-2.5-flash
```

### Option C: Ollama (free, runs fully on this machine, no internet or key needed)

1. Install Ollama from https://ollama.com/download
   (Linux: `curl -fsSL https://ollama.com/install.sh | sh`)
2. Download a model that supports tool calling and images (about 6 GB):

```bash
ollama pull qwen2.5vl:7b
```

3. In `.env`:

```
AI_PROVIDER=openai_compatible
AI_BASE_URL=http://localhost:11434/v1
AI_MODEL=qwen2.5vl:7b
```

A local model needs a reasonably powerful machine (16 GB RAM, a GPU helps) and is slower
and less accurate than the cloud options. If it struggles, set `AI_SCREENSHOTS=false`.

You can skip this step if you only use the non-AI parts (the simple runner, reports, etc.).

## 7. Build and start

```bash
npm run build
npm start
```

Open **http://127.0.0.1:4000** and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
On first start the database (`data/aipa.sqlite`) and the administrator are created
automatically.

To reach it from other computers on the network, set `HOST=0.0.0.0` in `.env`.

---

## Optional

- **Development mode (hot reload):** run `npm run dev:backend` and `npm run dev:frontend`
  in two terminals, then open http://localhost:5173.
- **PostgreSQL instead of SQLite:** set `DB_CLIENT=pg` and `DATABASE_URL=postgres://...`
  in `.env`, then `npm run db:migrate`.
- **Run checks:** `npm test`, or `npm run verify` for build + lint + tests.
- **Command-line runner:** `npm run run-tests -- <file> --url <url>`
  (see `docs/SIMPLE_RUNNER.md`).

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `node: command not found` | Reinstall Node.js and open a new terminal. |
| `Executable doesn't exist ... playwright` | Run step 4 again. |
| Server stops with a config error list | Fix the listed values in `.env` (usually missing `APP_MASTER_KEY`/`JWT_SECRET`). |
| `better-sqlite3` install error | Use Node 22 or 24 LTS, delete `node_modules`, run `npm install` again. |
| AI builder says no provider configured | Complete step 6 and restart `npm start`. |
| Ollama connection refused | Start Ollama (`ollama serve`) and check `ollama list` shows the model. |

More detail: `README.md`, `docs/USER_GUIDE.md`, `docs/AI_TEST_BUILDER.md`.
