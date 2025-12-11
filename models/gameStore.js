// models/gameStore.js
const { v4: uuidv4 } = require('uuid')

class GameStore {
  constructor () {
    this.games = new Map() // ключ: id, значение: объект игры
  }

  createGame () {
    const id = uuidv4()
    const secret = Math.floor(Math.random() * 100) + 1
    const game = { id, secret }
    this.games.set(id, game)
    return game
  }

  getGame (id) {
    return this.games.get(id) || null
  }

  deleteGame (id) {
    return this.games.delete(id)
  }

  resetGame (id) {
    const game = this.getGame(id)
    if (!game) return null
    game.secret = Math.floor(Math.random() * 100) + 1
    return game
  }
}

module.exports = new GameStore()
