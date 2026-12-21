# 12/22 再実行による裏付け（tomomi-2 trust-audit C3 対応）
環境: Python 3.9.6 / SQLite 3.51.0 / 2026-12-22
- /knowledge/sql-injection/ : 掲載コードを python3 -I で再実行 → 掲載出力と完全一致
- /knowledge/python-oop/ : 掲載コード11本を再実行 → 10本完全一致、S8 はオブジェクトのメモリ番地(0x…)のみ相違（実行ごとに変わる値）
- /knowledge/sql-basics/ : 既存ログ research/sql-basics-run-20261126.txt

## sql-injection 再実行出力
連結 aaa111 → 1 件 [(1, 'user1')]
    SELECT id, login FROM users WHERE login = 'user1' AND pass = 'aaa111'
連結 ' OR '1'='1 → 3 件 [(1, 'user1'), (2, 'user2'), (3, 'user3')]
    SELECT id, login FROM users WHERE login = 'user1' AND pass = '' OR '1'='1'
プレースホルダ aaa111 → 1 件 [(1, 'user1')]
    SELECT id, login FROM users WHERE login = ? AND pass = ?
プレースホルダ ' OR '1'='1 → 0 件 []
    SELECT id, login FROM users WHERE login = ? AND pass = ?