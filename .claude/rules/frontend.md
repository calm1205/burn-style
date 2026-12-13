# フロントエンド規約

## oxlint / oxfmt
- oxfmt: スペース・ダブルクォート・セミコロンなし (ASI 保護用に自動挿入のみ)・import 自動ソート

## vanilla-extract
- コンポーネント隣の `*.css.ts` に `style` を書く
- 色・文字サイズ・太さ・余白は `shared/ui/theme.css.ts` の `vars`。ブレークポイントは `media`（`@media` には CSS 変数を使えない）。暗色は `.dark &`
- Vite プラグイン `@vanilla-extract/vite-plugin`

## ディレクトリ（FSD）
上から `app` → `pages` → `entities` → `shared`。下の層だけを import する。同じ層のスライス同士は import しない。外からスライスを使うときはその `index.ts` だけ。

`features` と `widgets` は置かない。画面ごとの操作と部品は、その `pages` スライスの `model` と `ui` に置く。

- `app` — 起動、ルーターが載るシェル、ナビ
- `pages` — `auth`、`expense`、`expense-recurring`、`category`、`setting`
- `entities` — `category`、`expense`、`user`。業務の型と、画面をまたぐ部品
- `shared` — `api`、`config`、`ui`。業務を知らないもの

入口は `main.tsx`、`router.tsx`、`index.css`。`npm run lint` に Steiger が含まれる。
