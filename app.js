// ข้อมูลสารานุกรมอนาโตมี่แต่ละส่วนของร่างกาย
const anatomyData = {
  head: {
    title: "ศีรษะ (Head)",
    subtitle: "โครงสร้างกะโหลกศีรษะ แนวสายตา อัตราส่วนดวงตา และการเอียงใบหน้า",
    underImage: "image/multi_angle_ref.png", // ใช้รูปหน้าหลายมุมเป็นตัวอย่าง
    topImage: "image/dummy_map.png",
    angles: [
      { name: "ด้านหน้า (Front)", pos: "0% 0%" },
      { name: "ด้านข้าง (Profile)", pos: "33.33% 0%" },
      { name: "เฉียง 45 องศา (3/4)", pos: "66.66% 0%" }
    ],
    videoSrc: "https://www.youtube.com/embed/a9g13a0rB68", // วิดีโอสอนวาดศีรษะ
    videoCaption: "วิดีโอสอนการขึ้นโครงสร้างศีรษะมนุษย์จาก Loomis Method ที่เป็นสากล",
    mistakeImage: "image/common_mistakes.png",
    mistakesList: [
      "วาดสัดส่วนของกะโหลกด้านหลังแบนเกินไป (กะโหลกศีรษะควรโค้งมนคล้ายไข่)",
      "ใบหูอยู่นอกระดับ (หูจะต้องอยู่ระดับเดียวกับเส้นคิ้วจนถึงฐานจมูกเสมอ)",
      "ดวงตาอยู่ชิดหน้าผากเกินไป (ระดับสายตาจะอยู่ตรงกึ่งกลางของความสูงศีรษะทั้งหมดพอดี)"
    ],
    landmark: "กระดูกเบ้าตา (Orbital Margin) และกระดูกขมับ (Temporal Line) เป็นจุดยึดแสงเงาที่สำคัญที่สุดเวลาแรเงาใบหน้า"
  },
  torso: {
    title: "ลำตัว (Torso)",
    subtitle: "กล้ามเนื้อหน้าอก แผ่นหลัง หน้าท้อง และสัดส่วนแกนกระดูกสันหลัง",
    underImage: "image/layer_toggle.png", // รูปกล้ามเนื้อลำตัวสไตล์อนิเมะเต็มตัว
    topImage: "image/layer_toggle.png", // สไลเดอร์ใช้เปรียบเทียบในตัวภาพเดียวกัน
    angles: [
      { name: "ครึ่งตัวบน (Upper Torso)", pos: "center top" },
      { name: "ด้านหลัง (Spine Curve)", pos: "center center" },
      { name: "เชิงกราน (Pelvis Zone)", pos: "center bottom" }
    ],
    videoSrc: "https://www.youtube.com/embed/EswgQ1L46v8", // วิดีโอสอนกล้ามเนื้อลำตัว
    videoCaption: "เทคนิคการแบ่งบล็อกรูปทรงลำตัว (Torso Box) แบบเข้าใจง่ายและการขยับบิดตัว",
    mistakeImage: "image/layer_toggle.png",
    mistakesList: [
      "ลืมใส่ความหนาของแผ่นอกและแนวเอียงของซี่โครง (ลำตัวมีมิติ 3 มิติไม่ใช่แผ่นเรียบ)",
      "วาดกระดูกสันหลังตรงเป็นเส้นตรงทื่อๆ (โครงกระดูกสันหลังมีความโค้งเป็นรูปตัว S อ่อนๆ เสมอ)",
      "กล้ามเนื้อคอ (Trapezius) แข็งทื่อ ไม่สโลปลงมาหาไหล่"
    ],
    landmark: "กระดูกไหปลาร้า (Clavicle) และแนวกระดูกหน้าอก (Sternum) เป็นเส้นแกนหลักสำหรับกำหนดระนาบไหล่และการเอียงตัว"
  },
  arms: {
    title: "แขน & ไหล่ (Arms)",
    subtitle: "แนวไหล่ ข้อศอก และความยืดหยุ่นของกล้ามเนื้อต้นแขน-ปลายแขน",
    underImage: "image/common_mistakes.png",
    topImage: "image/dummy_map.png",
    angles: [
      { name: "หัวไหล่ (Deltoid)", pos: "20% 20%" },
      { name: "ข้อศอก (Elbow Joint)", pos: "50% 50%" },
      { name: "ท่อนแขน (Forearm)", pos: "80% 80%" }
    ],
    videoSrc: "https://www.youtube.com/embed/n4z3sN7bYis", // สอนวาดแขน
    videoCaption: "เจาะลึกมัดกล้ามเนื้อแขนและการหมุนของกระดูกท่อนปลายแขน (Pronation & Supination)",
    mistakeImage: "image/common_mistakes.png",
    mistakesList: [
      "วาดแขนเป็นกระบอกตรงแด่ว (โครงสร้างแขนประกอบด้วยเส้นโค้งสลับไขว้แบบ S-Curve)",
      "ตำแหน่งข้อศอกสั้นหรือยาวเกินไป (ข้อศอกเมื่อปล่อยแขนตรงจะอยู่ในระดับระนาบเดียวกับสะดือเสมอ)",
      "การหมุนข้อพับแขนผิดระนาบกับหัวไหล่"
    ],
    landmark: "ปุ่มกระดูกข้อศอก (Olecranon) และปุ่มกระดูกข้อมือท่อนนอก (Ulna Head) จะมองเห็นเด่นชัดเสมอไม่ว่ากล้ามเนื้อเยอะแค่ไหน"
  },
  hands: {
    title: "มือ (Hands)",
    subtitle: "การกระจายของข้อนิ้วมือ อุ้งมือ และทิศทางของนิ้วโป้ง",
    underImage: "image/dummy_map.png",
    topImage: "image/multi_angle_ref.png",
    angles: [
      { name: "หลังมือ (Dorsal)", pos: "left top" },
      { name: "ฝ่ามือ (Palmar)", pos: "left center" },
      { name: "นิ้วกาง (Fingers Spread)", pos: "left bottom" }
    ],
    videoSrc: "https://www.youtube.com/embed/nKB4-X3tVwM", // สอนวาดมือ
    videoCaption: "การวิเคราะห์โครงสร้างมือเป็นรูปกล่องสี่เหลี่ยมและการเว้นระยะห่างข้อนิ้วมือ",
    mistakeImage: "image/common_mistakes.png",
    mistakesList: [
      "นิ้วมือทุกนิ้วยาวเท่ากันทั้งหมด (นิ้วมือมนุษย์จะมีความยาวลดหลั่นเป็นรูปพัดโค้ง)",
      "อุ้งนิ้วหัวแม่มือไม่มีมิติหนา (ฐานนิ้วโป้งมีมัดกล้ามเนื้อที่หนาและหมุนเข้าหาตัวได้อิสระ)",
      "ข้อมือใหญ่และกว้างเกินฝ่ามือ (ข้อมือจะบีบแคบลงกว่าฝ่ามือเสมอ)"
    ],
    landmark: "ข้อนิ้วมือ (Knuckles) จะทำมุมโค้งเป็นรูปครึ่งวงกลมเสมอ ไม่ได้เรียงเป็นแนวเส้นตรงราบ"
  },
  legs: {
    title: "สะโพก & ขา (Legs)",
    subtitle: "ข้อต่อสะโพก กล้ามเนื้อต้นขา น่อง และแนวโน้มศูนย์ถ่วง",
    underImage: "image/layer_toggle.png",
    topImage: "image/dummy_map.png",
    angles: [
      { name: "ต้นขา (Thigh)", pos: "center top" },
      { name: "ข้อเข่า (Patella Joint)", pos: "center center" },
      { name: "น่องขา (Calf Muscle)", pos: "center bottom" }
    ],
    videoSrc: "https://www.youtube.com/embed/hB2g6tA0RMs", // สอนวาดขา
    videoCaption: "การลากทิศทางเส้นน่องขาและโครงสร้างข้อต่อหัวเข่าที่ถูกต้องในท่าโพสต่างๆ",
    mistakeImage: "image/common_mistakes.png",
    mistakesList: [
      "น่องซ้ายขวาสูงเสมอกัน (น่องด้านนอกจะอยู่ในตำแหน่งสูงกว่าน่องด้านในเสมอ)",
      "เข่างอผิดด้านผิดธรรมชาติ (ข้อต่อเข่าสามารถงอพับไปด้านหลังได้เพียงทิศทางเดียว)",
      "วาดต้นขาตรงเกินไป (แนวสะโพกไปยังขาต้องเยื้องเฉียงเข้าหาแกนกลางของตัวเล็กน้อย)"
    ],
    landmark: "สะบ้าหัวเข่า (Patella) และปุ่มกระดูกเชิงกรานด้านหน้า (ASIS) เป็นจุดเริ่มแรกในการลากวัดความยาวขา"
  },
  feet: {
    title: "เท้า (Feet)",
    subtitle: "แนวอุ้งเท้า ข้อเท้า และการลงน้ำหนักที่ส้นเท้า",
    underImage: "image/dummy_map.png",
    topImage: "image/layer_toggle.png",
    angles: [
      { name: "มุมมองด้านหน้า", pos: "right top" },
      { name: "มุมมองด้านข้าง", pos: "right center" },
      { name: "มุมมองด้านหลังส้นเท้า", pos: "right bottom" }
    ],
    videoSrc: "https://www.youtube.com/embed/K8iC1R7sYf8", // สอนวาดเท้า
    videoCaption: "วิธีเปลี่ยนโครงสร้างเท้าเป็นลิ่มรูปสามเหลี่ยม และโครงสร้างนิ้วเท้าเวลาเกาะพื้น",
    mistakeImage: "image/common_mistakes.png",
    mistakesList: [
      "เท้าเป็นแผ่นแบนราบติดพื้น (เท้ามนุษย์มีส่วนโค้งของอุ้งเท้าด้านในที่เว้าลอยขึ้นเสมอ)",
      "ตาตุ่มอยู่ในระดับเดียวกัน (ตาตุ่มด้านนอกจะอยู่ในระดับต่ำกว่าตาตุ่มด้านในเสมอ)",
      "นิ้วเท้าเรียงแถวแนวราบตรงชิดกันเกินไป"
    ],
    landmark: "กระดูกส้นเท้า (Calcaneus) และกระดูกข้อเท้าตาตุ่ม (Ankle Bones) เป็นตัวกำหนดรูปทรงฐานรับน้ำหนักทั้งหมด"
  }
};

