const container = document.getElementById("storiesContainer");
const buttons = document.querySelectorAll(".filter-btn");

let stories = [];

function escapeHtml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderStories(category = "all") {
  container.innerHTML = "";

  const filteredStories = category === "all"
    ? stories
    : stories.filter((story) => story.category === category);

  if (filteredStories.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-20">
        <h2 class="text-3xl md:text-4xl font-black mb-5">No hay historias todavía</h2>
        <p class="text-gray-500 text-lg">Sé la primera en compartir una experiencia.</p>
      </div>
    `;
    return;
  }

  filteredStories.forEach((story) => {
    container.insertAdjacentHTML("beforeend", `
      <article class="glass rounded-[2rem] p-6 md:p-8 story-card">
        <div class="flex flex-wrap justify-between items-center gap-3 mb-6">
          <span class="bg-red-600/20 text-red-400 px-5 py-2 rounded-full text-sm">
            ${escapeHtml(story.categoryName)}
          </span>
          <span class="text-gray-500 text-sm">Anónimo</span>
        </div>

        <h2 class="text-3xl md:text-4xl font-black mb-6 leading-tight">
          ${escapeHtml(story.title)}
        </h2>

        <p class="text-gray-300 leading-relaxed text-base md:text-lg whitespace-pre-line mb-10">
          ${escapeHtml(story.story)}
        </p>

        <div class="border-t border-red-950 pt-8">
          <p class="uppercase tracking-[0.3em] text-red-500 text-sm mb-4">Moraleja</p>
          <p class="text-xl md:text-2xl italic font-light leading-relaxed">
            "${escapeHtml(story.moraleja)}"
          </p>
        </div>
      </article>
    `);
  });
}

async function loadStories() {
  if (!window.supabaseClient) {
    container.innerHTML = `
      <div class="col-span-full text-center py-20">
        <h2 class="text-3xl md:text-4xl font-black mb-5">Supabase no está conectado</h2>
        <p class="text-gray-500 text-lg">Revisa tus claves y los scripts del HTML.</p>
      </div>
    `;
    return;
  }

  const { data, error } = await window.supabaseClient
    .from("historias")
    .select("id, titulo, historia, moraleja, categoria, categoria_nombre, created_at")
    .eq("estado", "aprobado")
    .order("created_at", { ascending: false });

  if (error) {
  console.error("Error de Supabase:", error);
  alert("Error de Supabase: " + error.message);
  return;
}


  stories = data.map((story) => ({
    id: story.id,
    title: story.titulo,
    story: story.historia,
    moraleja: story.moraleja,
    category: story.categoria,
    categoryName: story.categoria_nombre,
    createdAt: story.created_at
  }));

  renderStories();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderStories(button.dataset.category);
  });
});

loadStories();
