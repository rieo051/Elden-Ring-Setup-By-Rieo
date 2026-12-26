// ============================================================================
// RIEO — Site Interactions & Config Binding
// ============================================================================

(function () {
  const cfg = window.SITE_CONFIG || {};

  // 1. Bind text fields from config.js
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (cfg[key]) {
      el.textContent = cfg[key];
    }
  });

  // 2. Bind channel links from config.js
  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (cfg[key]) {
      el.setAttribute("href", cfg[key]);
    }
  });

  // 3. Configure Download Button & Toast
  const downloadBtn = document.getElementById("download-btn");
  const toastEl = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-message");
  let toastTimer = null;

  if (downloadBtn) {
    if (cfg.downloadUrl) {
      downloadBtn.setAttribute("href", cfg.downloadUrl);
    }
    if (cfg.fileName) {
      downloadBtn.setAttribute("download", cfg.fileName);
    }

    downloadBtn.addEventListener("click", () => {
      showToast("Download started!");
    });
  }

  function showToast(message) {
    if (!toastEl) return;
    if (toastMsg) toastMsg.textContent = message;

    toastEl.hidden = false;
    // Force reflow so transition triggers cleanly
    void toastEl.offsetWidth;
    toastEl.classList.add("is-visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
      setTimeout(() => {
        toastEl.hidden = true;
      }, 180);
    }, 2800);
  }

  // 4. Video Showcase: Embed YouTube player on click (or open channel if URL unset)
  const videoStage = document.getElementById("video-stage");
  const videoTrigger = document.getElementById("video-trigger");

  function extractYouTubeId(url) {
    if (!url) return null;
    try {
      const parsed = new URL(url);
      if (parsed.hostname.includes("youtu.be")) {
        return parsed.pathname.slice(1).split("/")[0] || null;
      }
      if (parsed.searchParams.has("v")) {
        return parsed.searchParams.get("v");
      }
      const match = parsed.pathname.match(/\/(?:embed|shorts)\/([^/?#]+)/);
      return match ? match[1] : null;
    } catch {
      return null;
    }
  }

  if (videoTrigger && videoStage) {
    videoTrigger.addEventListener("click", () => {
      const videoId = extractYouTubeId(cfg.youtubeVideoUrl);

      if (videoId) {
        const iframe = document.createElement("iframe");
        iframe.className = "video-embed";
        iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
        iframe.title = "Elden Ring Overpowered Save File — Setup & Showcase";
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;

        videoStage.innerHTML = "";
        videoStage.appendChild(iframe);
      } else if (cfg.youtubeVideoUrl || cfg.youtubeChannelUrl) {
        window.open(cfg.youtubeVideoUrl || cfg.youtubeChannelUrl, "_blank", "noopener,noreferrer");
      }
    });
  }
})();
