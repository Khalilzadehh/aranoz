  const now = new Date();

  const targetDate = new Date(now.getTime() + 2000 * 24 * 60 * 60 * 1000);

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = `${days} дн`;
    document.getElementById("hours").textContent = `${hours} ч`;
    document.getElementById("minutes").textContent = `${minutes} мин`;
    document.getElementById("seconds").textContent = `${seconds} сек`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
