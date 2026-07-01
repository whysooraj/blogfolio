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

  function initClock() {
    updateClock();
    setInterval(updateClock, 1000);
  }

  function initDesktop() {
    const desktop = document.getElementById("mini-desktop");
    if (!desktop) return;

    const windows = desktop.querySelectorAll(".desktop-window");
    const icons = desktop.querySelectorAll(".desktop-icon");
    const closeButtons = desktop.querySelectorAll(".close-btn");
    const taskbarTime = document.getElementById("taskbar-time");
    let maxZIndex = 10;

    // Start clock in taskbar
    function updateTaskbarClock() {
      if (!taskbarTime) return;
      const options = { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false };
      taskbarTime.textContent = new Date().toLocaleTimeString("en-IN", options);
    }
    updateTaskbarClock();
    setInterval(updateTaskbarClock, 1000);

    // Open window on icon click
    icons.forEach(icon => {
      icon.addEventListener("click", () => {
        const winId = icon.getAttribute("data-window");
        const win = document.getElementById(winId);
        if (win) {
          win.style.display = "flex";
          maxZIndex++;
          win.style.zIndex = maxZIndex;
        }
      });
    });

    // Close window
    closeButtons.forEach(btn => {
      btn.addEventListener("click", (e) => {
        const win = e.target.closest(".desktop-window");
        if (win) {
          win.style.display = "none";
        }
      });
    });

    // Focus window on click
    windows.forEach(win => {
      win.addEventListener("mousedown", () => {
        maxZIndex++;
        win.style.zIndex = maxZIndex;
      });
      win.addEventListener("touchstart", () => {
        maxZIndex++;
        win.style.zIndex = maxZIndex;
      });
    });

    // Draggable logic
    windows.forEach(win => {
      const titlebar = win.querySelector(".window-titlebar");
      if (!titlebar) return;

      titlebar.addEventListener("mousedown", dragStart);
      titlebar.addEventListener("touchstart", dragStart, { passive: false });

      let active = false;
      let currentX;
      let currentY;
      let initialX;
      let initialY;
      let xOffset = 0;
      let yOffset = 0;

      function dragStart(e) {
        if (e.target.closest(".window-controls")) return; 
        
        maxZIndex++;
        win.style.zIndex = maxZIndex;

        let clientX = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
        let clientY = e.type === "touchstart" ? e.touches[0].clientY : e.clientY;

        const style = window.getComputedStyle(win);
        xOffset = parseInt(style.left, 10) || 0;
        yOffset = parseInt(style.top, 10) || 0;

        initialX = clientX - xOffset;
        initialY = clientY - yOffset;

        active = true;
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", dragEnd);
        document.addEventListener("touchmove", drag, { passive: false });
        document.addEventListener("touchend", dragEnd);
      }

      function drag(e) {
        if (!active) return;
        e.preventDefault();

        let clientX = e.type === "touchmove" ? e.touches[0].clientX : e.clientX;
        let clientY = e.type === "touchmove" ? e.touches[0].clientY : e.clientY;

        currentX = clientX - initialX;
        currentY = clientY - initialY;

        const desktopWidth = desktop.clientWidth;
        const desktopHeight = desktop.clientHeight;
        const winWidth = win.clientWidth;
        const winHeight = win.clientHeight;

        currentX = Math.max(0, Math.min(currentX, desktopWidth - winWidth));
        currentY = Math.max(0, Math.min(currentY, desktopHeight - winHeight - 28)); 

        win.style.left = currentX + "px";
        win.style.top = currentY + "px";
      }

      function dragEnd() {
        active = false;
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", dragEnd);
        document.removeEventListener("touchmove", drag);
        document.removeEventListener("touchend", dragEnd);
      }
    });

    // Quantum Simulator Widget Logic
    const btnMeasure = document.getElementById("btn-measure");
    const btnReset = document.getElementById("btn-reset");
    const qubitState = document.getElementById("qubit-state");
    const measureResult = document.getElementById("measure-result");

    if (btnMeasure && btnReset && qubitState && measureResult) {
      btnMeasure.addEventListener("click", () => {
        const val = Math.random() > 0.5 ? "1" : "0";
        qubitState.textContent = `|ψ⟩ = |${val}⟩`;
        measureResult.textContent = `Measured Qubit: State collapsed to |${val}⟩`;
      });

      btnReset.addEventListener("click", () => {
        qubitState.textContent = "|ψ⟩ = 1/√2(|0⟩ + |1⟩)";
        measureResult.textContent = "Qubit reset to superposition state.";
      });
    }

    // Quantum Clicker Logic
    const btnCohere = document.getElementById("btn-cohere");
    const coherenceScore = document.getElementById("coherence-score");
    const cohereStatus = document.getElementById("cohere-status");
    let score = 0;

    if (btnCohere && coherenceScore && cohereStatus) {
      btnCohere.addEventListener("click", () => {
        score = Math.min(100, score + 10);
        coherenceScore.textContent = score;
        if (score >= 100) {
          cohereStatus.textContent = "Quantum Supremacy achieved!";
          cohereStatus.style.color = "#008000";
        } else {
          cohereStatus.textContent = "Increasing coherence...";
        }
      });

      setInterval(() => {
        score = Math.max(0, score - 2);
        coherenceScore.textContent = score;
        if (score < 100) {
          cohereStatus.textContent = "Laser cooling needed. Pulse laser!";
          cohereStatus.style.color = "";
        }
      }, 1000);
    }
  }

  function initScrollIndicator() {
    const indicator = document.querySelector(".scroll-indicator");
    if (!indicator) return;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 80) {
        indicator.classList.add("hidden");
      } else {
        indicator.classList.remove("hidden");
      }
    });
  }

  function initAll() {
    initClock();
    initDesktop();
    initScrollIndicator();
  }

  if (document.readyState !== "loading") {
    initAll();
  } else {
    document.addEventListener("DOMContentLoaded", initAll);
  }
})();
