  const now = new Date();

  const targetDate = new Date(now.getTime() + 2000 * 24 * 60 * 60 * 1000);

  const timerElement = document.getElementById("timer");

  function updateTimer() {
    const currentTime = new Date().getTime();
    const distance = targetDate - currentTime;

    if (distance <= 0) {
      timerElement.textContent = "Время вышло!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    timerElement.textContent =
      `${days} дн. ${hours} ч. ${minutes} мин. ${seconds} сек.`;
  }

  setInterval(updateTimer, 1000);
  updateTimer();
