/* =====================================================================
   PRIMORDIO — Interactividad Editorial y Motor Viral PNG 4:5
   Sin dependencias externas. Rápido, accesible y respetuoso del usuario.
   ===================================================================== */

const APP_URL = "https://primordio.us-javs14.workers.dev";

/* ---------- Datos reales de demostración (Strong verificados) ---------- */
const SCENARIOS = {
  finanzas: {
    prompt: '"Siento presión porque no me alcanza el dinero este mes y temo fallar a los míos."',
    modes: {
      cercano: {
        ref: "Mateo 6:25-34",
        strong: "Contexto: Sermón del Monte",
        text: "El afán divide la mente entre hoy y lo que todavía no llega. Jesús no niega tu responsabilidad: te recuerda que el Padre conoce esa necesidad real antes de que termine el día.",
        step: "Revisa hoy la cifra exacta que falta sin entrar en pánico y comparte 10 minutos de oración honesta con tu casa antes de dormir."
      },
      reflexivo: {
        ref: "Filipenses 4:6-7",
        strong: "Perícopa completa",
        text: "Pablo no habla desde comodidad, sino desde prisión. La paz de Dios actúa como guardia alrededor del corazón cuando entregas la carga con petición concreta en vez de darle vueltas en silencio.",
        step: "Separa en tu mente lo que depende de ti hoy de lo que no puedes controlar esta noche, y actúa solo sobre el primer paso posible."
      },
      estudioso: {
        ref: "Mateo 6:34 · VBL",
        strong: "G3309 · merimnaō",
        text: "El verbo griego merimnaō proviene de la raíz que significa dividir o distraer en partes. Preocuparse no resuelve el mañana: fragmenta tu atención en el presente.",
        step: "Cierra las consultas de cuentas por hoy al caer la noche y protege un bloque real de descanso."
      }
    }
  },
  agotamiento: {
    prompt: '"Llego agotado a la noche y me cuesta sentir que tengo fe suficiente."',
    modes: {
      cercano: {
        ref: "Salmo 127:2",
        strong: "Cántico de descanso",
        text: "No te falta fe por sentir cansancio. El cuerpo tiene límites diseñados por Dios. Incluso el sueño profundo es una forma concreta de confiar en que el mundo no depende de tus hombros.",
        step: "Deja el teléfono fuera de la cama esta noche y date diez minutos de silencio antes de cerrar los ojos."
      },
      reflexivo: {
        ref: "Marcos 6:31",
        strong: "Perícopa completa",
        text: "Antes de atender a la multitud hambrienta, Jesús apartó a sus discípulos para descansar un poco. Bajar el ritmo no es rendirse: es obedecer al mismo que te llamó.",
        step: "Cancela hoy una distracción nocturna innecesaria y reemplázala por descanso real sin culpa."
      },
      estudioso: {
        ref: "Salmo 23:2 · VBL",
        strong: "H7257 · rabats",
        text: "El verbo hebreo rabats describe al rebaño que se recuesta seguro en pastos verdes. No es pasividad vacía: es reposo bajo cuidado activo del Pastor.",
        step: "Baja el brillo y el ruido de pantallas 30 minutos antes de dormir hoy."
      }
    }
  },
  familia: {
    prompt: '"Discutí en casa por una tontería y ahora hay un silencio pesado entre nosotros."',
    modes: {
      cercano: {
        ref: "Efesios 4:26-27",
        strong: "Reconciliación diaria",
        text: "Dejar que el enojo se enfríe en silencio endurece el vínculo. Reconocer el tono que dolió no es perder la razón: es cuidar la paz del hogar que vale más que una discusión.",
        step: "Da el primer paso hoy con una frase breve y sincera: \"No debí hablarte así, quiero escuchar lo que te pesa\"."
      },
      reflexivo: {
        ref: "Santiago 1:19",
        strong: "Perícopa completa",
        text: "La prisa por defenderse suele apagar la capacidad de escuchar. Cuando bajas la velocidad de tus respuestas, la gracia encuentra espacio para sanar la tensión.",
        step: "En tu próxima conversación difícil hoy, escucha completo antes de responder una sola palabra."
      },
      estudioso: {
        ref: "Colosenses 3:15 · VBL",
        strong: "G1515 · eirēnē",
        text: "El término griego eirēnē y su raíz hebrea shalom (H7965) significan integridad y armonía restaurada, no simplemente ausencia de ruido o evasión.",
        step: "Propón un momento corto de calma hoy para cerrar el día en paz, sin esperar que la otra persona ceda primero."
      }
    }
  }
};