// 🌟 ตัวควบคุมแท็บหลัก (Main Navigation)
const navAnatomy = document.getElementById("nav-anatomy");
const navGesture = document.getElementById("nav-gesture");
const tabAnatomyContent = document.getElementById("tab-anatomy-content");
const tabGestureContent = document.getElementById("tab-gesture-content");

navAnatomy.addEventListener("click", (e) => {
  e.preventDefault();
  navAnatomy.classList.add("active");
  navGesture.classList.remove("active");
  tabAnatomyContent.classList.add("active");
  tabGestureContent.classList.remove("active");
  stopGestureTimer(); // หยุดเวลาสเกตช์ถ้าเปิดไว้
});

navGesture.addEventListener("click", (e) => {
  e.preventDefault();
  navGesture.classList.add("active");
  navAnatomy.classList.remove("active");
  tabGestureContent.classList.add("active");
  tabAnatomyContent.classList.remove("active");
});

// 🧠 ระบบจัดการ Anatomy Detail View
let currentPart = "head";
const partButtons = document.querySelectorAll(".btn-part");
const svgHotspots = document.querySelectorAll(".map-svg-overlay path");

function selectPart(partId) {
  if (!anatomyData[partId]) return;
  currentPart = partId;
  const data = anatomyData[partId];

  // อัปเดตสถานะปุ่ม
  partButtons.forEach(btn => {
    if (btn.dataset.part === partId) btn.classList.add("active");
    else btn.classList.remove("active");
  });

  // อัปเดตสถานะ SVG hotspots
  svgHotspots.forEach(path => {
    if (path.dataset.part === partId) path.classList.add("active");
    else path.classList.remove("active");
  });

  // เปลี่ยนชื่ออวัยวะและรายละเอียด
  document.getElementById("view-part-name").textContent = data.title;
  document.getElementById("view-part-subtitle").textContent = data.subtitle;
  document.getElementById("landmark-desc").textContent = data.landmark;

  // อัปเดตเลเยอร์เปรียบเทียบ (Layer Toggle)
  const imgUnder = document.getElementById("img-under-layer");
  const imgTop = document.getElementById("img-top-layer");
  
  if (partId === "torso") {
    // ในกรณีลำตัว ใช้ภาพเต็มตัวที่เป็น layer_toggle โดยตรง
    imgUnder.src = "image/layer_toggle.png";
    imgTop.src = "image/layer_toggle.png";
    
    // โชว์/สลับกล้ามเนื้อผิวได้จริง
    imgUnder.style.filter = "none";
    imgTop.style.filter = "hue-rotate(140deg) brightness(0.9)"; // ปรับสีภาพเพื่อจำลองเลเยอร์ผิวหนังเนื้อ
  } else {
    // อวัยวะอื่น ใช้ภาพอ้างอิงและภาพโครงร่างเปรียบเทียบ
    imgUnder.src = data.underImage;
    imgTop.src = data.topImage;
    imgUnder.style.filter = "none";
    imgTop.style.filter = "none";
  }
  resetSlider();

  // อัปเดตมุมมอง (Multi-Angle)
  const angleCards = document.querySelectorAll(".angle-card");
  angleCards.forEach((card, idx) => {
    if (data.angles[idx]) {
      card.style.display = "flex";
      card.querySelector("span").textContent = data.angles[idx].name;
      const img = card.querySelector("img");
      img.src = data.underImage;
      img.style.objectPosition = data.angles[idx].pos;
    } else {
      card.style.display = "none";
    }
  });
  // รีเซ็ตการ์ดแรกให้เป็นแอคทีฟ
  angleCards.forEach(c => c.classList.remove("active"));
  if (angleCards[0]) angleCards[0].classList.add("active");

  // อัปเดตวิดีโอแนะนำ
  const iframe = document.getElementById("video-frame");
  iframe.src = data.videoSrc;
  document.getElementById("video-caption").textContent = data.videoCaption;

  // อัปเดตข้อควรระวัง (Mistakes)
  document.getElementById("mistake-img-base").src = data.mistakeImage;
  document.getElementById("mistake-note-title").textContent = `ข้อควรระวังสำคัญสำหรับ${data.title}:`;
  const listContainer = document.getElementById("mistake-note-list");
  listContainer.innerHTML = "";
  data.mistakesList.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    listContainer.appendChild(li);
  });
}

