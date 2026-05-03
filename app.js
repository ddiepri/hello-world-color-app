const helloText = document.getElementById('helloText');
const greenBtn = document.getElementById('greenBtn');
const orangeBtn = document.getElementById('orangeBtn');
const statusText = document.getElementById('status');

function changeTextColor(color) {
  const allowedColors = ['green', 'orange'];

  if (!allowedColors.includes(color)) {
    return;
  }

  helloText.style.color = color;
  helloText.classList.add('changed');

  setTimeout(() => {
    helloText.classList.remove('changed');
  }, 200);
}

greenBtn.addEventListener('click', () => changeTextColor('green'));
orangeBtn.addEventListener('click', () => changeTextColor('orange'));

async function loadMessageFromBackend() {
  try {
    const response = await fetch('/api/message');

    if (!response.ok) {
      throw new Error('Backend response error');
    }

    const data = await response.json();
    helloText.textContent = data.message;
    statusText.textContent = 'Backend: подключен успешно';
  } catch (error) {
    statusText.textContent = 'Backend: недоступен, используется текст по умолчанию';
  }
}

loadMessageFromBackend();
