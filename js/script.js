/* =========================================================
   دعوة خطوبة — خالد & آية
   عدّل بياناتك هنا فقط، ومفيش داعي تدوّر في باقي الملفات
   ========================================================= */

const CONFIG = {
  groomName: "خالد",                     // اسم العريس
  brideName: "آية",                      // اسم العروسة
  groomNameEn: "Khaled",                 // اسم العريس (لاتيني - اختياري)
  brideNameEn: "Aya",                    // اسم العروسة (لاتيني - اختياري)

  eventDate: "2026-10-10",               // تاريخ الخطوبة YYYY-MM-DD
  eventDateDisplay: "١٠ أكتوبر ٢٠٢٦",     // التاريخ بصيغة عربية للعرض (الصفحة الثانية)
  eventDateShort: "10.10.2026",          // التاريخ بالإنجليزي لشاشة الغلاف
  dayName: "السبت",                       // اسم اليوم

  eventTime: "8:00 PM",                  // وقت الخطوبة
  eventTimeDisplay: "٨ مساءً",             // الوقت بصيغة عربية للعرض
  hourLabel: "الساعة ٨",                  // نص مختصر للوقت

  venue: "قاعة المازا",                   // اسم المكان
  address: "أمام جامعة المنصورة",          // العنوان
  mapsUrl: "",                            // رابط Google Maps (اتركه فارغًا لإخفاء الزر)

  invitationText: "بكل مودة و حب بدعوتكم لحضور", // نص الدعوة (من غير كلمة "نتشرف" لأنها ظاهرة كعنوان منفصل فوقها)
  occasionText: "حفل خطوبة",
  duaText: "و ذلك بمشيئة الله تعالى",
};

/* ---------------------------------------------------------
   حقن البيانات في الصفحة
--------------------------------------------------------- */
function injectContent() {
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  set("groomNameEn", CONFIG.groomNameEn || CONFIG.groomName);
  set("brideNameEn", CONFIG.brideNameEn || CONFIG.brideName);
  set("coverDate", CONFIG.eventDateShort);

  set("subLine", CONFIG.invitationText);
  set("occasionLine", CONFIG.occasionText);

  set("groomName", CONFIG.groomName);
  set("brideName", CONFIG.brideName);

  set("duaLine", CONFIG.duaText);

  set("dateLine", `${CONFIG.dayName} ${CONFIG.eventDateDisplay}`);
  set("timeLine", CONFIG.eventTimeDisplay);
  set("placeLine", `${CONFIG.venue} — ${CONFIG.address}`);

  document.title = `دعوة خطوبة — ${CONFIG.groomName} & ${CONFIG.brideName}`;

  const mapsBtn = document.getElementById("mapsBtn");
  if (mapsBtn && CONFIG.mapsUrl) {
    mapsBtn.href = CONFIG.mapsUrl;
    mapsBtn.style.display = "inline-flex";
  }
}

/* ---------------------------------------------------------
   حركة الظهور عند فتح الصفحة (شاشة الغلاف)
--------------------------------------------------------- */
function playCoverIntro() {
  const ids = [
    ".cover .floral--tl",
    ".cover .floral--tr",
    ".cover__chandelier",
    ".cover__monogram",
    ".cover__names",
    ".cover__date",
    ".cover .floral--bl",
    ".cover .floral--br",
    "#scrollHint",
  ];
  ids.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    window.setTimeout(() => {
      el.classList.add("is-visible");
    }, i === 6 || i === 7 ? 300 : 0); // florals bottom appear slightly after top
  });
}

/* ---------------------------------------------------------
   حركة الظهور التدريجي عند التمرير (Scroll Reveal)
--------------------------------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal, .main .floral");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Array.from(revealEls).indexOf(el) % 6 * 90;
          window.setTimeout(() => el.classList.add("is-visible"), delay);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -120px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   زر / تمرير للانتقال من الغلاف للدعوة
--------------------------------------------------------- */
function initScrollHint() {
  const hint = document.getElementById("scrollHint");
  const mainSection = document.getElementById("mainInvite");
  if (!hint || !mainSection) return;

  hint.style.cursor = "pointer";
  hint.addEventListener("click", () => {
    mainSection.scrollIntoView({ behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   لمسة مفاجئة: بتلات ورد بتتساقط بهدوء لحظة فتح الظرف
--------------------------------------------------------- */
function spawnPetals(count = 18) {
  const layer = document.getElementById("petalLayer");
  if (!layer) return;

  const colors = ["#7d2c3b", "#a5495a", "#e8c9c2", "#d9a8a3"];

  // نحصر سقوط البتلات في عرض بطاقة الدعوة نفسها بدل عرض الشاشة كله على الشاشات الكبيرة
  const cardMaxWidth = 460;
  const viewportWidth = window.innerWidth;
  const centerLeft = Math.max(0, (viewportWidth - cardMaxWidth) / 2);
  const spawnWidth = Math.min(cardMaxWidth, viewportWidth);

  for (let i = 0; i < count; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";

    const size = 7 + Math.random() * 8;
    const duration = 3.2 + Math.random() * 2.6;
    const delay = Math.random() * 1.4;
    const drift = Math.random() * 100 - 50;
    const rot = Math.random() * 360;

    petal.style.left = centerLeft + Math.random() * spawnWidth + "px";
    petal.style.width = size + "px";
    petal.style.height = size * 1.35 + "px";
    petal.style.background = colors[Math.floor(Math.random() * colors.length)];
    petal.style.animationDuration = duration + "s";
    petal.style.animationDelay = delay + "s";
    petal.style.setProperty("--drift", drift + "px");
    petal.style.setProperty("--rot", rot + "deg");

    petal.addEventListener("animationend", () => petal.remove());
    layer.appendChild(petal);
  }
}

/* ---------------------------------------------------------
   بوابة الظرف — فتح الدعوة + تشغيل الموسيقى
--------------------------------------------------------- */
function initEnvelopeGate() {
  const gate = document.getElementById("envelopeGate");
  const envelope = document.getElementById("envelope");
  const openBtn = document.getElementById("openBtn");
  const invitation = document.getElementById("invitation");
  const audio = document.getElementById("bgAudio");
  const soundToggle = document.getElementById("soundToggle");

  if (!gate || !openBtn || !invitation) return;

  let opened = false;

  openBtn.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    // تشغيل الصوت لازم يبدأ فورًا جوه حدث الضغط عشان المتصفح يسمح بالتشغيل التلقائي
    if (audio) {
      audio.volume = 0.7;
      audio.play().catch(() => {
        /* لو المتصفح رفض التشغيل التلقائي، المستخدم يقدر يشغلها يدويًا بزرار الصوت */
      });
    }

    envelope.classList.add("is-open");
    spawnPetals(18);

    window.setTimeout(() => {
      gate.classList.add("is-hidden");
      document.body.classList.remove("gate-active");
      invitation.classList.add("is-visible");
      initScrollReveal();
      window.setTimeout(playCoverIntro, 150);
    }, 950);
  });

  if (soundToggle && audio) {
    soundToggle.addEventListener("click", () => {
      audio.muted = !audio.muted;
      document.getElementById("soundIconOn").style.display = audio.muted ? "none" : "block";
      document.getElementById("soundIconOff").style.display = audio.muted ? "block" : "none";
    });
  }
}

/* ---------------------------------------------------------
   تشغيل كل شيء بعد تحميل الصفحة
--------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  injectContent();
  initScrollHint();
  initEnvelopeGate();
});