// ผูกพฤติกรรมการคลิกในแถบปุ่มกดอวัยวะ
partButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    selectPart(btn.dataset.part);
  });
});

// ผูกพฤติกรรมการคลิกบนตัวหุ่น SVG Map Hotspots
svgHotspots.forEach(path => {
  path.addEventListener("click", () => {
    selectPart(path.dataset.part);
  });
});

// 🌟 ระบบควบคุมแท็บรอง (Layer / Angle / Video / Mistake)
const viewTabButtons = document.querySelectorAll(".view-tab-btn");
const viewPanels = document.querySelectorAll(".view-panel");

viewTabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    viewTabButtons.forEach(b => b.classList.remove("active"));
    viewPanels.forEach(p => p.classList.remove("active"));

    btn.classList.add("active");
    const targetTab = btn.dataset.tab;
    document.getElementById(`view-panel-${targetTab}`).classList.add("active");
  });
});

// 🌟 ตรรกะเลื่อนเปรียบเทียบ Layer Toggle Slider
const sliderBar = document.getElementById("slider-compare-bar");
const imgTopContainer = document.getElementById("img-top-layer-container");
const btnShowSlider = document.getElementById("btn-show-slider");
const btnShowMuscle = document.getElementById("btn-show-muscle");

function resetSlider() {
  sliderBar.value = 50;
  imgTopContainer.style.width = "50%";
  sliderBar.style.display = "block";
  btnShowSlider.classList.add("active");
  btnShowMuscle.classList.remove("active");
}

