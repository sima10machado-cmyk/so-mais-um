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
  },
  simple: {
    hook: "SÓ MAIS UM FACTO!",
    lead: "Descobre esta história curiosa",
    alternatives: ["JÁ TINHAS OUVIDO FALAR DISTO?", "VALE A PENA DESCOBRIR!"]
  }
};

const ideaBank = [
  "E se os animais pudessem avaliar os humanos?",
  "Uma cidade onde cada espirro muda a música ambiente",
  "O objeto mais banal que seria estranho noutro planeta",
  "Uma profissão inventada para resolver um problema ridículo",
  "E se as regras do futebol fossem decididas por crianças?",
  "Um museu dedicado às invenções que falharam",
  "Como seria um restaurante onde o menu muda a cada minuto?",
  "Uma competição para descobrir quem conta a história mais improvável?",
  "E se os semáforos tivessem personalidade?",
  "O que aconteceria se toda a gente tivesse de rimar durante um dia?"
];

function renderTitles(titles) {
  const list = document.querySelector("#title-options");
  list.replaceChildren(...titles.map(title => {
    const item = document.createElement("li");
    item.textContent = title;
    return item;
  }));
}

function enableCopy(field) {
  document.querySelector(`[data-copy="${field}"]`).disabled = false;
}

topicInput.addEventListener("input", () => {
  document.querySelector("#topic-count").textContent = topicInput.value.length;
});

document.querySelector("#generate").addEventListener("click", () => {
  const topic = topicInput.value.trim().replace(/[.!?]+$/g, "");
  if (!topic) {
    topicInput.focus();
    topicInput.setCustomValidity("Escreve primeiro o tema do vídeo.");
    topicInput.reportValidity();
    topicInput.setCustomValidity("");
    return;
  }

  const style = styles[toneInput.value] || styles.fun;
  const upperTopic = topic.toLocaleUpperCase("pt-PT");
  const titles = [
    `${style.hook} ${upperTopic}`,
    `${style.alternatives[0]} ${upperTopic}`,
    `${style.alternatives[1]} ${upperTopic}`
  ];
  const description = `😂 ${style.hook}\n\n${style.lead}: ${topic}.\n\n🔥 Assiste até ao fim!\n👍 Deixa o like e subscreve o @SoMaisUmPT para mais histórias e curiosidades!`;
  const hashtags = "#shorts #humor #curiosidades #SoMaisUmPT";

  document.querySelector("#title").textContent = titles[0];
  document.querySelector("#description").textContent = description;
  document.querySelector("#hashtags").textContent = hashtags;
  renderTitles(titles);

  for (const field of fields) {
    document.getElementById(field).classList.remove("empty");
    enableCopy(field);
  }
});

document.querySelector("#idea").addEventListener("click", () => {
  const idea = ideaBank[Math.floor(Math.random() * ideaBank.length)];
  document.querySelector("#idea-output").textContent = idea;
  document.querySelector("#use-idea").hidden = false;
});

document.querySelector("#use-idea").addEventListener("click", () => {
  topicInput.value = document.querySelector("#idea-output").textContent;
  topicInput.dispatchEvent(new Event("input"));
  topicInput.focus();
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
