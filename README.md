# 遊戲大廳

把做過的網頁遊戲放在同一個入口，點一台就跳過去玩。

**線上：https://s9891326.github.io/game-lobby/**

純靜態網頁，沒有建置步驟，推到 `main` 就上線。

大廳只放入口，遊戲本身仍在各自的 repo。遊戲更新後大廳不用重新部署，存檔也沿用原本的。

## 加一款遊戲

1. 在 `games.js` 加一筆（名稱、網址、名牌字色、一句介紹、人數）。
2. 放一張 `covers/<id>.webp`，640×480。
3. 畫一台 `art/cabinet-<id>.svg`，尺寸與留空位置照 [docs/ART.md](docs/ART.md)。

## 本機看

    python -m http.server 8150

遊戲連結是 `../<repo>/` 這種相對路徑，要在上一層資料夾開伺服器，再開 `http://localhost:8150/game-lobby/`，連結才點得通。企鵝之星不在同一層，本機點不到，線上正常。