sliderBar.addEventListener("input", (e) => {
  const percentage = e.target.value;
  imgTopContainer.style.width = `${percentage}%`;
  btnShowSlider.classList.add("active");
  btnShowMuscle.classList.remove("active");
});

btnShowSlider.addEventListener("click", () => {
  resetSlider();
});

btnShowMuscle.addEventListener("click", () => {
  // สไลด์ให้เหลือ 0 เพื่อแสดงภาพ Under Layer (Muscle) 100%
  sliderBar.value = 0;
  imgTopContainer.style.width = "0%";
  sliderBar.style.display = "none";
  btnShowMuscle.classList.add("active");
  btnShowSlider.classList.remove("active");
});

// ตรรกะคลิกแท็บมุมมอง (Multi-Angle Grid)
const angleCards = document.querySelectorAll(".angle-card");
angleCards.forEach(card => {
  card.addEventListener("click", () => {
    angleCards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    
    // เปลี่ยนภาพใน Layer tab หลักเพื่อนำเสนอตามการโฟกัสมุม
    const imgUnder = document.getElementById("img-under-layer");
    const imgTop = document.getElementById("img-top-layer");
    const targetImg = card.querySelector("img").src;
    const targetPos = card.querySelector("img").style.objectPosition;

    imgUnder.src = targetImg;
    imgUnder.style.objectPosition = targetPos;
    imgTop.src = targetImg;
    imgTop.style.objectPosition = targetPos;
  });
});


