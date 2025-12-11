let currentGameId = null

function newGame () {
  fetch('/api/game', { method: 'POST' })
    .then(res => res.json())
    .then(data => {
      currentGameId = data.gameId
      const resultEl = document.getElementById('result')
      resultEl.innerText = `Игра создана! ID: ${currentGameId}`
      resultEl.className = 'result'
    })
}

function guess () {
  const n = document.getElementById('num').value
  if (!currentGameId) return alert('Создайте игру сначала')

  fetch(`/api/game/${currentGameId}/guess?number=${n}`)
    .then(res => res.json())
    .then(data => {
      const resultEl = document.getElementById('result')
      resultEl.innerText = data.result || data.error
      resultEl.className = 'result'
      if (data.result === 'Угадал!') resultEl.classList.add('success')
      else resultEl.classList.add('error')
    })
}

function reset () {
  if (!currentGameId) return alert('Создайте игру сначала')
  fetch(`/api/game/${currentGameId}/reset`, { method: 'PUT' })
    .then(res => res.json())
    .then(data => {
      const resultEl = document.getElementById('result')
      resultEl.innerText = data.message
      resultEl.className = 'result'
    })
}

function del () {
  if (!currentGameId) return alert('Создайте игру сначала')
  fetch(`/api/game/${currentGameId}`, { method: 'DELETE' })
    .then(res => res.json())
    .then(data => {
      const resultEl = document.getElementById('result')
      resultEl.innerText = data.message
      resultEl.className = 'result'
      currentGameId = null
    })
}
