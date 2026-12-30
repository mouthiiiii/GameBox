import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postUpdatePlayer = (params) => {
    // 更新玩家資料
    return apiClient.post('/update_player', null, { params })
}

export const postCheckEmail = (params) => {
    // 檢查 email
    return apiClient.post('/check_email', null, { params })
}

export const postCheckPlayerID = (params) => {
    // 檢查 playerID
    return apiClient.post('/check_playerID', null, { params })
}

export const postGetScoreboard = (params) => {
    // 撈取排行榜
    return apiClient.post('/get_scoreboard', null, { params })
}