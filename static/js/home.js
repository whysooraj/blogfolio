(function() {
  function updateClock() {
    const clock = document.getElementById("clock");
    if (!clock) return;
    const options = {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    };
    const localTime = new Date().toLocaleTimeString("en-IN", options);
    clock.textContent = localTime;
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateClock();
    setInterval(updateClock, 1000);
  });
})();
