document.addEventListener("DOMContentLoaded", () => {
  console.log("Mode Gaming Actif : Initialisation du système...");

  function updateClock() {
    const now = new Date();
    const clockEl = document.getElementById("widget-clock");
    const dateEl = document.getElementById("widget-date");

    if (clockEl) clockEl.textContent = now.toLocaleTimeString("fr-FR");
    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString("fr-FR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
  }
  setInterval(updateClock, 1000);
  updateClock();

  const modal = document.getElementById("app-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function showModal(title, contentHtml) {
    if (!modal) return;
    modalTitle.innerHTML = title;
    modalBody.innerHTML = contentHtml;
    modal.classList.remove("hidden");
  }

  function closeModal() {
    if (modal) modal.classList.add("hidden");
  }

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const virtualFileSystem = {
    Favoris: [
      { name: "Jeux_Favoris", icon: "🎮", type: "folder" },
      { name: "Wallpaper_4K.png", icon: "🖼️", type: "file", size: "8.5 Mo" },
    ],
    Jeux_Favoris: [
      { name: "Cyberpunk_2077.exe", icon: "⚡", type: "file", size: "70 Go" },
      { name: "Forza_Horizon_5.exe", icon: "🏎️", type: "file", size: "110 Go" },
    ],
    Téléchargements: [
      {
        name: "Driver_GPU_Update.exe",
        icon: "⚙️",
        type: "file",
        size: "650 Mo",
      },
      { name: "Discord_Setup.exe", icon: "💬", type: "file", size: "85 Mo" },
    ],
    Documents: [
      { name: "Projet_2026.docx", icon: "📄", type: "file", size: "2.4 Mo" },
      { name: "Factures", icon: "📁", type: "folder" },
    ],
    Factures: [
      { name: "Facture_EDF.pdf", icon: "📄", type: "file", size: "150 Ko" },
    ],
    Images: [
      { name: "Erazer_Setup.jpg", icon: "🖼️", type: "file", size: "4.5 Mo" },
    ],
    Vidéos: [
      { name: "Clipping_Apex.mp4", icon: "🎬", type: "file", size: "145 Mo" },
    ],
    Musique: [
      { name: "Synthwave_Mix.mp3", icon: "🎵", type: "file", size: "12.2 Mo" },
    ],
    "Rapport.pdf": [
      { name: "Rapport.pdf", icon: "📄", type: "file", size: "1.8 Mo" },
    ],
  };

  function openFolder(folderName, contents) {
    if (!contents) {
      contents = virtualFileSystem[folderName] || [];
    }

    let html = `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); gap: 12px;">`;

    if (contents.length === 0) {
      html = `<p style="opacity: 0.6; text-align: center;">Ce dossier est vide.</p>`;
    } else {
      contents.forEach((item) => {
        html += `
          <div class="file-item" data-type="${item.type}" data-name="${item.name}" style="background: rgba(0, 210, 255, 0.05); border: 1px solid rgba(0, 210, 255, 0.2); padding: 12px; border-radius: 8px; text-align: center; cursor: pointer; transition: all 0.2s;">
            <div style="font-size: 30px; margin-bottom: 6px;">${item.icon}</div>
            <div style="font-size: 12px; font-weight: 500; word-break: break-word; color: #fff;">${item.name}</div>
            ${item.size ? `<div style="font-size: 10px; color: #00d2ff; margin-top: 4px;">${item.size}</div>` : ""}
          </div>
        `;
      });
      html += `</div>`;
    }

    showModal(`⚡ Dossier : ${folderName}`, html);

    modalBody.querySelectorAll(".file-item").forEach((el) => {
      el.addEventListener("click", () => {
        const name = el.getAttribute("data-name");
        const type = el.getAttribute("data-type");
        if (type === "folder") {
          openFolder(name);
        } else {
          showModal(
            `🚀 Lancement`,
            `<div style="text-align: center; padding: 20px;"><p style="color: #00d2ff; font-weight: bold;">Initialisation du processus : ${name}...</p></div>`,
          );
          setTimeout(closeModal, 1500);
        }
      });
    });
  }

  document.querySelectorAll(".sidebar-left .file-card").forEach((card) => {
    card.addEventListener("click", () => {
      const nameEl = card.querySelector(".name");
      if (nameEl) openFolder(nameEl.textContent.trim());
    });
  });

  const weatherData = {
    Frameries: {
      temp: "22°C",
      status: "Ensoleillé",
      icon: "☀️",
      humidity: "45%",
      wind: "14 km/h",
      forecast: [
        { day: "Dem", icon: "🌤️", temp: "21°C" },
        { day: "Mar", icon: "🌧️", temp: "17°C" },
        { day: "Mer", icon: "⛅", temp: "19°C" },
      ],
    },
    Bruxelles: {
      temp: "19°C",
      status: "Nuageux",
      icon: "☁️",
      humidity: "60%",
      wind: "20 km/h",
      forecast: [
        { day: "Dem", icon: "🌧️", temp: "16°C" },
        { day: "Mar", icon: "🌧️", temp: "15°C" },
        { day: "Mer", icon: "🌤️", temp: "18°C" },
      ],
    },
    Paris: {
      temp: "24°C",
      status: "Ciel dégagé",
      icon: "☀️",
      humidity: "40%",
      wind: "10 km/h",
      forecast: [
        { day: "Dem", icon: "☀️", temp: "25°C" },
        { day: "Mar", icon: "🌤️", temp: "23°C" },
        { day: "Mer", icon: "🌩️", temp: "20°C" },
      ],
    },
    Mons: {
      temp: "21°C",
      status: "Éclaircies",
      icon: "⛅",
      humidity: "50%",
      wind: "16 km/h",
      forecast: [
        { day: "Dem", icon: "🌤️", temp: "20°C" },
        { day: "Mar", icon: "🌧️", temp: "16°C" },
        { day: "Mer", icon: "⛅", temp: "18°C" },
      ],
    },
  };

  function renderWeather(cityName) {
    const data = weatherData[cityName];
    if (!data) return;
    document.getElementById("weather-city").textContent = cityName;
    document.getElementById("weather-temp").textContent = data.temp;
    document.getElementById("weather-status").textContent = data.status;
    document.getElementById("weather-icon").textContent = data.icon;
    document.getElementById("weather-humidity").textContent = data.humidity;
    document.getElementById("weather-wind").textContent = data.wind;

    const forecastContainer = document.getElementById("weather-forecast");
    if (forecastContainer) {
      forecastContainer.innerHTML = data.forecast
        .map(
          (item) => `
        <div class="forecast-day">
          <div class="day-name">${item.day}</div>
          <div class="day-icon">${item.icon}</div>
          <div class="day-temp">${item.temp}</div>
        </div>
      `,
        )
        .join("");
    }
  }

  const citySelect = document.getElementById("weather-city-select");
  if (citySelect) {
    citySelect.addEventListener("change", (e) => renderWeather(e.target.value));
    renderWeather(citySelect.value);
  }

  setInterval(() => {
    const cpuBar =
      document.querySelector(
        ".system-widget .progress-bar-fill:nth-child(1)",
      ) ||
      document.querySelector(
        ".system-widget div:nth-child(1) .progress-bar-fill",
      );
    const ramBar = document.querySelector(
      ".system-widget div:nth-child(2) .progress-bar-fill",
    );

    const randomCpu = Math.floor(Math.random() * 40) + 25;
    const randomRam = Math.floor(Math.random() * 5) + 52;

    if (cpuBar) {
      cpuBar.style.width = randomCpu + "%";
      cpuBar.parentElement.previousElementSibling.querySelector(
        "span:nth-child(2)",
      ).textContent = randomCpu + "%";
    }
  }, 2500);

  const searchInput = document.querySelector(".search-box input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      document.querySelectorAll(".sidebar-left .file-card").forEach((card) => {
        const nameEl = card.querySelector(".name");
        if (nameEl) {
          const name = nameEl.textContent.toLowerCase();
          card.style.display = name.includes(query) ? "flex" : "none";
        }
      });
    });
  }
});
