/* =====================================================================
   PRIMORDIO · Coreografía Interactiva 2027
   Sin frameworks · WCAG AA · Respeta prefers-reduced-motion
   ===================================================================== */

const PRIMORDIO_CONFIG = {
  appUrl: "https://primordio.us-javs14.workers.dev?utm_source=landing&utm_medium=cta",
  contactEmail: "us.javs14@gmail.com",
  // Si se asigna número público en formato internacional sin '+' (ej. "584120000000"),
  // o en <body data-wa-phone="...">, los enlaces pastorales usan WhatsApp directo.
  whatsappPhone: "584241376644"
};

/* ---------- Escenarios reales con raíces originales ---------- */
const TOPICS = {
  finanzas: {
    confession: "“No logro conciliar el sueño pensando que no alcanzará el dinero este mes.”",
    rootCode: "G3309 · merimnaō",
    rootTitle: "merimnaō (griego): dividir la mente",
    rootMeaning: "En el griego del Nuevo Testamento, merimnaō describe una mente jalada en direcciones opuestas. La preocupación no multiplica el sustento de mañana: solo fragmenta tu claridad de hoy.",
    rootContext: "Contexto histórico: En Mateo 6:25-34 Jesús habla al aire libre a familias trabajadoras de Galilea que vivían al día, recordándoles el valor que tienen delante del Padre.",
    modes: {
      cercano: {
        ref: "Mateo 6:25-34",
        body: "El afán parte tu mente entre hoy y lo que aún no ocurre. Jesús no minimiza las cuentas: te recuerda que tu Padre ya conoce esa necesidad real antes de que amanezca.",
        step: "Revisa hoy la cifra exacta que falta con calma y entrega esa carga en oración antes de acostarte."
      },
      reflexivo: {
        ref: "Filipenses 4:6-7",
        body: "Compuesto desde una prisión romana y no desde la comodidad: cuando presentas tu necesidad con gratitud en vez de cargarla a oscuras, la paz de Dios monta guardia sobre tus pensamientos.",
        step: "Distingue esta noche lo que puedes gestionar mañana de lo que hoy corresponde soltar."
      },
      estudioso: {
        ref: "Mateo 6:34",
        body: "El verbo merimnaō revela por qué el insomnio financiero agota tanto: intenta vivir dos días con las fuerzas de uno solo. Cada día recibe su propia provisión.",
        step: "Cierra las cuentas al caer la noche y protege un bloque real de descanso en casa."
      }
    }
  },
  cansancio: {
    confession: "“Llego agotado a la noche y siento que me falta fe para seguir al mismo ritmo.”",
    rootCode: "H7257 · rabats",
    rootTitle: "rabats (hebreo): recostarse confiado",
    rootMeaning: "En el Salmo 23:2, rabats pinta al rebaño que dobla las patas y descansa sin temor porque sabe que el Pastor permanece despierto vigilando el valle.",
    rootContext: "Contexto histórico: David compone este cántico desde la experiencia real del desierto de Judea, donde el descanso del rebaño dependía por completo de la presencia del pastor.",
    modes: {
      cercano: {
        ref: "Salmo 127:2",
        body: "No te falta fe por tener sueño o límites físicos. Dormir en paz también es una declaración de confianza en que Dios sigue gobernando mientras tú descansas.",
        step: "Deja el teléfono fuera del alcance de la cama esta noche y regálate diez minutos de silencio."
      },
      reflexivo: {
        ref: "Marcos 6:31",
        body: "Rodeado por una multitud urgente, Jesús apartó a sus discípulos a un lugar tranquilo para descansar un poco. Detenerse a tiempo también es obediencia.",
        step: "Suelta hoy una obligación autoimpuesta que nadie te pidió y recupera una hora de reposo."
      },
      estudioso: {
        ref: "Salmo 23:2",
        body: "La raíz hebrea rabats muestra que el descanso bíblico no es evasión ni pereza: es reposo consciente bajo el cuidado activo del Pastor.",
        step: "Apaga las notificaciones treinta minutos antes de dormir hoy."
      }
    }
  },
  hogar: {
    confession: "“Hablé con dureza en casa por el estrés y ahora pesa un silencio frío.”",
    rootCode: "G1515 · eirēnē",
    rootTitle: "eirēnē (griego) / shalom: volver a unir",
    rootMeaning: "Proviene del verbo eirō (unir o entrelazar lo que se había separado). La paz bíblica en el hogar no es callar para evitar roces, sino restaurar el vínculo con humildad.",
    rootContext: "Contexto histórico: Las epístolas a Éfeso y Colosas enseñaban a familias reales a desactivar el orgullo cotidiano antes de que se pusiera el sol.",
    modes: {
      cercano: {
        ref: "Efesios 4:26-27",
        body: "Dejar que la herida se enfríe toda la noche levanta muros innecesarios. Dar el primer paso no es perder la razón: es cuidar a quienes más amas.",
        step: "Acércate hoy con sencillez y di: “No debí hablarte con ese tono, quiero escucharte.”"
      },
      reflexivo: {
        ref: "Santiago 1:19",
        body: "La prisa por justificarnos apaga la ternura. Cuando eliges ser pronto para oír y tardo para responder, la gracia baja la tensión y abre espacio para escucharse.",
        step: "En tu próxima conversación en casa, escucha hasta el final sin interrumpir."
      },
      estudioso: {
        ref: "Colosenses 3:15",
        body: "Que la eirēnē de Cristo gobierne significa dejar que su gracia actúe como árbitro cuando el orgullo quiere tener la última palabra.",
        step: "Propón un gesto breve de paz esta misma noche antes de cerrar el día."
      }
    }
  }
};

