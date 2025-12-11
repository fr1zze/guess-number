const GameStore = require('../models/gameStore')

exports.createGame = (req, res) => {
  const game = GameStore.createGame()
  res.status(201).json({ message: 'Игра создана', gameId: game.id })
}

exports.guessNumber = (req, res) => {
  const { id } = req.params
  const game = GameStore.getGame(id)
  if (!game) return res.status(404).json({ error: 'Игра не найдена' })

  const guess = Number(req.query.number)
  if (!guess) return res.status(400).json({ error: 'Укажите ?number' })

  if (guess > game.secret) res.json({ result: 'Меньше' })
  else if (guess < game.secret) res.json({ result: 'Больше' })
  else res.json({ result: 'Угадал!', number: game.secret })
}

exports.resetGame = (req, res) => {
  const { id } = req.params
  const game = GameStore.resetGame(id)
  if (!game) return res.status(404).json({ error: 'Игра не найдена' })
  res.json({ message: 'Игра сброшена' })
}

exports.deleteGame = (req, res) => {
  const { id } = req.params
  const deleted = GameStore.deleteGame(id)
  if (!deleted) return res.status(404).json({ error: 'Игра не найдена' })
  res.json({ message: 'Игра удалена' })
}