const EXPLORER_STEPS = [
  {
    kicker: "Bloque 01 · Validación honesta",
    title: "Nombrar lo que pesa sin culpa ni prisa",
    quote: "Reconoces que la presión financiera de este mes te está agotando y que temes fallar a los tuyos. No hace falta fingir calma para empezar.",
    detail: "Antes de citar un versículo, Primordio recoge con sobriedad la tensión real que traes. Sin aperturas robóticas, sin condena y sin clichés motivacionales.",
    meta: ["Tono pastoral y directo", "Cero sermones que aplasten"]
  },
  {
    kicker: "Bloque 02 · Perícopa en contexto",
    title: "Verse Sheet completo, nunca un verso aislado",
    quote: "Mateo 6:25-34 no habla de ignorar las cuentas, sino de quién sostiene tu vida mientras haces tu parte. En el Sermón del Monte, Jesús se dirige a personas que conocían el hambre y la incertidumbre diaria.",
    detail: "Cada respuesta presenta el pasaje completo desde el corpus VBL vectorizado en servidor privado, respetando el contexto histórico, literario y teológico.",
    meta: ["10.358 perícopas VBL", "web_grounding: false"]
  },
  {
    kicker: "Bloque 03 · Raíz original Strong",
    title: "Hebreo y griego verificables al instante",
    quote: "G3309 · merimnaō (griego): dividir o jalar la mente en direcciones opuestas. El afán no multiplica tus recursos; solo fragmenta tu claridad para actuar hoy.",
    detail: "Cuando activas el modo Estudioso, Primordio entrega códigos Strong exactos del corpus cerrado para profundizar en el sentido original sin inventar definiciones.",
    meta: ["19.570 códigos Strong reales", "Corpus cerrado verificado"]
  },
  {
    kicker: "Bloque 04 · Paso de 24 horas",
    title: "Una acción concreta y posible para hoy",
    quote: "Durante las próximas 24 horas: revisa el monto exacto que falta con la cabeza fría, comparte diez minutos de oración honesta en casa y cierra la discusión antes de dormir.",
    detail: "La verdad bíblica no se queda en teoría. Primordio la aterriza en un micro-paso observable que puedes evaluar al día siguiente sin culpa.",
    meta: ["Obediencia práctica", "Plan opcional de 21 días"]
  }
];

const PHASES = {
  raiz: {
    days: "Días 1 a 7 · Fase 01",
    title: "Raíz",
    body: "Nombrar la tensión real con honestidad y anclarla en una perícopa completa desde el Evangelio y la gracia. Dejas atrás el piloto automático y ordenas lo que hoy más te pesa."
  },
  practica: {
    days: "Días 8 a 14 · Fase 02",
    title: "Práctica",
    body: "Llevar esa verdad a micro-pasos observables en la vida cotidiana: cuidado del descanso, conversaciones sinceras y pausas breves lejos de las pantallas."
  },
  consolidacion: {
    days: "Días 15 a 21 · Fase 03",
    title: "Consolidación",
    body: "Sostener el hábito con calma, evaluar con sinceridad cuánto te ayudó (Mucho, Algo o Poco) y cerrar el ciclo con serenidad, listo para tu siguiente paso."
  }
};

const SHARE_QUOTES = [
  "No te falta fe por llegar agotado a la noche.",
  "Bajar la velocidad también es obedecer.",
  "No necesitas cambiar tu vida hoy. Solo dar un paso honesto en las próximas 24 horas.",
  "Un refugio para lo que no puedes cargar solo."
];

