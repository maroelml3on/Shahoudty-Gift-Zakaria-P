const PASSWORD = "واحد💪🏻";

const form = document.getElementById("unlockForm");
const input = document.getElementById("secret");
const error = document.getElementById("error");
const letter = document.getElementById("letter");
const shell = document.getElementById("giftShell");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const entered = input.value.trim().replace(/\s+/g, " ");

  if (entered !== PASSWORD) {
    error.textContent = "هممم... الكلمة مش مظبوطة، جربي تاني 💗";
    input.value = "";
    input.focus();
    return;
  }

  error.textContent = "";
  shell.classList.add("hidden");
  letter.classList.remove("hidden");
  letter.scrollIntoView({ behavior: "smooth", block: "start" });

  // تشغيل الموسيقى بعد ضغطة فتح الهدية؛ المتصفحات تمنع التشغيل التلقائي قبل تفاعل المستخدم.
  try {
    music.volume = 0.55;
    await music.play();
    musicToggle.textContent = "Ⅱ";
    musicToggle.setAttribute("aria-label", "إيقاف الموسيقى");
    musicStatus.textContent = "الموسيقى شغالة عشانك ♡";
  } catch (err) {
    musicStatus.textContent = "اضغطي زر الموسيقى لتشغيلها ♡";
    musicToggle.textContent = "▶";
  }
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.textContent = "Ⅱ";
      musicToggle.setAttribute("aria-label", "إيقاف الموسيقى");
      musicStatus.textContent = "الموسيقى شغالة عشانك ♡";
    } catch (err) {
      musicStatus.textContent = "تعذر تشغيل الموسيقى؛ جربي مرة تانية";
    }
  } else {
    music.pause();
    musicToggle.textContent = "▶";
    musicToggle.setAttribute("aria-label", "تشغيل الموسيقى");
    musicStatus.textContent = "الموسيقى متوقفة";
  }
});

document.getElementById("again").addEventListener("click", () => {
  music.pause();
  music.currentTime = 0;
  letter.classList.add("hidden");
  shell.classList.remove("hidden");
  input.value = "";
  musicToggle.textContent = "▶";
  musicStatus.textContent = "الموسيقى متوقفة";
  input.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});