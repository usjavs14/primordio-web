/* =====================================================================
   PRIMORDIO — Coreografía Interactiva Master 2027
   ===================================================================== */

const APP_URL = "https://primordio.us-javs14.workers.dev";

/* ---------- Escenarios reales con Verse Sheet y raíces verificadas ---------- */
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
        body: "Escrito desde una celda y no desde la comodidad: cuando presentas tu necesidad con gratitud en vez de cargarla a oscuras, la paz de Dios monta guardia sobre tus pensamientos.",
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
        body: "En medio de una multitud urgente, Jesús apartó a sus discípulos a un lugar tranquilo para descansar un poco. Detenerse a tiempo también es obediencia.",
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
    rootContext: "Contexto histórico: Las cartas a Éfeso y Colosas enseñaban a familias reales a desactivar el orgullo cotidiano antes de que se pusiera el sol.",
    modes: {
      cercano: {
        ref: "Efesios 4:26-27",
        body: "Dejar que la herida se enfríe toda la noche levanta muros innecesarios. Dar el primer paso no es perder la razón: es cuidar a quienes más amas.",
        step: "Acércate hoy con sencillez y di: “No debí hablarte con ese tono, quiero escucharte.”"
      },
      reflexivo: {
        ref: "Santiago 1:19",
        body: "La prisa por justificarnos apaga la ternura. Cuando eliges ser pronto para oír y tardo para responder, la gracia desarma la tensión en minutos.",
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
    chips: ["10.358 pasajes completos", "Gracia sobre condena"]
  },
  {
    tag: "Tiempo 03 · Idiomas originales",
    title: "Raíces hebreas y griegas al alcance de un toque",
    scripture: "anapauō (G373 · griego): dar alivio, permitir que alguien recupere el aliento tras un camino largo.",
    note: "Con un toque abres el significado real del término original en español claro, verificado sobre léxicos bíblicos cerrados.",
    chips: ["19.570 raíces verificadas", "Cero improvisación"]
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
    example: "Ejemplo real de día 3: Cinco minutos de silencio al despertar antes de mirar cualquier mensaje."
  },
  {
    range: [8, 14],
    title: "Práctica · Días 8 al 14",
    body: "La verdad pasa de la mente a tus gestos diarios: cómo descansas, cómo respondes bajo presión en casa y qué decides soltar a tiempo.",
    example: "Ejemplo real de día 11: Escuchar completo a tu cónyuge o a un hijo hoy sin mirar el teléfono."
  },
  {
    range: [15, 21],
    title: "Consolidación · Días 15 al 21",
    body: "El paso deja de ser un esfuerzo aislado y se vuelve parte de tu ritmo. Al día 21 evalúas con calma cuánto ayudó (Mucho, Algo o Poco), sin culpa.",
    example: "Ejemplo real de día 21: Cerrar la semana agradeciendo el camino recorrido y eligiendo qué hábito conservar."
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
  initAmbientLightCanvas();
  initHeroCounters();
  initPhoneExperience();
  initContrastSwitch();
  initChoreoMoments();
  initHabitArc21();
  initPostcardGallery();
  initPricingSwitch();
  initScrollReveal();
});

/* ---------- 1. Navegación, Progreso y Barra Flotante ---------- */
function initNavigation() {
  const topbar = document.getElementById("topbar");
  const line = document.getElementById("readingLine");
  const floatCta = document.getElementById("mobileFloatCta");
  const burger = document.getElementById("burgerBtn");
  const sheet = document.getElementById("mobileSheet");
  const closing = document.getElementById("cierre");

  const onScroll = () => {
    const y = window.scrollY;
    topbar.classList.toggle("is-scrolled", y > 24);

    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (line && total > 0) {
      line.style.width = `${Math.min(100, (y / total) * 100)}%`;
    }

    if (floatCta) {
      const closingTop = closing ? closing.getBoundingClientRect().top : 9999;
      const show = y > 560 && closingTop > window.innerHeight * 0.75;
      floatCta.classList.toggle("is-shown", show);
      floatCta.setAttribute("aria-hidden", String(!show));
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger && sheet) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      sheet.hidden = open;
    });
    sheet.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        sheet.hidden = true;
      });
    });
  }
}