/* ---------- Utilidades UI ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initPhonePreview();
  initExplorer();
  initPhases();
  initShareCanvas();
  initCopyLink();
  initRevealObserver();
});

function initHeader() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 28);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      drawer.hidden = expanded;
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      });
    });
  }
}

function initPhonePreview() {
  let currentScenario = "finanzas";
  let currentMode = "cercano";
  const promptEl = document.getElementById("phonePrompt");
  const respEl = document.getElementById("phoneResponse");

  const render = () => {
    const s = SCENARIOS[currentScenario];
    const m = s.modes[currentMode];
    promptEl.textContent = s.prompt;
    respEl.innerHTML = `
      <div class="resp-ref">
        <strong>${m.ref}</strong>
        <span class="resp-strong">${m.strong}</span>
      </div>
      <p class="resp-text">${m.text}</p>
      <div class="resp-step">
        <b>Paso de 24 horas</b>
        ${m.step}
      </div>
    `;
  };

  document.querySelectorAll(".scenario-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".scenario-tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      currentScenario = btn.dataset.scenario;
      render();
    });
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentMode = btn.dataset.mode;
      render();
    });
  });

  render();
}

function initExplorer() {
  const panel = document.getElementById("explorerPanel");
  const buttons = document.querySelectorAll(".explorer-step");

  const render = (index) => {
    const step = EXPLORER_STEPS[index];
    panel.innerHTML = `
      <div>
        <p class="panel-kicker">${step.kicker}</p>
        <h3>${step.title}</h3>
        <blockquote>${step.quote}</blockquote>
        <p class="panel-detail">${step.detail}</p>
      </div>
      <div class="panel-meta-strip">
        ${step.meta.map((item) => `<span>· ${item}</span>`).join("")}
      </div>
    `;
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      render(Number(btn.dataset.step));
    });
  });

  render(0);
}

function initPhases() {
  const detail = document.getElementById("phaseDetail");
  const tabs = document.querySelectorAll(".phase-tab");

  const render = (key) => {
    const p = PHASES[key];
    detail.innerHTML = `
      <span class="phase-days">${p.days}</span>
      <h3>${p.title}</h3>
      <p>${p.body}</p>
    `;
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      render(tab.dataset.phase);
    });
  });

  render("raiz");
}

/* ---------- Generador de Imagen PNG 4:5 (1080 × 1350) ---------- */
function initShareCanvas() {
  const canvas = document.getElementById("shareCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const feedback = document.getElementById("shareFeedback");
  const downloadBtn = document.getElementById("downloadPngBtn");
  const waBtn = document.getElementById("shareWhatsappBtn");

  let selectedQuote = 0;
  let theme = "dark";
  const logo = new Image();
  logo.crossOrigin = "anonymous";
  logo.src = "assets/logo-512.png";

  const drawWrappedText = (text, x, y, maxWidth, lineHeight) => {
    const words = text.split(" ");
    const lines = [];
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);

    const startY = y - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((ln, i) => {
      ctx.fillText(ln, x, startY + i * lineHeight);
    });
  };

  const draw = () => {
    const w = canvas.width;
    const h = canvas.height;
    const isDark = theme === "dark";

    // Fondo editorial
    if (isDark) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#132018");
      grad.addColorStop(0.65, "#192d24");
      grad.addColorStop(1, "#0f1a14");
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = "#FAF8F4";
    }
    ctx.fillRect(0, 0, w, h);

    // Marco minimalista en Oro Antiguo
    ctx.strokeStyle = isDark ? "rgba(197, 178, 110, 0.45)" : "rgba(197, 178, 110, 0.72)";
    ctx.lineWidth = 2;
    ctx.strokeRect(54, 54, w - 108, h - 108);

    // Logo centrado
    if (logo.complete && logo.naturalWidth > 0) {
      const size = 112;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect((w - size) / 2, 130, size, size, 18);
      ctx.clip();
      ctx.drawImage(logo, (w - size) / 2, 130, size, size);
      ctx.restore();
    }

    // Eyebrow marca
    ctx.textAlign = "center";
    ctx.fillStyle = isDark ? "#C5B26E" : "#2A4B42";
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("P R I M O R D I O", w / 2, 300);

    // Línea divisoria superior
    ctx.fillStyle = "#C5B26E";
    ctx.fillRect(w / 2 - 44, 344, 88, 2);

    // Frase principal en serif editorial
    ctx.fillStyle = isDark ? "#FAF8F4" : "#132018";
    ctx.font = '500 64px "Fraunces", Georgia, serif';
    drawWrappedText(`“${SHARE_QUOTES[selectedQuote]}”`, w / 2, h / 2 + 12, w - 210, 86);

    // Línea divisoria inferior
    ctx.fillStyle = "#C5B26E";
    ctx.fillRect(w / 2 - 44, h - 280, 88, 2);

    // Subtítulo editorial
    ctx.fillStyle = isDark ? "rgba(250, 248, 244, 0.78)" : "#4B5850";
    ctx.font = '400 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Un refugio para lo que no puedes cargar solo.", w / 2, h - 220);

    // Pie sobrio
    ctx.fillStyle = isDark ? "rgba(197, 178, 110, 0.85)" : "#2A4B42";
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText("primordio.us-javs14.workers.dev", w / 2, h - 140);
  };

  logo.addEventListener("load", draw);
  document.fonts.ready.then(draw);
  draw();

  document.querySelectorAll(".quote-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".quote-option").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedQuote = Number(btn.dataset.quote);
      draw();
    });
  });

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".theme-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      theme = btn.dataset.canvasTheme;
      draw();
    });
  });

  downloadBtn.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `primordio-frase-${selectedQuote + 1}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    feedback.textContent = "Imagen 4:5 descargada (1080 × 1350 px). Lista para WhatsApp o Instagram.";
  });

  waBtn.addEventListener("click", () => {
    const text = `“${SHARE_QUOTES[selectedQuote]}”\n\nPrimordio: un refugio para lo que no puedes cargar solo.\n${APP_URL}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    feedback.textContent = "Abriendo WhatsApp con la frase lista para compartir.";
  });
}

function initCopyLink() {
  const btn = document.getElementById("copyAppLinkBtn");
  const fb = document.getElementById("copyFeedback");
  if (!btn || !fb) return;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(APP_URL);
      fb.textContent = "Enlace copiado. Compártelo con alguien que hoy necesite un respiro.";
    } catch {
      fb.textContent = `Enlace oficial: ${APP_URL}`;
    }
  });
}

function initRevealObserver() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((el) => observer.observe(el));
}
