const topicInput = document.querySelector("#topic");
const toneInput = document.querySelector("#tone");
const fields = ["title", "description", "hashtags", "title-options"];

const styles = {
  fun: {
    hook: "ISTO É A SÉRIO?!",
    lead: "A ideia parece completamente absurda",
    alternatives: ["E DEU MESMO CERTO?!", "A IDEIA MAIS ESTRANHA DE SEMPRE!"]
  },
  curious: {
    hook: "NÃO VÁS ACREDITAR!",
    lead: "O resultado é mais surpreendente do que parece",
    alternatives: ["MAS COMO É QUE ISTO ACONTECEU?", "O FINAL É INESPERADO!"]
  },
  dramatic: {
    hook: "NINGUÉM ESTAVA À ESPERA!",
    lead: "E tudo mudou por causa desta ideia",
    alternatives: ["FOI A PIOR IDEIA DE SEMPRE?", "NADA VOLTOU A SER IGUAL!"]
  }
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

  const style = styles[toneInput.value];
  const titles = [
    `${style.hook} ${topic.toLocaleUpperCase("pt-PT")}`,
    `${style.alternatives[0]} ${topic.toLocaleUpperCase("pt-PT")}`,
    `${style.alternatives[1]} ${topic.toLocaleUpperCase("pt-PT")}`
  ];
  const suggestions = {
    title: titles[0],
    "title-options": titles.map(title => `<li>${title}</li>`).join(""),
    description: `😂 ${style.hook}\n\n${style.lead}: ${topic}.\n\n🔥 Assiste até ao fim!\n👍 Deixa o like e subscreve o @SoMaisUmPT para mais histórias e curiosidades!`,
    hashtags: "#shorts #humor #curiosidades #SoMaisUmPT"
  };

  for (const field of fields) {
    const element = document.getElementById(field);
    if (field === "title-options") {
      element.replaceChildren(...titles.map(title => {
        const item = document.createElement("li");
        item.textContent = title;
        return item;
      }));
    } else element.textContent = suggestions[field];
    element.classList.remove("empty");
    document.querySelector(`[data-copy="${field}"]`).disabled = false;
  }
});

document.querySelectorAll(".copy").forEach(button => {
  button.addEventListener("click", async () => {
    const element = document.getElementById(button.dataset.copy);
    const value = element.innerText || element.textContent;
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
