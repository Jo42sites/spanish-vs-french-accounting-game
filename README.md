# Ledger Duel · Spain vs France

A trilingual (English / Español / Français) browser game about the real differences
between the Spanish **PGC** (Plan General de Contabilidad) and the French **PCG**
(Plan Comptable Général).

## Play online

**https://jo42sites.github.io/spanish-vs-french-accounting-game/**

Or open **`ledger-duel.html`** locally — it is a single self-contained file with no dependencies.
It works offline in any modern browser.

For the modular source, open **`index.html`** (it loads `styles.css`, `content.js`
and `game.js`).

If you prefer a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## What is inside

- **Challenge** — 12 files, 3 lives, 20 seconds per question, streak multiplier,
  boss question and three power-ups (50/50, mentor hint, timer freeze).
- **Practice** — all 36 questions with no timer and no lives, for studying.
- **Codex** — 18 searchable comparison cards covering accounts, statements,
  provisions, VAT, vocabulary and number traps; printable.

## Controls

| Key | Action |
| --- | --- |
| `1`–`4` | Answer |
| `H` | Mentor hint |
| `F` | Freeze the timer (+8s) |
| `X` | 50/50 |
| `Enter` / `Space` | Next file |
| `Esc` | Close a dialog |

Language can be switched at any time from the top bar. Best score and language
are stored in the browser when `localStorage` is available.

## Editorial note

This is an educational game. It is based on Spain's PGC 2007 and France's PCG
2014 and is not tax, legal or accounting advice. Rules, rates and filing
requirements can change; always check the current official sources for a real
engagement.
