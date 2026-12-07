(function () {
      /* 設定區：未來只改這裡 */
      const STEAM_URL = "";
      const TRAILER_URL = "";   // 填入 YouTube 網址後，會出現「Watch on YouTube」按鈕
      const SCREENSHOTS = [     // 增加、刪除或調整順序，只改這個清單
        { src: "assets/gameplay-forest.webp", alt: "HERO BEAT gameplay screenshot of a three-hero party facing a small green enemy in a bright outdoor arena, with hearts and rhythm interface visible" },
        { src: "assets/gameplay-cave.webp", alt: "HERO BEAT gameplay screenshot showing the three-hero party fighting enemies in a dark cave arena" }
      ];

      if (STEAM_URL) {
        const store = document.getElementById("steam-store");
        const link = document.createElement("a");
        link.className = store.className;
        link.href = STEAM_URL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View on Steam";
        store.replaceWith(link);
      }
      document.getElementById("copy-email").addEventListener("click", async function () {
        const status = document.getElementById("copy-status");
        try { await navigator.clipboard.writeText("lootinglime@gmail.com"); status.textContent = "Copied!"; }
        catch { status.textContent = "Select and copy the email address above."; }
      });
      const watch = document.getElementById("trailer-watch");
      if (TRAILER_URL) {
        watch.href = TRAILER_URL;
        watch.hidden = false;
        document.getElementById("trailer-label").textContent = "Trailer";
      }

      const main = document.getElementById("shot-main");
      const view = document.getElementById("shots-view");
      const thumbs = document.getElementById("shots-thumbs");
      let index = 0;

      function show(i) {
        const n = SCREENSHOTS.length;
        index = ((i % n) + n) % n;
        main.src = SCREENSHOTS[index].src;
        main.alt = SCREENSHOTS[index].alt;
        Array.prototype.forEach.call(thumbs.children, function (btn, j) {
          btn.setAttribute("aria-current", j === index ? "true" : "false");
        });
        const active = thumbs.children[index];
        if (active) {
          const left = active.offsetLeft - thumbs.offsetLeft - (thumbs.clientWidth - active.offsetWidth) / 2;
          thumbs.scrollLeft = Math.max(0, left);
        }
      }

      SCREENSHOTS.forEach(function (shot, i) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "shots-thumb";
        btn.setAttribute("aria-label", "Show screenshot " + (i + 1));
        const img = document.createElement("img");
        img.src = shot.src;
        img.alt = "";
        img.loading = "lazy";
        btn.appendChild(img);
        btn.addEventListener("click", function () { show(i); });
        thumbs.appendChild(btn);
      });

      document.getElementById("shots-prev").addEventListener("click", function () { show(index - 1); });
      document.getElementById("shots-next").addEventListener("click", function () { show(index + 1); });

      let startX = null;
      view.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
      view.addEventListener("touchend", function (e) {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
      }, { passive: true });

      document.getElementById("screenshots").addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") show(index - 1);
        if (e.key === "ArrowRight") show(index + 1);
      });

      show(0);
    })();
