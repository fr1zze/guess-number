module.exports = (req, res, next) => {
  const num = Number(req.query.number)

  if (!num) {
    return res.status(400).json({ error: 'Параметр ?number обязателен' })
  }

  next()
}
