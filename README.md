# 中村建設株式会社 コーポレートサイト【DEMO】

> **このサイトは架空の企業を想定したデモ（DEMO）です。**
> 社名・所在地・電話番号・代表者・施工実績・ニュース・社員紹介などはすべて架空の情報であり、
> 実在する同名の企業・団体・人物とは一切関係ありません。
> 検索エンジンにはインデックスされない設定（noindex / nofollow）になっています。

テーマ：**BUILDING THE FUTURE. 未来を、建設する。**

## 技術構成

- Next.js 16（App Router / Turbopack / Cache Components）
- React 19 / TypeScript
- Tailwind CSS v4
- フォント
  - Archivo（欧文）：`src/app/fonts/` に同梱し `next/font/local` で配信（SIL Open Font License）
  - Zen Kaku Gothic New（和文・見出しのみ）：Google Fonts から初回描画後に読み込み（描画をブロックしない・ビルド時にネットワーク不要）
  - 本文（和文）：システムフォント（ヒラギノ角ゴ／游ゴシック／Noto Sans JP など）

## セットアップ

Node.js 20.9 以上が必要です。

```bash
npm install
npm run dev     # 開発サーバー http://localhost:3000
npm run build   # 本番ビルド
npm run start   # 本番サーバー
npm run lint    # ESLint
npm run typecheck  # 型チェック（ルートの型を生成してから tsc を実行）
```

## 環境変数（任意）

| 変数 | 内容 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 公開 URL（canonical・OGP・サイトマップに使用）。未設定時は Vercel の本番ドメイン、なければ `http://localhost:3000` |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` で検索エンジンへの登録を許可。**DEMO のため既定は拒否**（noindex・robots.txt で全拒否） |

## ページ構成

| パス | 内容 |
| --- | --- |
| `/` | トップページ |
| `/about` | 企業情報（企業理念・代表メッセージ・会社概要・沿革・経営方針） |
| `/business` | 事業内容（建築・土木・施工管理・リニューアル） |
| `/projects` , `/projects/[slug]` | 施工実績一覧・詳細 |
| `/technology` | 技術・品質（技術力・品質管理・安全管理・技術開発・DX） |
| `/sustainability` | サステナビリティ |
| `/news` , `/news/[id]` | ニュース一覧・詳細 |
| `/recruit` | 採用情報 |
| `/contact` | お問い合わせ（DEMO：送信は行いません） |

## ディレクトリ構成

```
src/
  app/            ページ（App Router）
  components/
    home/         トップページの各セクション
    layout/       ヘッダー・フッター・ロゴ
    ui/           共通 UI（見出しアニメーション、下層ページの枠組みなど）
    projects/ news/ contact/   各ページ専用コンポーネント
  data/           会社情報・ナビゲーション・実績・ニュース・採用のデータ（将来 CMS に置き換え可能）
public/
  images/         写真素材
```

コンテンツは `src/data/*.ts` に集約しているため、ヘッドレス CMS（microCMS、Contentful など）へ移行する際は
このデータ取得部分を差し替えるだけで済む構成です。

## 動画素材

`public/movies/nakamura-reel.mp4`（縦型 1080×1920・15秒・音声なし）をトップページの Brand Message に配置しています。
画面内に入ったときだけ読み込み・ループ再生し、一時停止ボタンを備え、「視差効果を減らす」設定の環境では自動再生しません。
元データは `movies/NAKAMURA_reel_15s.mp4` です。

## 写真素材

`public/images/` の写真は [Unsplash](https://unsplash.com/) から取得したもので、
[Unsplash License](https://unsplash.com/license) に基づき使用しています。
写真に写っている建物・現場は中村建設（架空）の実績ではありません。

## ライセンス

デモ用途のサンプルです。写真素材の権利は各撮影者に帰属します。