// 🌟 ระบบจับเวลาฝึกสเกตช์ (Gesture Drawing Timer Workspace)
let imagePool = [
  "image/dummy_map.png",
  "image/multi_angle_ref.png",
  "image/layer_toggle.png",
  "image/common_mistakes.png"
];
let userUploadedImages = [];
let timerInterval = null;
let timeLeft = 30;
let isTimerRunning = false;
let isSoundEnabled = true;

const btnSound = document.getElementById("btn-sound");
const timerHud = document.getElementById("timer-hud");
const timerCount = document.getElementById("timer-count");
const btnTimerStart = document.getElementById("btn-timer-start");
const btnTimerStop = document.getElementById("btn-timer-stop");
const btnTimerNext = document.getElementById("btn-timer-next");
const gesturePlaceholder = document.getElementById("gesture-placeholder");
const gestureActiveImg = document.getElementById("gesture-active-img");
const timePresets = document.querySelectorAll(".btn-preset");
const uploadZone = document.getElementById("upload-zone");
const imageUploader = document.getElementById("image-uploader");
const uploadStatus = document.getElementById("upload-status");

// เปิด/ปิด เสียงแจ้งเตือน
btnSound.addEventListener("click", () => {
  isSoundEnabled = !isSoundEnabled;
  btnSound.classList.toggle("active", isSoundEnabled);
});

// เล่นเสียงแจ้งเตือนผ่าน Web Audio API
function playAlertBeep(frequency = 880, duration = 0.15) {
  if (!isSoundEnabled) return;
  
  // ลองเรียกใช้ HTML5 audio ก่อน
  const audio = document.getElementById("beep-sound");
  if (audio && audio.play) {
    audio.currentTime = 0;
    audio.play().catch(() => {
      // หากถูกบล็อกเบราว์เซอร์ ให้สร้างเสียงด้วย Web Audio API
      playWebAudioBeep(frequency, duration);
    });
  } else {
    playWebAudioBeep(frequency, duration);
  }
}

function playWebAudioBeep(frequency, duration) {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency; // เฮิรตซ์ (880 = A5)
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
  } catch (err) {
    console.log("Audio API not supported or blocked");
  }
}

// เลือกเวลาตั้งค่า
timePresets.forEach(preset => {
  preset.addEventListener("click", () => {
    if (isTimerRunning) return; // ห้ามแก้ระหว่างรันตัวนับ
    timePresets.forEach(p => p.classList.remove("active"));
    preset.classList.add("active");
    timeLeft = parseInt(preset.dataset.time);
    timerCount.textContent = timeLeft;
  });
});

