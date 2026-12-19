// 展示模式（VITE_DEMO=true）專用：攔截所有 axios 請求，改用瀏覽器 localStorage 模擬排行榜後端，
// 讓遊戲可以在 GitHub Pages 上獨立遊玩，不會連到任何真實後端。
// 一般開發與正式建置不會啟用，原本的行為完全不變。
import axios from 'axios'

const KEY = 'gamebox-demo-db'
const SEED = [
  { playerID: '下樓大師', email: 'demo1@example.com', score: 128 },
  { playerID: 'Stair King', email: 'demo2@example.com', score: 97 },
  { playerID: '小跳跳', email: 'demo3@example.com', score: 76 },
  { playerID: 'Breeze', email: 'demo4@example.com', score: 54 },
  { playerID: '路過的', email: 'demo5@example.com', score: 31 },
]

function load() {
  try {
    const db = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(db?.players)) return db
  } catch {}
  return { players: SEED.map((p) => ({ ...p })) }
}
const save = (db) => localStorage.setItem(KEY, JSON.stringify(db))

const handlers = {
  // 回傳該 email 已註冊的 playerID，新 email 回傳 'new_email_add'
  '/check_email': ({ email }) => load().players.find((p) => p.email === email)?.playerID || 'new_email_add',

  // playerID 可以用 → true；已被使用 → false
  '/check_playerID': ({ playerID }) => !load().players.some((p) => p.playerID === playerID),

  // 新增或更新玩家，保留最高分
  '/update_player': ({ email, playerID, score }) => {
    const db = load()
    const s = Number(score) || 0
    const p = db.players.find((x) => x.playerID === playerID)
    if (p) p.score = Math.max(p.score, s)
    else db.players.push({ playerID, email, score: s })
    save(db)
    return 'ok'
  },

  // 前 10 名；目前玩家標 mark，不在前 10 名時附在最後
  '/get_scoreboard': ({ playerID }) => {
    const ranked = load()
      .players.slice()
      .sort((a, b) => b.score - a.score)
      .map((p, i) => ({ playerID: p.playerID, score: p.score, rank: i + 1, site: 'NO', mark: p.playerID === playerID }))
    const top = ranked.slice(0, 10)
    const me = ranked.find((p) => p.mark)
    if (me && me.rank > 10) top.push(me)
    return top
  },
}

if (import.meta.env.VITE_DEMO === 'true') {
  axios.defaults.adapter = async (config) => {
    await new Promise((r) => setTimeout(r, 200))
    const path = Object.keys(handlers).find((k) => (config.url || '').endsWith(k))
    const data = path ? handlers[path](config.params || {}) : {}
    console.info('[demo] 假資料回應', config.url, data)
    return { data, status: 200, statusText: 'OK', headers: {}, config, request: {} }
  }
}