const MOMENTS = [
  {
    tag: "Tiempo 01 · Honestidad sin juicio",
    title: "Un lugar tranquilo donde no hace falta fingir",
    scripture: "“Llego al final del día sin fuerzas y con miedo de fallar en casa. No sé ni por dónde empezar a orar.”",
    note: "Primordio recibe tu situación tal como está. Sin frases robóticas, sin reproches y sin prisa por darte una receta superficial.",
    chips: ["Voz cercana y sobria", "Privado en tu teléfono"]
  },
  {
    tag: "Tiempo 02 · Pasaje íntegro",
    title: "La Palabra leída en su marco original",
    scripture: "“Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar. Llevad mi yugo sobre vosotros...” · Mateo 11:28-30",
    note: "En lugar de recortar medio versículo fuera de lugar, lees el pasaje completo entendiendo a quién hablaba Jesús y por qué su yugo trae descanso y no peso religioso.",
    chips: ["Pasajes completos", "Gracia sobre condena"]
  },
  {
    tag: "Tiempo 03 · Idiomas originales",
    title: "Raíces hebreas y griegas al alcance de un toque",
    scripture: "anapauō (G373 · griego): dar alivio, permitir que alguien recupere el aliento tras un camino largo.",
    note: "Con un toque abres el significado real del término original en español claro, verificado sobre diccionarios bíblicos en hebreo y griego.",
    chips: ["Raíces verificadas", "Cero improvisación"]
  },
  {
    tag: "Tiempo 04 · Obediencia posible",
    title: "Un único paso para las próximas 24 horas",
    scripture: "Paso de hoy: Apaga las pantallas veinte minutos antes de dormir, respira en silencio y entrega en oración esa conversación pendiente.",
    note: "La fe aterriza en la vida real cuando dejas la saturación y cumples un paso pequeño, humano y observable hoy mismo.",
    chips: ["Acción concreta en 24 h", "Continúa en 21 días"]
  }
];

