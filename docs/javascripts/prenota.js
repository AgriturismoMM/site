{
const modulo = document.querySelector("#modulo");
if (modulo) {
  const c = id => document.getElementById("f-" + id);
  const iso = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  const tipo = () => modulo.elements.tipo.value;
  const aggiorna = () => {
    for (const e of modulo.querySelectorAll("[data-per]")) {
      e.hidden = !e.dataset.per.split(" ").includes(tipo());
      e.querySelector("input").disabled = e.hidden;
    }
    document.getElementById("t-data").textContent = tipo() === "camera" ? "Arrivo" : "Data";
    document.getElementById("t-note").textContent = tipo() === "info" ? "La tua domanda" : "Note, allergie, richieste";
    c("note").required = tipo() === "info";
    // la partenza è almeno il giorno dopo l'arrivo
    const d = new Date((c("data").value || iso(new Date())) + "T12:00");
    d.setDate(d.getDate() + 1);
    c("fine").min = iso(d);
  };
  c("data").min = iso(new Date());
  if (new URLSearchParams(location.search).get("tipo") === "camera") modulo.elements.tipo.value = "camera";
  modulo.addEventListener("change", aggiorna);
  aggiorna();
  // il sito è uno scherzo: niente email, il modulo lascia il posto alla rivelazione
  modulo.noValidate = true;
  modulo.addEventListener("submit", ev => {
    ev.preventDefault();
    const m = document.createElement("div");
    m.id = "scherzo";
    m.tabIndex = -1;
    m.innerHTML = `<h2>Perdonaci! Questo sito è una burla.</h2>
      <p>Il nostro amico MM ha soltanto del dubbio gusto in fatto di inferriate, ma gli vogliamo molto bene.</p>
      <p>Però il cantiere MM è sempre aperto — la poesia non finisce mai.</p>
      <p>Per superare il cancello si paga pedaggio. Il cane tedesco accetta solo salsicce.</p>`;
    modulo.replaceWith(m);
    m.focus();
    m.scrollIntoView({ block: "center" });
  });
}
}
