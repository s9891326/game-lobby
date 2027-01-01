// 大廳的遊戲清單。加一款新遊戲：在這裡加一筆，再放 covers/<id>.webp（640×480）
// 和 art/cabinet-<id>.svg（機台造型，規格在 docs/ART.md）。
// url 用相對路徑，指到同一個 GitHub Pages 帳號底下的其他 repo；別的網站就寫完整網址。
export const games = [
  { id: 'shu-fu-duo-le', name: '舒服多了', url: '../shu-fu-duo-le/', color: '#1F7A55',
    about: '洗車、剝蝦到砲台，184\u00a0款小遊戲。', players: '1 人' },
  { id: 'night-market-rumble', name: '夜市大亂鬥', url: '../night-market-rumble/', color: '#D5432F',
    about: '小吃高手搶攤位，闖關、互打、不打烊。', players: '1–6 人連線' },
  { id: 'pao-tang-juan-juan', name: '刨糖捲捲', url: '../pao-tang-juan-juan/', color: '#7650B0',
    about: '顧花生捲冰淇淋攤，推著攤車全台巡迴。', players: '1–6 人連線' },
  { id: 'penguin-star', name: '企鵝之星', url: '../penguin_star/', color: '#1F63B5',
    about: '企鵝警長甩套索，收服敵人、接懸賞。', players: '1 人' },
  { id: 'bu-he-bu-san', name: '不合不散', url: '../bu-he-bu-san/', color: '#B81F4B',
    about: '全桌偷偷作答，答案一樣才上菜，16\u00a0包題目。', players: '2–12 人連線' },
  { id: 'ban-zhuo-da-zuo-zhan', name: '辦桌大作戰', url: '../ban-zhuo-da-zuo-zhan/', color: '#C22531',
    about: '切菜下鍋端上桌，停電淹水也要出菜。', players: '1–4 人連線' },
  { id: 'mo-ban-gong-che', name: '末班公車', url: '../mo-ban-gong-che/', color: '#35584A',
    about: '開門之前，先看他有沒有影子。', players: '1 人' },
  { id: 'swordspire', name: '劍塔紀元', url: '../swordspire/', color: '#8A5410',
    about: '挑把武器上塔，三層三百關往上打。', players: '1–6 人連線' },
];
