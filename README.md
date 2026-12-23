# Lemonmath

Step-by-step math lessons for Vietnam's grade 1–12 curriculum, in English (https://lemonmath.com) and Vietnamese (https://lemonmath.com/vi/).

Lessons are Markdown files in `content/en/g10/` and `content/vi/g10/` (one pair per lesson). A small build script (`tools/build.js`, run by GitHub Actions on every push) turns them into plain, fast HTML pages with the math drawn by KaTeX, graphs and geometry diagrams drawn as SVG, a sitemap with hreflang, and a search index.

- Course outline and chapter titles: `data/curriculum.json`
- How to write a lesson: `_templates/WRITING-SPEC.md` and `_templates/lesson-template.md`
- Check lessons: `node tools/check.js <lesson-id>` or `node tools/check.js --all`
- Preview locally (Node.js 20 or newer): `npm ci && npm start`, then open http://localhost:8000
- Hướng dẫn tiếng Việt: [HUONG-DAN.md](HUONG-DAN.md)

## Bilingual question bank — required for every update

The English bank, online worksheets and teacher tools use English translations
from `data/question-bank-english.json`. Question IDs, formulas, numbers and answer
keys stay aligned with the Vietnamese bank. Visitors never call a translation API.

After adding or editing questions:

1. Run `node tools/translate-question-bank.js --refresh --audit` to list missing translations.
2. Set `GEMINI_API_KEY` in the environment, then run `node tools/translate-question-bank.js --refresh`.
   This explicit command sends question text to Gemini and may incur API charges.
   It saves progress; never write or commit the API key.
3. Review new translations, then run `node --test tools/test/question-bank-english.test.js`
   and `node tools/audit-question-bank-english.js`.
4. Commit the source questions and translation dictionary together, then deploy.

Both the build and deployment workflow reject missing or stale translations.
The audit also rejects altered formulas, numeric values and answer keys. A failed
check stops publication and leaves the live version unchanged. Original downloadable
PDF/Word source documents retain their original language.

## Adaptive practice

Open `/vi/insight/` or `/insight/` in the local preview. The built-in question bank handles adaptive practice, grading and review reminders on the current device. Hints come step by step from the worked solution (`assets/tools/hint-steps.js`), or from `data/hints/` where they have been written by hand together with a note on each wrong option (`tools/authored-hints.js`); only grades 6–12 can ask AI, for questions without such steps and for feedback on a wrong answer. For GPT-6.2 Astra hints and feedback, set `OPENAI_API_KEY` as a Cloudflare Worker secret on `lemonmath-api` and deploy the updated Worker. For local Worker testing, build with `API_URL` pointing at the dev Worker and set `ALLOW_LOCALHOST=1` on that Worker. Run `node --test tools/test/insight.test.js` to check practice selection, grading and the AI request format.
