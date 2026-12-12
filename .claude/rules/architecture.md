# レイヤー

backend は `backend/src/` の4ディレクトリで分ける。ドメインモデルは SQLAlchemy の永続化モデルであり、別のエンティティ層は無い。

| 層             | パス              | 役割                                                           |
| -------------- | ----------------- | -------------------------------------------------------------- |
| domain         | `domain/`         | テーブル対応のモデル、列挙、`VibeFields` とカラム3本の読み書き |
| infrastructure | `infrastructure/` | `Session` の生成と、モデルを受け取る関数型リポジトリ           |
| service        | `service/`        | 複数リポジトリや日付規則にまたがる処理。JWT の発行・検証       |
| presentation   | `presentation/`   | FastAPI ルータ、Pydantic スキーマ、認証依存、ミドルウェア      |

`config.py` と `logger.py` は層の外に置き、どの層から使ってもよい。

## 依存

- domain は他の層を import しない
- infrastructure は domain だけを import する
- service は domain と infrastructure を import する。API 入出力の変換が必要なときは `presentation.schema` も import する。`presentation.api` は import しない
- presentation は domain、infrastructure、service を import する
- ルータにクエリを書かない。取得・保存はリポジトリ関数へ置く
- 一覧や単一取得はルータがリポジトリを直接呼ぶ。複数更新や定期支出の日付計算は service に置く
- HTTP のステータスと 404 変換は presentation（`get_or_404`、ルータ）に置く
- スキーマは domain モデルから API 形へ変換する。domain はスキーマを知らない

## 新しい処理の置き場所

- カラムと制約だけ増えるなら domain のモデル
- 1モデルの読み書きなら infrastructure のリポジトリ
- トランザクションが複数リポジトリにまたがる、または発生日計算があるなら service
- パス、リクエスト、レスポンス、認証なら presentation
