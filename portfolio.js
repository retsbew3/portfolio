"use strict";

(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const titles = {
    projectDemo: "Enhanced OpenGL scene editor: project demonstration",
    before: "Smiley face before enhancement: original OpenGL project",
    after: "Smiley face after enhancement: live scene editor",
    codeReview: "Original OpenGL code review"
  };
  const labels = {
    originalSource: "View original source",
    originalDownload: "Download original project",
    enhancedSource: "View enhanced source",
    enhancedDownload: "Download enhanced project"
  };

  function safeURL(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim(), document.baseURI);
      return ["https:", "http:"].includes(url.protocol) ? url : null;
    } catch { return null; }
  }

  function embedURL(url) {
    const host = url.hostname.toLowerCase();
    const youtubeHosts = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"];
    let id = null;
    if (host === "youtu.be") id = url.pathname.split("/")[1];
    else if (youtubeHosts.includes(host)) {
      id = url.searchParams.get("v");
      if (!id && /^\/(embed|shorts|live)\//.test(url.pathname)) id = url.pathname.split("/")[2];
    }
    if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) return "https://www.youtube-nocookie.com/embed/" + id;
    if (["vimeo.com", "www.vimeo.com", "player.vimeo.com"].includes(host)) {
      const match = url.pathname.match(/(?:^\/|\/video\/)(\d+)(?:\/|$)/);
      if (match) {
        const player = new URL("https://player.vimeo.com/video/" + match[1]);
        const privacyHash = url.searchParams.get("h") || url.pathname.split("/").filter(Boolean)[1];
        if (privacyHash && /^[a-f0-9]{6,}$/.test(privacyHash)) player.searchParams.set("h", privacyHash);
        return player.href;
      }
    }
    return null;
  }

  for (const slot of document.querySelectorAll("[data-video]")) {
    const key = slot.dataset.video;
    const url = safeURL(config.videos?.[key]);
    if (!url) continue;
    const embedded = embedURL(url);
    if (embedded) {
      const frame = document.createElement("iframe");
      frame.src = embedded;
      frame.title = titles[key];
      frame.loading = "lazy";
      frame.allow = "encrypted-media; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      slot.replaceChildren(frame);
    } else if (/\.(mp4|webm|ogv)$/i.test(url.pathname)) {
      const video = document.createElement("video");
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      video.setAttribute("aria-label", titles[key]);
      video.src = url.href;
      const captionURL = safeURL(config.captions?.[key]);
      if (captionURL) {
        const track = document.createElement("track");
        track.kind = "captions";
        track.src = captionURL.href;
        track.srclang = "en";
        track.label = "English";
        track.default = true;
        video.append(track);
      }
      const fallback = document.createElement("a");
      fallback.href = url.href;
      fallback.textContent = "Open " + titles[key];
      video.append(fallback);
      slot.replaceChildren(video);
    } else {
      const box = document.createElement("div");
      box.className = "video-placeholder";
      const link = document.createElement("a");
      link.href = url.href;
      link.textContent = "Watch " + titles[key];
      box.append(link);
      slot.replaceChildren(box);
    }
    const source = document.querySelector(`[data-video-source="${key}"]`);
    if (source) {
      const link = document.createElement("a");
      link.href = url.href;
      link.textContent = "Open video on its hosting site";
      source.replaceChildren(link);
      source.hidden = false;
    }
  }

  for (const slot of document.querySelectorAll("[data-resource]")) {
    const key = slot.dataset.resource;
    const url = safeURL(config.projects?.[key]);
    if (!url) continue;
    const link = document.createElement("a");
    link.href = url.href;
    link.textContent = labels[key];
    if (key.endsWith("Download") && url.origin === location.origin) link.download = "";
    slot.replaceChildren(link);
  }
})();