const STAGES_21 = [
  {
    range: [1, 7],
    title: "Raíz · Días 1 al 7",
    body: "Sales del piloto automático. Nombras la tensión real sin máscaras y anclas la mente durante una semana en un pasaje completo desde el Evangelio.",
    example: "Ejemplo real del día 3: Cinco minutos de silencio al despertar antes de mirar cualquier mensaje."
  },
  {
    range: [8, 14],
    title: "Práctica · Días 8 al 14",
    body: "La verdad pasa de la mente a tus gestos diarios: cómo descansas, cómo respondes bajo presión en casa y qué decides soltar a tiempo.",
    example: "Ejemplo real del día 11: Escuchar completo a tu cónyuge o a un hijo hoy sin mirar el teléfono."
  },
  {
    range: [15, 21],
    title: "Consolidación · Días 15 al 21",
    body: "El paso deja de ser un esfuerzo aislado y se vuelve parte de tu ritmo. Al día 21 evalúas con calma cuánto ayudó (Mucho, Algo o Poco), sin culpa.",
    example: "Ejemplo real del día 21: Cerrar la tercera semana agradeciendo el camino recorrido y eligiendo qué hábito conservar."
  }
];

const POSTCARDS = [
  {
    kicker: "PARA ESTA NOCHE",
    quote: "No te falta fe por llegar agotado a la noche.",
    sub: "Un refugio para lo que no puedes cargar solo."
  },
  {
    kicker: "PAUSA NECESARIA",
    quote: "Bajar la velocidad también es obedecer.",
    sub: "Cinco minutos en silencio valen más que una hora de ruido."
  },
  {
    kicker: "SOLO POR HOY",
    quote: "No necesitas cambiar tu vida hoy. Solo dar un paso honesto.",
    sub: "Donde la crisis se convierte en un nuevo hábito."
  },
  {
    kicker: "ACOMPAÑAMIENTO",
    quote: "Un refugio para lo que no puedes cargar solo.",
    sub: "La Escritura en su sentido original para tu vida diaria."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroMediaAndParticles();
  initPhoneExperience();
  initContrastSwitch();
  initChoreoMoments();
  initHabitArc21();
  initPostcardGallery();
  initPricingAndPastoralLinks();
  initAccessibleFaq();
  initScrollReveal();
});

/* ---------- 1. Navegación, Progreso y Barra Flotante ---------- */
function initNavigation() {
  const topbar = document.getElementById("topbar");
  const line = document.getElementById("readingLine");
  const floatCta = document.getElementById("mobileFloatCta");
  const burger = document.getElementById("burgerBtn");
  const sheet = document.getElementById("mobileSheet");
  const hero = document.getElementById("inicio");
  const closing = document.getElementById("cierre");
  const privacy = document.getElementById("privacidad");
  const denseSections = Array.from(
    document.querySelectorAll("#contraste, #metodo, #camino, #filosofia, #iglesias, #preguntas, #privacidad")
  );
  const trackedBottomObstacles = Array.from(
    document.querySelectorAll("main h2, main h3, .p-dot, .finish-btn, .postcard-actions, .s-pill, .t-tab, .tier-card .btn, .faq-trigger")
  );

  let lastScrollY = window.scrollY;
  let scrollingUp = false;
  let readingInteractionHold = false;

  const updateFloatCta = () => {
    if (!floatCta) return;
    const vh = window.innerHeight;
    const heroVisible = hero ? hero.getBoundingClientRect().bottom > 96 : window.scrollY < 560;
    const nearClosing = closing ? closing.getBoundingClientRect().top <= vh * 0.92 : false;
    const menuOpen = burger ? burger.getAttribute("aria-expanded") === "true" : false;
    const inDenseReading = denseSections.some((sec) => {
      const rect = sec.getBoundingClientRect();
      return rect.top < vh * 0.72 && rect.bottom > vh * 0.28;
    });
    const inPrivacyZone = privacy
      ? (() => {
          const rect = privacy.getBoundingClientRect();
          return rect.top < vh * 0.85 && rect.bottom > 110;
        })()
      : false;
    const overlapsBottom = trackedBottomObstacles.some((el) => {
      if (el.offsetParent === null) return false;
      const rect = el.getBoundingClientRect();
      return rect.top < vh - 8 && rect.bottom > vh - 76;
    });

    const show =
      !heroVisible &&
      !nearClosing &&
      !menuOpen &&
      !inPrivacyZone &&
      !readingInteractionHold &&
      !(scrollingUp && inDenseReading) &&
      !overlapsBottom;

    floatCta.classList.toggle("is-shown", show);
    floatCta.setAttribute("aria-hidden", String(!show));
  };

  const onScroll = () => {
    const y = window.scrollY;
    const delta = y - lastScrollY;
    if (delta < -4) scrollingUp = true;
    if (delta > 6) scrollingUp = false;
    if (delta > 16) readingInteractionHold = false;
    lastScrollY = y;

    if (topbar) topbar.classList.toggle("is-scrolled", y > 24);

    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (line && total > 0) {
      line.style.width = `${Math.min(100, (y / total) * 100)}%`;
    }

    updateFloatCta();
  };

  document.querySelectorAll('.t-tab, .c-step, .s-pill, .faq-trigger, a[href^="#"]').forEach((el) => {
    el.addEventListener("click", () => {
      readingInteractionHold = true;
      updateFloatCta();
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateFloatCta, { passive: true });
  onScroll();

  if (burger && sheet) {
    const closeMenu = () => {
      burger.setAttribute("aria-expanded", "false");
      sheet.hidden = true;
      updateFloatCta();
    };

    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      sheet.hidden = open;
      updateFloatCta();
    });

    sheet.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        closeMenu();
        burger.focus();
      }
    });
  }
}

