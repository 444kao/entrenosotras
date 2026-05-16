const form = document.getElementById("storyForm");
const storyInput = document.getElementById("story");
const wordCounter = document.getElementById("wordCounter");

const categoryNames = {
  "relaciones-toxicas": "Relaciones tóxicas",
  "red-flags": "Red flags",
  "situationships": "Situationships",
  "dating-apps": "Dating apps",
  "sexo": "Sexo",
  "primera-vez": "Primera vez",
  "autoestima": "Autoestima"
};

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function updateWordCounter() {
  const total = countWords(storyInput.value);
  wordCounter.textContent = `${total} / 3000 palabras`;
  wordCounter.classList.toggle("text-red-300", total > 3000);
}

storyInput.addEventListener("input", updateWordCounter);

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const story = storyInput.value.trim();
  const moraleja = document.getElementById("moraleja").value.trim();
  const selectedCategory = document.querySelector('input[name="categoria"]:checked');

  if (!selectedCategory) {
    alert("Selecciona una categoría.");
    return;
  }

  if (countWords(story) > 3000) {
    alert("Tu historia supera las 3.000 palabras.");
    return;
  }

  const category = selectedCategory.value;

  const newStory = {
    titulo: title,
    historia: story,
    moraleja: moraleja,
    categoria: category,
    categoria_nombre: categoryNames[category],
    estado: "pendiente"
  };

  if (!window.supabaseClient) {
    alert("Supabase no está conectado. Revisa tus claves.");
    return;
  }

 const { error } = await window.supabaseClient
  .from("historias")
  .insert([newStory]);

  if (error) {
  console.error("ERROR SUPABASE:", error);
  alert(
    "Error real de Supabase:\n\n" +
    error.message + "\n\n" +
    "Código: " + error.code + "\n" +
    "Detalle: " + error.details + "\n" +
    "Hint: " + error.hint
  );
  return;
}


  alert("Historia enviada. La revisaremos antes de publicarla.");
  form.reset();
  updateWordCounter();
  window.location.href = "historiaspubli.html";
});
