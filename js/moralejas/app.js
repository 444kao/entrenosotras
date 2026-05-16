const container = document.getElementById("moralejasContainer");

let stories = [];

function escapeHtml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderMoralejas() {
  container.innerHTML = "";

  if (stories.length === 0) {
    container.innerHTML = `
      <div class="text-center py-20">
        <h2 class="text-3xl md:text-4xl font-black mb-4">No hay moralejas todavía</h2>
      </div>
    `;
    return;
  }

  stories.forEach((story) => {
    container.insertAdjacentHTML("beforeend", `
      <article class="glass rounded-[2rem] p-6 md:p-10">
        <div class="flex flex-wrap justify-between items-center gap-3 mb-8">
          <span class="bg-red-600/20 text-red-400 px-5 py-2 rounded-full text-sm">
            ${escapeHtml(story.categoryName)}
          </span>
          <span class="text-gray-500">Anónimo</span>
        </div>

        <h2 class="text-2xl md:text-3xl font-black mb-8">
          ${escapeHtml(story.title)}
        </h2>

        <p class="text-2xl md:text-3xl italic leading-relaxed text-gray-200">
          "${escapeHtml(story.moraleja)}"
        </p>
      </article>
    `);
  });
}

async function loadMoralejas() {
  if (!window.supabaseClient) {
    container.innerHTML = `
      <div class="text-center py-20">
        <h2 class="text-3xl md:text-4xl font-black mb-4">Supabase no está conectado</h2>
      </div>
    `;
    return;
  }

  const { data, error } = await window.supabaseClient
    .from("historias")
    .select("id, titulo, moraleja, categoria_nombre, created_at")
    .eq("estado", "aprobado")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    container.innerHTML = `
      <div class="text-center py-20">
        <h2 class="text-3xl md:text-4xl font-black mb-4">No se pudieron cargar las moralejas</h2>
        <p class="text-gray-500 text-lg">Revisa la tabla y las políticas de Supabase.</p>
      </div>
    `;
    return;
  }

  stories = data.map((story) => ({
    id: story.id,
    title: story.titulo,
    moraleja: story.moraleja,
    categoryName: story.categoria_nombre,
    createdAt: story.created_at
  }));

  renderMoralejas();
}

loadMoralejas();