// เริ่มจับเวลา
function startGestureTimer() {
  const activePreset = document.querySelector(".btn-preset.active");
  if (!isTimerRunning) {
    timeLeft = parseInt(activePreset.dataset.time);
  }
  
  isTimerRunning = true;
  timerCount.textContent = timeLeft;
  timerHud.style.display = "flex";
  gesturePlaceholder.style.display = "none";
  gestureActiveImg.style.display = "block";
  
  // คัดเลือกรูปแรกถ้ายังไม่เปิดรูป
  if (!gestureActiveImg.src || gestureActiveImg.style.display === "none") {
    nextGestureImage();
  }

  btnTimerStart.style.display = "none";
  btnTimerStop.style.display = "flex";
  btnTimerNext.style.display = "flex";

  // ล้างลูปเก่า
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    timerCount.textContent = timeLeft;

    // สัญญาณเตือนวิสุดท้าย
    if (timeLeft <= 3 && timeLeft > 0) {
      playAlertBeep(600, 0.08);
    }

    if (timeLeft <= 0) {
      playAlertBeep(1000, 0.4);
      nextGestureImage();
      timeLeft = parseInt(activePreset.dataset.time);
      timerCount.textContent = timeLeft;
    }
  }, 1000);
}

// หยุดจับเวลาชั่วคราว
function stopGestureTimer() {
  isTimerRunning = false;
  clearInterval(timerInterval);
  btnTimerStart.style.display = "flex";
  btnTimerStop.style.display = "none";
}

// เปลี่ยนรูปภาพถัดไป
function nextGestureImage() {
  // รวมคลังภาพเริ่มต้นกับภาพที่ยูสเซอร์อัปโหลด
  const allImages = [...imagePool, ...userUploadedImages];
  if (allImages.length === 0) return;

  let randomIndex = Math.floor(Math.random() * allImages.length);
  // หลีกเลี่ยงภาพซ้ำแบบสุ่มได้ภาพเดิม
  if (allImages.length > 1 && gestureActiveImg.src.includes(allImages[randomIndex])) {
    randomIndex = (randomIndex + 1) % allImages.length;
  }
  
  // แอนิเมชันเปลี่ยนภาพ
  gestureActiveImg.style.opacity = 0;
  setTimeout(() => {
    gestureActiveImg.src = allImages[randomIndex];
    gestureActiveImg.style.opacity = 1;
  }, 200);
}

// ปุ่มคอนโทรล
btnTimerStart.addEventListener("click", startGestureTimer);
btnTimerStop.addEventListener("click", stopGestureTimer);
btnTimerNext.addEventListener("click", () => {
  playAlertBeep(700, 0.1);
  nextGestureImage();
  const activePreset = document.querySelector(".btn-preset.active");
  timeLeft = parseInt(activePreset.dataset.time);
  timerCount.textContent = timeLeft;
});

// 🌟 ระบบนำเข้าไฟล์ภาพส่วนตัว (Drag & Drop + Image Upload)
uploadZone.addEventListener("click", () => {
  imageUploader.click();
});

// ป้องกันพฤติกรรม dragover
uploadZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadZone.style.borderColor = "var(--primary)";
});

uploadZone.addEventListener("dragleave", () => {
  uploadZone.style.borderColor = "var(--border-color)";
});

uploadZone.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadZone.style.borderColor = "var(--border-color)";
  const files = e.dataTransfer.files;
  handleUploadedFiles(files);
});

imageUploader.addEventListener("change", (e) => {
  const files = e.target.files;
  handleUploadedFiles(files);
});

function handleUploadedFiles(files) {
  let loadedCount = 0;
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        userUploadedImages.push(e.target.result);
        loadedCount++;
        if (loadedCount === files.length) {
          uploadStatus.textContent = `เพิ่มรูปภาพสำเร็จแล้ว ${files.length} รูป! (คลังรูปฝึกซ้อมพร้อมสุ่ม)`;
          uploadStatus.style.display = "block";
          setTimeout(() => {
            uploadStatus.style.display = "none";
          }, 4000);
        }
      };
      reader.readAsDataURL(file);
    }
  }
}

// เรียกโหลดตัวแรกศีรษะตอนหน้าเว็บโหลด
window.addEventListener("DOMContentLoaded", () => {
  selectPart("head");
});
