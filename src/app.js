const topicInput = document.querySelector("#topic");
const toneInput = document.querySelector("#tone");
const fields = ["title", "description", "hashtags"];

const styles = {
  fun: ["ISTO É A SÉRIO?!", "A ideia parece completamente absurda"],
  curious: ["NÃO VÁS ACREDITAR!", "O resultado é mais surpreendente do que parece"],
  dramatic: ["NINGUÉM ESTAVA À ESPERA!", "E tudo mudou por causa desta ideia"]
};

document.querySelector("#generate").addEventListener("click", () => {
  const topic = topicInput.value.trim().replace(/[.!?]+$/g, "");
  if (!topic) {
    topicInput.focus();
    topicInput.setCustomValidity("Escreve primeiro o tema do vídeo.");
    topicInput.reportValidity();
    topicInput.setCustomValidity("");
    return;
  }

  const [hook, lead] = styles[toneInput.value];
  const suggestions = {
    title: `${hook} ${topic.toLocaleUpperCase("pt-PT")}`,
    description: `😂 ${hook}\n\n${lead}: ${topic}.\n\n🔥 Assiste até ao fim!\n👍 Deixa o like e subscreve o @SoMaisUmPT para mais histórias e curiosidades!`,
    hashtags: "#shorts #humor #curiosidades #SoMaisUmPT"
  };

  for (const field of fields) {
    const element = document.getElementById(field);
    element.textContent = suggestions[field];
    element.classList.remove("empty");
    document.querySelector(`[data-copy="${field}"]`).disabled = false;
  }
});

document.querySelectorAll(".copy").forEach(button => {
  button.addEventListener("click", async () => {
    const value = document.getElementById(button.dataset.copy).textContent;
    try {
      await navigator.clipboard.writeText(value);
      const previous = button.textContent;
      button.textContent = "Copiado!";
      setTimeout(() => button.textContent = previous, 1200);
    } catch {
      button.textContent = "Não foi possível copiar";
    }
  });
});
