const { v4: uuidv4 } = require('uuid')

class GameStore {
  constructor () {
    this.games = new Map()
  }

  createGame ({ min = 1, max = 100, maxAttempts = 10 } = {}) {
    const id = uuidv4()
    const secret = this._random(min, max)

    const game = {
      id,
      min,
      max,
      secret,
      attempts: [],
      maxAttempts,
      finished: false,
      wins: false,
      createdAt: new Date().toISOString()
    }

    this.games.set(id, game)
    return game
  }

  getGame (id) {
    return this.games.get(id) || null
  }

  listGames () {
    return [...this.games.values()]
  }

  deleteGame (id) {
    return this.games.delete(id)
  }

  makeGuess (id, guess) {
    const game = this.getGame(id)
    if (!game) return { error: 'Game not found' }
    if (game.finished) return { error: 'Игра уже завершена', game }

    const num = Number(guess)
    if (!Number.isFinite(num)) return { error: 'Некорректное число' }

    let res
    if (num === game.secret) {
      res = 'correct'
      game.finished = true
      game.wins = true
    } else if (num < game.secret) {
      res = 'too low'
    } else {
      res = 'too high'
    }

    game.attempts.push({
      guess: num,
      result: res,
      time: new Date().toISOString()
    })

    if (game.attempts.length >= game.maxAttempts && !game.wins) {
      game.finished = true
    }

    return { result: res, game }
  }

  _random (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }
}

module.exports = new GameStore()
