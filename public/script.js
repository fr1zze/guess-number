function newGame () {
  fetch('/api/new')
    .then(res => res.json())
    .then(data => {
      const resultEl = document.getElementById('result')
      resultEl.innerText = data.message
      resultEl.className = 'result'
    })
}

function guess () {
  const n = document.getElementById('num').value

  fetch(`/api/guess?number=${n}`)
    .then(res => res.json())
    .then(data => {
      const resultEl = document.getElementById('result')
      resultEl.innerText = data.result

      // Подсветка цвета
      resultEl.className = 'result'
      if (data.result === 'Угадал!') {
        resultEl.classList.add('success')
      } else {
        resultEl.classList.add('error')
      }
    })
}