/* ---------- 2. Luz matinal y partículas doradas de santuario (60fps) ---------- */
function initAmbientLightCanvas() {
  const canvas = document.getElementById("lightDustCanvas");
  const photo = document.getElementById("heroPhoto");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let active = true;

  const resize = () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const motes = Array.from({ length: 26 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.9 + Math.random() * 1.9,
    vx: 0.00008 + Math.random() * 0.00014,
    vy: -0.00006 - Math.random() * 0.00012,
    a: 0.14 + Math.random() * 0.34,
    phase: Math.random() * Math.PI * 2
  }));

  const io = new IntersectionObserver((entries) => {
    active = entries[0].isIntersecting;
  });
  io.observe(canvas);

  let t = 0;
  const tick = () => {
    if (active && w > 0 && h > 0) {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);

      // Haz diagonal suave de luz cálida
      const beam = ctx.createLinearGradient(w * 0.15, 0, w * 0.85, h * 0.9);
      beam.addColorStop(0, "rgba(197, 178, 110, 0.07)");
      beam.addColorStop(0.5, "rgba(197, 178, 110, 0.025)");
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
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  if (photo) {
    window.addEventListener("scroll", () => {
      const y = Math.min(window.scrollY, 680);
      photo.style.transform = `scale(1.05) translate3d(0, ${y * 0.12}px, 0)`;
    }, { passive: true });
  }
}