/* ---------- 2. Video opcional + partículas doradas (prefers-reduced-motion) ---------- */
function initHeroMediaAndParticles() {
  const canvas = document.getElementById("lightDustCanvas");
  const photo = document.getElementById("heroPhoto");
  const video = document.getElementById("heroVideo");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let reduced = motionQuery.matches;

  const syncVideoMotion = () => {
    if (!video) return;
    if (reduced) {
      video.pause();
      video.removeAttribute("autoplay");
      video.classList.remove("is-playing");
      return;
    }
    const optionalSrc = (video.dataset.videoSrc || "").trim();
    if (optionalSrc && !video.getAttribute("src")) {
      video.src = optionalSrc;
      video.addEventListener("canplay", () => {
        if (!reduced) video.classList.add("is-playing");
      }, { once: true });
    }
    if (video.getAttribute("src")) {
      video.play().catch(() => {});
    }
  };

  syncVideoMotion();

  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let inView = true;
  let rafId = 0;

  const resize = () => {
    w = canvas.width = canvas.offsetWidth || 1440;
    h = canvas.height = canvas.offsetHeight || 900;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const motes = Array.from({ length: 24 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.9 + Math.random() * 1.8,
    vx: 0.00008 + Math.random() * 0.00013,
    vy: -0.00006 - Math.random() * 0.00011,
    a: 0.14 + Math.random() * 0.32,
    phase: Math.random() * Math.PI * 2
  }));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (video && video.getAttribute("src")) {
        if (inView && !reduced) video.play().catch(() => {});
        else video.pause();
      }
    });
    io.observe(canvas);
  }

  let t = 0;
  const tick = () => {
    if (reduced) {
      ctx.clearRect(0, 0, w, h);
      rafId = 0;
      return;
    }
    if (inView && w > 0 && h > 0) {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);

      const beam = ctx.createLinearGradient(w * 0.15, 0, w * 0.85, h * 0.9);
      beam.addColorStop(0, "rgba(197, 178, 110, 0.07)");
      beam.addColorStop(0.5, "rgba(197, 178, 110, 0.024)");
      beam.addColorStop(1, "rgba(19, 32, 24, 0)");
      ctx.fillStyle = beam;
      ctx.fillRect(0, 0, w, h);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.x > 1.04) m.x = -0.04;
        if (m.y < -0.04) m.y = 1.04;
        const pulse = m.a * (0.65 + 0.35 * Math.sin(t + m.phase));
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 198, 134, ${pulse.toFixed(3)})`;
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(tick);
  };

  if (!reduced) {
    rafId = requestAnimationFrame(tick);
  }

  motionQuery.addEventListener("change", (e) => {
    reduced = e.matches;
    syncVideoMotion();
    if (reduced) {
      if (rafId) cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, w, h);
      if (photo) photo.style.transform = "scale(1.05)";
    } else if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  });

  if (photo) {
    window.addEventListener("scroll", () => {
      if (reduced) return;
      const y = Math.min(window.scrollY, 680);
      photo.style.transform = `scale(1.05) translate3d(0, ${y * 0.11}px, 0)`;
    }, { passive: true });
  }
}

/* ---------- 3. Mockup Interactivo y Raíz Original ---------- */
function initPhoneExperience() {
  let currentTopic = "finanzas";
  let currentMode = "cercano";

  const chassis = document.getElementById("phoneChassis");
  const confessionEl = document.getElementById("pConfession");
  const cardEl = document.getElementById("pReadingCard");
  const sliderPill = document.getElementById("pSliderPill");
  const sheet = document.getElementById("pVerseSheet");
  const sheetCode = document.getElementById("sheetStrongCode");
  const sheetTitle = document.getElementById("sheetTitle");
  const sheetMeaning = document.getElementById("sheetMeaning");
  const sheetContext = document.getElementById("sheetContext");
  const sheetClose = document.getElementById("sheetCloseBtn");

  const setRootExpanded = (expanded) => {
    const rootBtn = document.getElementById("openRootBtn");
    if (rootBtn) rootBtn.setAttribute("aria-expanded", String(expanded));
  };

  const openSheet = () => {
    const t = TOPICS[currentTopic];
    sheetCode.textContent = t.rootCode;
    sheetTitle.textContent = t.rootTitle;
    sheetMeaning.textContent = t.rootMeaning;
    sheetContext.textContent = t.rootContext;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    setRootExpanded(true);
    if (sheetClose) sheetClose.focus();
  };

  const closeSheet = (returnFocus = false) => {
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    setRootExpanded(false);
    if (returnFocus) {
      document.getElementById("openRootBtn")?.focus();
    }
  };

  const render = (animate = false) => {
    const t = TOPICS[currentTopic];
    const m = t.modes[currentMode];

    const apply = () => {
      confessionEl.textContent = t.confession;
      cardEl.innerHTML = `
        <div class="rc-top">
          <strong>${m.ref}</strong>
          <button
            class="rc-root-btn"
            type="button"
            id="openRootBtn"
            aria-expanded="false"
            aria-controls="pVerseSheet"
            title="Ver significado en el idioma original"
          >
            <span>${t.rootCode}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
        <p class="rc-body">${m.body}</p>
        <div class="rc-step">
          <b>Paso de 24 horas</b>
          ${m.step}
        </div>
      `;
      document.getElementById("openRootBtn")?.addEventListener("click", openSheet);
      cardEl.classList.remove("is-fading");
    };

    if (animate) {
      cardEl.classList.add("is-fading");
      setTimeout(apply, 145);
    } else {
      apply();
    }
  };

  document.querySelectorAll(".p-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".p-pill").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      currentTopic = btn.dataset.topic;
      closeSheet(false);
      render(true);
    });
  });

  document.querySelectorAll(".p-mode").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".p-mode").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentMode = btn.dataset.mode;
      const idx = Number(btn.dataset.idx);
      if (sliderPill) sliderPill.style.transform = `translateX(${idx * 100}%)`;
      closeSheet(false);
      render(true);
    });
  });

  if (sheetClose) {
    sheetClose.addEventListener("click", () => closeSheet(true));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet?.classList.contains("is-open")) {
      closeSheet(true);
    }
  });

  if (chassis && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    chassis.addEventListener("mousemove", (e) => {
      const r = chassis.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      chassis.style.transform = `perspective(950px) rotateY(${px * 4}deg) rotateX(${py * -4}deg)`;
    });
    chassis.addEventListener("mouseleave", () => {
      chassis.style.transform = "";
    });
  }

  render(false);
}

/* ---------- 5. Contraste Interactivo ---------- */
function initContrastSwitch() {
  const grid = document.getElementById("transformGrid");
  const tabs = Array.from(document.querySelectorAll(".t-tab"));
  if (!tabs.length) return;

  const activateTab = (targetTab, userInitiated) => {
    tabs.forEach((t) => {
      const active = t === targetTab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      t.tabIndex = active ? 0 : -1;
    });
    if (grid && targetTab.dataset.view) {
      grid.dataset.active = targetTab.dataset.view;
      if (userInitiated && window.innerWidth <= 860 && grid.getBoundingClientRect().top < 84) {
        const showcase = grid.closest(".transform-showcase") || grid;
        const targetY = Math.max(0, showcase.getBoundingClientRect().top + window.scrollY - 88);
        window.scrollTo({
          top: targetY,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      }
    }
  };

  const initialActive = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];
  activateTab(initialActive, false);

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      activateTab(tab, true);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const nextIdx =
        e.key === "ArrowRight"
          ? (idx + 1) % tabs.length
          : (idx - 1 + tabs.length) % tabs.length;
      tabs[nextIdx].focus();
      activateTab(tabs[nextIdx], true);
    });
  });
}

/* ---------- 6. Cuatro Tiempos Coreografiados ---------- */
function initChoreoMoments() {
  const win = document.getElementById("choreoWindow");
  const steps = document.querySelectorAll(".c-step");
  if (!win) return;

  const render = (idx, animate = false) => {
    const m = MOMENTS[idx];
    const apply = () => {
      win.innerHTML = `
        <span class="cw-tag">${m.tag}</span>
        <h3>${m.title}</h3>
        <blockquote class="cw-scripture">${m.scripture}</blockquote>
        <p class="cw-note">${m.note}</p>
        <div class="cw-footer">
          ${m.chips.map((c) => `<span class="cw-chip">${c}</span>`).join("")}
        </div>
      `;
      win.classList.remove("is-swapping");
    };
    if (animate) {
      win.classList.add("is-swapping");
      setTimeout(apply, 150);
    } else {
      apply();
    }
  };

  steps.forEach((btn) => {
    btn.addEventListener("click", () => {
      steps.forEach((s) => {
        s.classList.remove("is-active");
        s.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      render(Number(btn.dataset.moment), true);
    });
  });

  render(0, false);
}

/* ---------- 7. Viaje de 21 Días (3 Fases + IntersectionObserver) ---------- */
function initHabitArc21() {
  const arc = document.getElementById("daysArc");
  const box = document.getElementById("stageBox");
  const pills = document.querySelectorAll(".s-pill");
  const minis = document.querySelectorAll(".phase-mini");
  if (!arc || !box) return;

  arc.innerHTML = Array.from({ length: 21 }, (_, i) => `<span class="day-node" data-day="${i + 1}"></span>`).join("");
  const nodes = arc.querySelectorAll(".day-node");

  const selectStage = (idx, animate = false) => {
    const st = STAGES_21[idx];

    pills.forEach((p, i) => {
      const active = i === idx;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });

    minis.forEach((m, i) => {
      m.classList.toggle("is-current", i === idx);
    });

    nodes.forEach((n) => {
      const d = Number(n.dataset.day);
      n.classList.toggle("is-lit", d <= st.range[1]);
      n.classList.toggle("is-gold", d >= st.range[0] && d <= st.range[1]);
    });

    const apply = () => {
      box.innerHTML = `
        <h3>${st.title}</h3>
        <p>${st.body}</p>
        <div class="stage-example">${st.example}</div>
      `;
      box.classList.remove("is-fading");
    };

    if (animate) {
      box.classList.add("is-fading");
      setTimeout(apply, 140);
    } else {
      apply();
    }
  };

  pills.forEach((p) => {
    p.addEventListener("click", () => selectStage(Number(p.dataset.stage), true));
  });

  minis.forEach((m) => {
    m.style.cursor = "pointer";
    m.addEventListener("click", () => selectStage(Number(m.dataset.phaseCard), true));
  });

  selectStage(0, false);

  // Al entrar #camino en pantalla, anima suavemente los primeros 7 nodos
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        nodes.forEach((n, i) => {
          if (i < 7) {
            n.style.transitionDelay = `${i * 35}ms`;
          }
        });
        setTimeout(() => {
          nodes.forEach((n) => { n.style.transitionDelay = "0ms"; });
        }, 450);
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(arc);
  }
}

/* ---------- 8. Galería Visual de Postales con Emblema WebP Optimizado ---------- */
function initPostcardGallery() {
  const canvas = document.getElementById("postcardCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const toast = document.getElementById("postcardToast");

  let index = 0;
  let finish = "emerald";

  const emblemImg = new Image();
  emblemImg.src = "assets/emblem-384.webp";

  const drawWrapped = (text, x, y, maxW, lineH) => {
    const words = text.split(" ");
    const lines = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    const startY = y - ((lines.length - 1) * lineH) / 2;
    lines.forEach((l, i) => ctx.fillText(l, x, startY + i * lineH));
  };

  const draw = () => {
    const w = canvas.width;
    const h = canvas.height;
    const card = POSTCARDS[index];
    const isDark = finish === "emerald";

    if (isDark) {
      const g = ctx.createRadialGradient(w * 0.5, h * 0.22, 40, w * 0.5, h * 0.5, h * 0.85);
      g.addColorStop(0, "#1d3124");
      g.addColorStop(0.5, "#132018");
      g.addColorStop(1, "#0b140f");
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = "#FAF8F4";
    }
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = isDark ? "rgba(197, 178, 110, 0.44)" : "rgba(107, 88, 37, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, w - 104, h - 104);

    if (emblemImg.complete && emblemImg.naturalWidth > 0) {
      const sz = 188;
      ctx.save();
      ctx.shadowColor = isDark ? "rgba(0, 0, 0, 0.5)" : "rgba(19, 32, 24, 0.16)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(emblemImg, (w - sz) / 2, 118, sz, sz);
      ctx.restore();
    }

    ctx.textAlign = "center";

    ctx.fillStyle = isDark ? "#D8C686" : "#6B5825";
    ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
    if ("letterSpacing" in ctx) ctx.letterSpacing = "5px";
    ctx.fillText(card.kicker, w / 2, 366);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

    ctx.fillStyle = isDark ? "#FAF8F4" : "#132018";
    ctx.font = '500 80px "Newsreader", Georgia, serif';
    drawWrapped(`“${card.quote}”`, w / 2, h / 2 + 30, w - 190, 102);

    ctx.fillStyle = isDark ? "#C5B26E" : "#6B5825";
    ctx.fillRect(w / 2 - 48, h - 300, 96, 2.5);

    ctx.fillStyle = isDark ? "rgba(250, 248, 244, 0.86)" : "#3D4A42";
    ctx.font = '400 33px "Plus Jakarta Sans", sans-serif';
    drawWrapped(card.sub, w / 2, h - 224, w - 200, 44);

    ctx.fillStyle = isDark ? "#D8C686" : "#132018";
    ctx.font = '600 44px "Newsreader", Georgia, serif';
    ctx.fillText("Primordio", w / 2, h - 124);
  };

  let touchStartX = 0;
  canvas.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  canvas.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) {
      index = dx < 0
        ? (index + 1) % POSTCARDS.length
        : (index - 1 + POSTCARDS.length) % POSTCARDS.length;
      syncDots();
      draw();
    }
  }, { passive: true });

  const syncDots = () => {
    document.querySelectorAll(".p-dot").forEach((d, i) => {
      const active = i === index;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-selected", String(active));
    });
  };

  emblemImg.addEventListener("load", draw);
  document.fonts?.ready.then(draw);
  draw();

  document.querySelectorAll(".p-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      index = Number(dot.dataset.card);
      syncDots();
      draw();
    });
  });

  document.getElementById("prevCardBtn")?.addEventListener("click", () => {
    index = (index - 1 + POSTCARDS.length) % POSTCARDS.length;
    syncDots();
    draw();
  });

  document.getElementById("nextCardBtn")?.addEventListener("click", () => {
    index = (index + 1) % POSTCARDS.length;
    syncDots();
    draw();
  });

  document.querySelectorAll(".finish-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".finish-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      finish = btn.dataset.finish;
      draw();
    });
  });

  const downloadPng = () => {
    const a = document.createElement("a");
    a.download = `primordio-postal-${index + 1}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
    toast.textContent = "Postal guardada en tu dispositivo.";
  };

  document.getElementById("downloadCardBtn")?.addEventListener("click", downloadPng);

  document.getElementById("shareNativeBtn")?.addEventListener("click", async () => {
    const card = POSTCARDS[index];
    try {
      const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
      const file = new File([blob], `primordio-${index + 1}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Primordio",
          text: `“${card.quote}” · Primordio`
        });
        toast.textContent = "Postal compartida.";
        return;
      }
      if (navigator.share) {
        await navigator.share({
          title: "Primordio",
          text: `“${card.quote}” · Un refugio para lo que no puedes cargar solo.`,
          url: PRIMORDIO_CONFIG.appUrl
        });
        toast.textContent = "Enlace compartido.";
        return;
      }
    } catch {
      /* Si el usuario cancela el diálogo nativo, guardamos la imagen directamente */
    }
    downloadPng();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`“${card.quote}” · ${PRIMORDIO_CONFIG.appUrl}`).catch(() => {});
      toast.textContent = "Postal descargada y enlace oficial copiado.";
    }
  });
}

/* ---------- 9. Proyección Etapa 2 y Contacto Pastoral Configurable ---------- */
function initPricingAndPastoralLinks() {
  const amount = document.getElementById("proAmount");
  const note = document.getElementById("proNote");

  document.querySelectorAll(".cycle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cycle-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (btn.dataset.cycle === "annual") {
        amount.innerHTML = "$39.99<small> / año en Etapa 2</small>";
        note.textContent = "Referencia futura (menos de $3.35/mes). Hoy no se cobra ninguna suscripción en la app.";
      } else {
        amount.innerHTML = "$4.99<small> / mes en Etapa 2</small>";
        note.textContent = "Referencia mensual futura sin permanencia. Hoy el acceso en Beta es gratuito.";
      }
    });
  });

  // Configura WhatsApp pastoral solo si existe un número válido; de lo contrario conserva mailto funcional
  const rawPhone = (document.body.dataset.waPhone || PRIMORDIO_CONFIG.whatsappPhone || "").replace(/\D/g, "");
  if (rawPhone.length >= 10) {
    document.querySelectorAll(".js-pastoral-contact").forEach((link) => {
      const msg = link.dataset.waText || "Hola, me gustaría conocer Primordio para nuestra iglesia.";
      link.href = `https://wa.me/${rawPhone}?text=${encodeURIComponent(msg)}`;
      link.target = "_blank";
      link.rel = "noopener";
    });
  }
}

