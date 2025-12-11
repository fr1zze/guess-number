let secretNumber = Math.floor(Math.random() * 100) + 1

exports.newGame = (req, res) => {
  secretNumber = Math.floor(Math.random() * 100) + 1
  res.json({ message: 'Новая игра начата! Загадано число от 1 до 100.' })
}

exports.guessNumber = (req, res) => {
  const guess = Number(req.query.number)

  if (guess > secretNumber) {
    res.json({ result: 'Меньше' })
  } else if (guess < secretNumber) {
    res.json({ result: 'Больше' })
  } else {
    res.json({ result: 'Угадал!', number: secretNumber })
  }
}
