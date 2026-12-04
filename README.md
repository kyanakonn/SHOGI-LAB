# SHOGI LAB v0.6 — iPad Safari / hosted web edition

## 目的
この版は、iPadのSafariからインターネット上のHTTPS URLでアクセスする構成です。通常の利用時にPCを起動しておく必要はありません。

## 最短の公開手順（Vercel推奨）

### 1. GitHubにプロジェクトを置く
1. ZIPを展開します。
2. `shogi_lab_engine_project` フォルダの**中身**（`index.html`、`package.json`、`vercel.json`、`copy-engine.mjs` など）をGitHubリポジトリの最上位に置きます。親フォルダごと入れ子にしないでください。
3. エンジン本体の `engine/` と `node_modules/` はアップロード不要です。ビルド時に取得・配置されます。
4. エンジンのライセンス表示を含め、公開リポジトリにソースを保持してください。

### 2. Vercelで公開
1. Vercelにログインし、GitHubアカウントを接続します。
2. **Add New → Project** から対象リポジトリをImportします。
3. Root Directoryはプロジェクトファイルがある場所（通常は `./`）にします。
4. Framework Presetは **Other**、Build Commandは `npm run build`、Output Directoryは `.` にします。
5. Deployを実行します。
6. 発行された `https://....vercel.app` のURLをiPadのSafariで開きます。

`vercel.json` に必要なCOOP/COEPレスポンスヘッダーを設定済みです。Node.js 20.xでビルドします。ビルド時にnpmパッケージの `lib/` 内にある実行ファイル一式を `engine/` にコピーします。

## Netlifyを使う場合
1. 同じGitHubリポジトリをNetlifyの **Add new site → Import an existing project** から選びます。
2. Build commandは `npm run build`、Publish directoryは `.` にします。
3. Deployします。
4. `netlify.toml` と `_headers` に必要なヘッダー設定を用意しています。

## iPadでの使い方
1. 公開されたHTTPS URLをSafariで開きます。
2. 画面の「AIエンジン接続」を押します。
3. 接続表示になったら「AI解析」画面で解析を実行します。
4. ホーム画面から起動したい場合はSafariの共有メニューから「ホーム画面に追加」を選びます。

## 技術構成
- UI: HTML / CSS / JavaScript
- エンジン: `@mizarjp/yaneuraou.k-p`（YaneuraOu WASM版）
- 接続: ブラウザ内WebAssembly + USIプロトコル
- 配信: VercelまたはNetlifyの静的ホスティング
- 必須ヘッダー: `Cross-Origin-Opener-Policy: same-origin`、`Cross-Origin-Embedder-Policy: require-corp`
- 設定: ブラウザのlocalStorageに保存（同じブラウザ内）

## 重要な注意
- このプロジェクトをこちらからVercel/GitHubへログインして公開することはできません。アカウント接続とDeploy操作は利用者側で行う必要があります。公開後のURLを共有してもらえれば、ヘッダー・読み込み状況の確認方法を案内できます。
- iPad実機でのエンジン起動テストはまだ完了していません。パッケージの公開READMEが対応ブラウザとして明記しているのはChromeとFirefoxで、Safariは記載されていません。iPad Safariでの動作は保証できないため、接続ボタンで失敗した場合はエラー文を共有してください。公開URLで `crossOriginIsolated` と `SharedArrayBuffer` が有効になること、エンジンWASMが読み込まれることを実機で確認する必要があります。
- 現段階の盤面は見た目のプロトタイプです。合法手生成、成り、持ち駒、王手判定、棋譜との同期、実際の対局進行、各陣営のヒントAIは未実装です。AI解析は初期局面（position startpos）を対象とする接続テスト段階です。接続処理はUSIの `usi` → `usiok`、`isready` → `readyok` を待ってから完了表示します。
- iPadのメモリ制約を考慮してスレッド数は最大2、USI Hashは32MBです。端末やOSによって動作・速度は異なります。
- `@mizarjp/yaneuraou.k-p` はGPLv3系ライセンスのソフトウェアです。公開・再配布時は依存パッケージに含まれるライセンス・著作権表示とGPLの条件を確認し、対応ソースを公開してください。

## PCでローカル確認する場合
Node.js 20以上を用意し、プロジェクトフォルダで `npm install` → `npm run dev` を実行します。
