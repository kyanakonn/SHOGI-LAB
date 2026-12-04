# 公開前・公開後チェックリスト

- [ ] `shogi_lab_engine_project` の中身をGitHubリポジトリのルートへ登録
- [ ] リポジトリに `package.json` / `scripts/copy-engine.mjs` / `index.html` がある
- [ ] VercelまたはNetlifyでNode.js 20以上を使用
- [ ] ビルドログで `YaneuraOu WASM engine copied to ./engine` を確認
- [ ] HTTPSの公開URLを発行
- [ ] レスポンスヘッダーにCOOP `same-origin` がある
- [ ] レスポンスヘッダーにCOEP `require-corp` がある
- [ ] iPad Safariで開き、AIエンジン接続を実行
- [ ] AI解析で `bestmove` が返ることを確認
- [ ] Safariの共有メニューからホーム画面追加を確認（任意）
