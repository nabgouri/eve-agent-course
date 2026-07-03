/* Shared quiz widget for the eve course.
 * Markup:
 *   <div class="quiz" data-answer="1">
 *     <div class="q">Question?</div>
 *     <button>Option A</button>            (index 0)
 *     <button>Option B</button>            (index 1  <- correct)
 *     <button>Option C</button>
 *     <div class="fb" data-correct="Why B is right." data-wrong="Nudge."></div>
 *   </div>
 * Keep every option the SAME length where possible (no formatting tells).
 */
(function () {
  function wire(quiz) {
    var answer = parseInt(quiz.getAttribute("data-answer"), 10);
    var buttons = Array.prototype.slice.call(quiz.querySelectorAll("button"));
    var fb = quiz.querySelector(".fb");
    var done = false;
    buttons.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        if (done) return;
        if (i === answer) {
          done = true;
          btn.classList.add("correct");
          if (fb) {
            fb.textContent = fb.getAttribute("data-correct") || "Correct.";
            fb.className = "fb show-correct";
          }
          buttons.forEach(function (b) { b.disabled = true; });
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          if (fb) {
            fb.textContent = fb.getAttribute("data-wrong") || "Not quite — try again.";
            fb.className = "fb show-wrong";
          }
        }
      });
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz").forEach(wire);
  });
})();
