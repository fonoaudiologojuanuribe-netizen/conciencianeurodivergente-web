// Fundación Conciencia Neurodivergente — interacciones básicas del sitio

// Evita que una página nueva "herede" la posición de scroll de la página
// anterior (algo que puede pasar en ciertos navegadores/visores al navegar
// entre páginas cortas, o al usar atrás/adelante). Si la URL no pide saltar
// a una sección puntual (#ancla), la página siempre se muestra desde arriba.
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
if (!window.location.hash) {
  window.scrollTo(0, 0);
}
window.addEventListener("pageshow", function () {
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
});

// Analítica de visitas (opcional, respetuosa de la privacidad, sin cookies
// ni identificación individual). Usamos GoatCounter (gratuito, open source).
// Para activarla: 1) crea una cuenta gratis en https://www.goatcounter.com/
// 2) copia el código de tu subdominio (ej. si tu URL es
//    "fundacionconciencia.goatcounter.com", el código es "fundacionconciencia")
// 3) pégalo abajo, entre las comillas. Mientras quede vacío, no se carga
// ningún script externo ni se envía ningún dato de navegación.
var GOATCOUNTER_CODE = "";
if (GOATCOUNTER_CODE) {
  var gcScript = document.createElement("script");
  gcScript.async = true;
  gcScript.src = "https://gc.zgo.at/count.js";
  gcScript.setAttribute("data-goatcounter", "https://" + GOATCOUNTER_CODE + ".goatcounter.com/count");
  document.head.appendChild(gcScript);
}

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Cierra el menú al elegir un enlace (mejor experiencia en móvil)
    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Año dinámico en el pie de página
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Formulario de contacto: arma un mailto con lo escrito (sin backend propio)
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = encodeURIComponent(document.getElementById("name").value);
      var email = encodeURIComponent(document.getElementById("email").value);
      var message = encodeURIComponent(document.getElementById("message").value);
      var to = form.getAttribute("data-contact-email") || "hola@fundacionconciencianeurodivergente.org";
      var subject = encodeURIComponent("Contacto desde el sitio web - " + document.getElementById("name").value);
      var body = "Nombre: " + document.getElementById("name").value +
        "%0D%0AEmail: " + document.getElementById("email").value +
        "%0D%0A%0D%0A" + message;
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  }

  // Formulario de voluntariado: arma un mailto con lo escrito (sin backend propio)
  var volunteerForm = document.getElementById("volunteer-form");
  if (volunteerForm) {
    volunteerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = volunteerForm.getAttribute("data-contact-email") || "hola@fundacionconciencianeurodivergente.org";
      var vName = document.getElementById("v-name").value;
      var vEmail = document.getElementById("v-email").value;
      var vHelp = document.getElementById("v-help").value;
      var vMessage = document.getElementById("v-message").value;
      var subject = encodeURIComponent("Quiero ser voluntario/a - " + vName);
      var body = "Nombre: " + vName +
        "%0D%0AEmail: " + vEmail +
        "%0D%0ACómo quiere ayudar: " + vHelp +
        "%0D%0A%0D%0A" + encodeURIComponent(vMessage);
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  }

  // Formulario "avísame de los cursos": arma un mailto (sin backend propio)
  var notifyForm = document.getElementById("notify-courses-form");
  if (notifyForm) {
    notifyForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = notifyForm.getAttribute("data-contact-email") || "hola@fundacionconciencianeurodivergente.org";
      var nName = document.getElementById("n-name").value;
      var nEmail = document.getElementById("n-email").value;
      var nCourse = document.getElementById("n-course") ? document.getElementById("n-course").value : "";
      var subject = encodeURIComponent("Avísenme cuando abran cursos - " + nName);
      var body = "Nombre: " + nName +
        "%0D%0AEmail: " + nEmail +
        "%0D%0ACurso de interés: " + encodeURIComponent(nCourse);
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  }

  // Quiz "¿Qué servicio necesito?": muestra el paso 2 correcto según la
  // respuesta del paso 1, y luego el resultado según la respuesta del paso 2.
  var quizBox = document.getElementById("quiz-box");
  if (quizBox) {
    var quizStep1 = document.getElementById("quiz-step-1");
    var progress1 = document.getElementById("quiz-progress-1");
    var progress2 = document.getElementById("quiz-progress-2");

    function quizShowOnly(stepEl) {
      quizBox.querySelectorAll(".quiz-step").forEach(function (step) {
        step.hidden = step !== stepEl;
      });
      stepEl.scrollIntoView({ block: "nearest" });
    }

    quizStep1.querySelectorAll(".quiz-option[data-who]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var who = btn.getAttribute("data-who");
        var next = document.getElementById("quiz-step-2-" + who);
        if (next) {
          progress1.classList.add("done");
          quizShowOnly(next);
        }
      });
    });

    quizBox.querySelectorAll(".quiz-step[data-group='2'] .quiz-option[data-result]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var result = btn.getAttribute("data-result");
        var resultEl = document.getElementById("quiz-result-" + result);
        if (resultEl) {
          progress2.classList.add("done");
          quizShowOnly(resultEl);
        }
      });
    });

    quizBox.querySelectorAll("[data-restart]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        progress1.classList.remove("done");
        progress2.classList.remove("done");
        quizShowOnly(quizStep1);
      });
    });
  }

  // Formulario de boletín (footer): arma un mailto con el correo ingresado
  var newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = newsletterForm.getAttribute("data-contact-email") || "hola@fundacionconciencianeurodivergente.org";
      var nlEmail = document.getElementById("nl-email").value;
      var subject = encodeURIComponent("Quiero recibir novedades - boletín");
      var body = "Correo: " + nlEmail + "%0D%0A%0D%0A(Mensaje automático generado desde el formulario de boletín del sitio)";
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
      newsletterForm.reset();
    });
  }

  // Botón "Escuchar esta página": lee en voz alta el contenido principal
  // usando la Web Speech API del navegador (sin costo, sin backend).
  var ttsButton = document.querySelector(".tts-float");
  if (ttsButton && "speechSynthesis" in window) {
    var synth = window.speechSynthesis;
    var mainContent = document.getElementById("contenido");
    var speaking = false;
    var paused = false;

    function getReadableText() {
      if (!mainContent) return "";
      // Evita leer elementos puramente decorativos o de navegación duplicada
      var clone = mainContent.cloneNode(true);
      clone.querySelectorAll("[aria-hidden='true'], nav, .glossary-index").forEach(function (el) {
        el.remove();
      });
      return clone.textContent.replace(/\s+/g, " ").trim();
    }

    function updateButton() {
      if (speaking && !paused) {
        ttsButton.textContent = "⏸️";
        ttsButton.setAttribute("aria-label", "Pausar lectura en voz alta");
        ttsButton.setAttribute("aria-pressed", "true");
      } else if (speaking && paused) {
        ttsButton.textContent = "🔊";
        ttsButton.setAttribute("aria-label", "Reanudar lectura en voz alta");
        ttsButton.setAttribute("aria-pressed", "true");
      } else {
        ttsButton.textContent = "🔊";
        ttsButton.setAttribute("aria-label", "Escuchar esta página");
        ttsButton.setAttribute("aria-pressed", "false");
      }
    }

    ttsButton.addEventListener("click", function () {
      if (!speaking) {
        var text = getReadableText();
        if (!text) return;
        var utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "es-ES";
        utterance.rate = 0.95;
        utterance.onend = function () {
          speaking = false;
          paused = false;
          updateButton();
        };
        utterance.onerror = function () {
          speaking = false;
          paused = false;
          updateButton();
        };
        synth.cancel(); // por si quedó algo pendiente de otra página
        synth.speak(utterance);
        speaking = true;
        paused = false;
      } else if (!paused) {
        synth.pause();
        paused = true;
      } else {
        synth.resume();
        paused = false;
      }
      updateButton();
    });

    // Si la persona navega a otra página, detiene la lectura en curso
    window.addEventListener("beforeunload", function () {
      synth.cancel();
    });

    updateButton();
  } else if (ttsButton) {
    // El navegador no soporta lectura en voz alta: se oculta el botón
    ttsButton.setAttribute("hidden", "hidden");
  }

  // Aparición suave (fade-in) de tarjetas y secciones al llegar al
  // scroll, una sola vez por elemento — no vuelve a ocultarse si se
  // sube de nuevo, para no generar parpadeos al ir y volver con el
  // scroll (molesto para TDAH/autismo). Es puramente progresivo: si no
  // hay soporte de IntersectionObserver, o si la persona pidió "reducir
  // movimiento" en su sistema, todo el contenido queda visible desde el
  // principio, sin animación.
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealTargets = document.querySelectorAll(
      ".section-head, .card, .resource-item, .values-list li, " +
        ".social-card, .cta-band, .faq-item, .course-card"
    );
    if (revealTargets.length) {
      document.documentElement.classList.add("js-reveal-ready");
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      revealTargets.forEach(function (el) {
        el.classList.add("reveal");
        revealObserver.observe(el);
      });
    }
  }
});