/* ---------- 3. Contadores suaves en el Hero ---------- */
function initHeroCounters() {
  const els = document.querySelectorAll("[data-count]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  els.forEach((el) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const dur = 1250;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = val.toLocaleString("es-ES");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ---------- 4. Teléfono Interactivo + Verse Sheet ---------- */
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

  const openSheet = () => {
    const t = TOPICS[currentTopic];
    sheetCode.textContent = t.rootCode;
    sheetTitle.textContent = t.rootTitle;
    sheetMeaning.textContent = t.rootMeaning;
    sheetContext.textContent = t.rootContext;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
  };

  const closeSheet = () => {
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
  };

  const render = (animate = false) => {
    const t = TOPICS[currentTopic];
    const m = t.modes[currentMode];

    const apply = () => {
      confessionEl.textContent = t.confession;
      cardEl.innerHTML = `
        <div class="rc-top">
          <strong>${m.ref}</strong>
          <button class="rc-root-btn" type="button" id="openRootBtn" title="Ver raíz original">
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
      const rootBtn = document.getElementById("openRootBtn");
      if (rootBtn) rootBtn.addEventListener("click", openSheet);
      cardEl.classList.remove("is-fading");
    };

    if (animate) {
      cardEl.classList.add("is-fading");
      setTimeout(apply, 150);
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
      closeSheet();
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
      closeSheet();
      render(true);
    });
  });

  if (sheetClose) sheetClose.addEventListener("click", closeSheet);

  if (chassis && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    chassis.addEventListener("mousemove", (e) => {
      const r = chassis.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      chassis.style.transform = `perspective(950px) rotateY(${px * 4.2}deg) rotateX(${py * -4.2}deg)`;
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
  const tabs = document.querySelectorAll(".t-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      if (grid) grid.dataset.active = tab.dataset.view;
    });
  });
}

/* ---------- 6. Cuatro Tiempos Coreografiados ---------- */
function initChoreoMoments() {
  const win = document.getElementById("choreoWindow");
  const steps = document.querySelectorAll(".c-step");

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
      setTimeout(apply, 160);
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

/* ---------- 7. Arco de 21 Días ---------- */
function initHabitArc21() {
  const arc = document.getElementById("daysArc");
  const box = document.getElementById("stageBox");
  const pills = document.querySelectorAll(".s-pill");
  if (!arc || !box) return;

  arc.innerHTML = Array.from({ length: 21 }, (_, i) => `<span class="day-node" data-day="${i + 1}"></span>`).join("");
  const nodes = arc.querySelectorAll(".day-node");

  const render = (idx, animate = false) => {
    const st = STAGES_21[idx];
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
    p.addEventListener("click", () => {
      pills.forEach((x) => {
        x.classList.remove("is-active");
        x.setAttribute("aria-selected", "false");
      });
      p.classList.add("is-active");
      p.setAttribute("aria-selected", "true");
      render(Number(p.dataset.stage), true);
    });
  });

  render(0, false);
}

/* ---------- 8. Galería Visual de Postales con Logo Oficial ---------- */
function initPostcardGallery() {
  const canvas = document.getElementById("postcardCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const toast = document.getElementById("postcardToast");

  let index = 0;
  let finish = "emerald";

  const emblemImg = new Image();
  emblemImg.src = "assets/logo-emblem.png";
  const fullIconImg = new Image();
  fullIconImg.src = "assets/logo-1024.jpg";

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

    // Doble marco editorial fino en Oro Antiguo
    ctx.strokeStyle = isDark ? "rgba(197, 178, 110, 0.44)" : "rgba(197, 178, 110, 0.75)";
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, w - 104, h - 104);

    // Emblema original (Cruz de nogal + corona de espinas formando la P)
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

    // Kicker legible incluso en miniatura móvil
    ctx.fillStyle = isDark ? "#C5B26E" : "#2A4B42";
    ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
    if ("letterSpacing" in ctx) ctx.letterSpacing = "5px";
    ctx.fillText(card.kicker, w / 2, 366);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

    // Frase central en Newsreader de alto impacto
    ctx.fillStyle = isDark ? "#FAF8F4" : "#132018";
    ctx.font = '500 80px "Newsreader", Georgia, serif';
    drawWrapped(`“${card.quote}”`, w / 2, h / 2 + 30, w - 190, 102);

    // Filete oro
    ctx.fillStyle = "#C5B26E";
    ctx.fillRect(w / 2 - 48, h - 300, 96, 2.5);

    // Subtítulo cálido envuelto con nitidez
    ctx.fillStyle = isDark ? "rgba(250, 248, 244, 0.84)" : "#4B5950";
    ctx.font = '400 33px "Plus Jakarta Sans", sans-serif';
    drawWrapped(card.sub, w / 2, h - 224, w - 200, 44);

    // Marca limpia
    ctx.fillStyle = isDark ? "#D8C686" : "#132018";
    ctx.font = '600 44px "Newsreader", Georgia, serif';
    ctx.fillText("Primordio", w / 2, h - 124);
  };

  // Soporte táctil swipe izquierda/derecha en móvil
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
  fullIconImg.addEventListener("load", draw);
  document.fonts.ready.then(draw);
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
    toast.textContent = "Postal guardada en alta calidad.";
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
        toast.textContent = "Postal lista para enviar.";
        return;
      }
    } catch {
      /* Si el usuario cancela o el navegador no soporta archivos, cae a WhatsApp */
    }
    const text = `“${card.quote}”\n\nPrimordio: un refugio para lo que no puedes cargar solo.\n${APP_URL}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    toast.textContent = "Abriendo WhatsApp para compartir.";
  });
}

/* ---------- 9. Planes Anual / Mensual ---------- */
function initPricingSwitch() {
  const amount = document.getElementById("proAmount");
  const note = document.getElementById("proNote");
  document.querySelectorAll(".cycle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cycle-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (btn.dataset.cycle === "annual") {
        amount.innerHTML = "$39.99<small> / año</small>";
        note.textContent = "Menos de $3.35 al mes para profundizar sin límites cada día.";
      } else {
        amount.innerHTML = "$4.99<small> / mes</small>";
        note.textContent = "Flexibilidad mes a mes, cancelable en cualquier momento.";
      }
    });
  });
}

/* ---------- 10. Scroll Reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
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
    { threshold: 0.13 }
  );
  items.forEach((el) => io.observe(el));
}
