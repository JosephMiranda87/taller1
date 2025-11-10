"use strict";

// Plantilla para cada canción (tu HTML original):
let card_song = `<article class="song-card">
    <div class="cover">
        <img src="https://i.ytimg.com/vi/V9PVRfjEBTI/maxresdefault.jpg"
            alt="Portada: Billie Eilish - BIRDS OF A FEATHER (Official Music Video)">
        <span class="badge">3:51:00</span>
    </div>
    <div class="content">
        <h2 class="title">Billie Eilish - BIRDS OF A FEATHER (Official Music Video)</h2>
        <div class="meta">558,329,099 vistas</div>
        <div class="footer">
            <span class="channel">Canal: <a href="https://www.youtube.com/channel/UCDGmojLIoWpXok597xYo8cg"
                    target="_blank" rel="noopener noreferrer">Billie Eilish</a></span>
        </div>
    </div>
</article>`;

let formatter = new Intl.NumberFormat('en-US');

document.addEventListener("DOMContentLoaded", () => {
  (async () => {
    await cargarCanciones();
  })().catch((err) => {
    alert(`Error inesperado: ${err?.message || err}`);
  });
});

const cargarCanciones = async () => {
  const URL = "https://raw.githubusercontent.com/DATA-DAWM/Datos/refs/heads/main/Youtube/only_songs.json";

  try {
    const resp = await fetch(URL);
    if (!resp.ok) throw new Error(`HTTP ${resp.status} - No se pudo obtener los datos`);

    const data = await resp.json();
    const top12 = (Array.isArray(data) ? data : []).slice(0, 12);

    const grid = document.querySelector(".songs-grid");
    if (!grid) throw new Error("No se encontró el contenedor .songs-grid");

    const frag = document.createDocumentFragment();

    top12.forEach((song) => {
      const { thumbnail, title, duration_string, view_count, channel, channel_url } = song || {};
      const tpl = document.createElement("template");
      tpl.innerHTML = card_song.trim();
      const card = tpl.content.firstElementChild.cloneNode(true);

      card.classList.add("song_card"); 
      card.classList.add("song-card"); 


      const img = card.querySelector(".cover img");
      if (img) {
        img.src = thumbnail || "";
        img.alt = title ? title : "Miniatura";
      }

      const badge = card.querySelector(".badge");
      if (badge) badge.textContent = duration_string || "—";

      const h2 = card.querySelector(".title");
      if (h2) h2.textContent = title || "Sin título";

      const meta = card.querySelector(".meta");
      if (meta) {
        const vistas = Number.isFinite(+view_count) ? formatter.format(+view_count) : "—";
        meta.textContent = `${vistas} vistas`;
      }

      const aChannel = card.querySelector(".footer .channel a");
      if (aChannel) {
        aChannel.textContent = channel || "—";
        aChannel.href = channel_url || "#";
      }
      frag.appendChild(card);
    });

    grid.innerHTML = "";
    grid.appendChild(frag);
  } catch (error) {
    alert(`Ocurrió un error al cargar las canciones: ${error?.message || error}`);
  }
};
