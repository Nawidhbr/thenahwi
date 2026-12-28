// Loaded by ConceptQuiz.astro: the free questions under a concept of the glossary. Nothing is kept.
(() => {
  for (const box of document.querySelectorAll("[data-concept-quiz]")) {
    box.addEventListener("click", (e) => {
      const button = e.target.closest(".option");
      const question = button?.closest(".question");
      if (!question || question.dataset.state) return;
      const right = button.dataset.index === question.dataset.answer;
      question.dataset.state = right ? "right" : "wrong";
      for (const o of question.querySelectorAll(".option")) {
        o.disabled = true;
        if (o.dataset.index === question.dataset.answer) o.dataset.state = "right";
        else if (o === button) o.dataset.state = "wrong";
      }
      const feedback = question.querySelector(".feedback");
      feedback.querySelector(".verdict").textContent = right ? box.dataset.right : box.dataset.wrong;
      feedback.hidden = false;
    });
  }
})();
