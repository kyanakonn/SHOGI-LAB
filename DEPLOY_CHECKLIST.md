# SHOGI LAB v0.7 engine connection update checklist

- [ ] GitHub repository root contains `index.html`, `package.json`, `copy-engine.mjs`, `vercel.json`, and `_headers`.
- [ ] Vercel Root Directory points to that directory.
- [ ] Vercel Node.js runtime is 20.x (also pinned by package.json engines).
- [ ] Build command: `npm run build`; Output Directory: `.`.
- [ ] Build log shows `YaneuraOu runtime copied to ./engine`.
- [ ] Deployment response includes COOP `same-origin` and COEP `require-corp`.
- [ ] Open the HTTPS site and press `AIエンジン接続`.
- [ ] Badge changes to `やねうら王 接続済み` only after both `usiok` and `readyok` are received.
- [ ] Press `現在局面をAI解析`; current supported test position is the standard starting position.

## Known limitation

The YaneuraOu WASM package README lists Chrome and Firefox as supported browsers; Safari is not listed. iPad Safari compatibility therefore remains unverified. Board move legality, promotion, drops, hands, kifu synchronization, and position-to-SFEN conversion are not yet implemented in this version.