/* ---------- 10. Acordeón FAQ con aria-expanded ---------- */
function initAccessibleFaq() {
  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const item = btn.closest(".faq-item");
      const icon = btn.querySelector(".faq-icon");

      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
      if (item) item.classList.toggle("is-open", !expanded);
      if (icon) icon.textContent = expanded ? "+" : "−";
    });
  });
}

/* ---------- 11. Scroll Reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");

  const revealContainer = (container) => {
    if (!container) return;
    if (container.classList?.contains("reveal")) {
      container.classList.add("is-visible");
    }
    container.querySelectorAll?.(".reveal").forEach((el) => el.classList.add("is-visible"));
  };

  const revealForHash = (hashStr = window.location.hash) => {
    if (!hashStr || hashStr.length <= 1) return;
    try {
      const rawId = decodeURIComponent(hashStr.slice(1));
      const target = document.getElementById(rawId) || document.querySelector(hashStr);
      if (!target) return;
      const sec = target.closest("section") || (target.tagName === "SECTION" ? target : null);
      [target, sec, sec?.previousElementSibling, sec?.nextElementSibling]
        .filter(Boolean)
        .forEach(revealContainer);
    } catch {
      /* Hash inválido ignorado */
    }
  };

  revealForHash();
  window.addEventListener("hashchange", () => revealForHash());

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const href = anchor.getAttribute("href");
      revealForHash(href);
      requestAnimationFrame(() => setTimeout(() => revealForHash(href), 40));
    });
  });

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => {
    if (!el.classList.contains("is-visible")) io.observe(el);
  });
}
