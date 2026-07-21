// ================= EMAIL CONFIG =================
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeeykkep";

// ================= ANSWER KEYS =================
const ANSWERS = {
  // Listening
  l1: ["C","B","A","B","A"],
  l2: [["10th","tenth","10"],["204"],["wednesday"],["30","thirty"],["universities","university"]],
  l3: ["A","B","C","C","B"],
  l4: ["B","A","B","C","A"],
  l5: ["F","E","G","B","C"],
  // Reading
  r1: [
    ["an artist","artist"],["an oven","oven"],["a drum","drum"],["knees"],["a restaurant","restaurant"],
    ["an x-ray","x-ray"],["a snowman","snowman"],["a festival","festival"],["a project","project"],["a cave","cave"]
  ],
  r2: ["C","A","H","D","G"],
  r3text: ["animals","competition","proud","chocolate","brushed"],
  r3mc: "A",
  r4: ["ride","than","more","a","be","in","which","finish","won","greatest"],
  r5: [
    ["socks, two t-shirts and two pairs of shorts","socks two t-shirts and two pairs of shorts","two t-shirts, some socks and two pairs of shorts"],
    ["heavy"],
    ["two days","2 days"],
    ["a torch","torch"],
    ["the top drawer of the cupboard","top drawer of the cupboard","in the top drawer of the cupboard"],
    ["chocolate"],
    ["trainers"]
  ],
  r6: ["by","than","fly","go","let"]
};

// ================= HELPERS =================
function norm(s) {
  return (s || "").toString().trim().toLowerCase().replace(/\s+/g, " ");
}

function markResult(inputEl, isCorrect, correctText) {
  let next = inputEl.nextElementSibling;
  if (next && next.classList && next.classList.contains("result")) next.remove();
  const span = document.createElement("span");
  span.className = "result " + (isCorrect ? "correct" : "wrong");
  span.textContent = isCorrect ? " ✔" : ` ✘ (Đáp án: ${correctText})`;
  inputEl.insertAdjacentElement("afterend", span);
}

function checkTextField(id, correctList, score) {
  const el = document.getElementById(id);
  if (!el) return score;
  const val = norm(el.value);
  const list = Array.isArray(correctList) ? correctList : [correctList];
  const ok = list.some(c => norm(c) === val);
  markResult(el, ok, list[0]);
  return score + (ok ? 1 : 0);
}

function checkRadioGroup(name, correct) {
  const radios = document.getElementsByName(name);
  let selected = null;
  radios.forEach(r => { if (r.checked) selected = r.value; });
  const ok = selected === correct;
  let parent = radios[0] ? radios[0].closest(".mc-question") : null;
  if (parent) {
    let resultTag = parent.querySelector(".result");
    if (resultTag) resultTag.remove();
    const span = document.createElement("span");
    span.className = "result " + (ok ? "correct" : "wrong");
    span.textContent = ok ? " ✔" : ` ✘ (Đáp án đúng: ${correct})`;
    parent.appendChild(span);
  }
  return ok ? 1 : 0;
}

// ================= BUILD DYNAMIC QUESTIONS (Part 1 listening MC) =================
window.addEventListener("DOMContentLoaded", () => {
  const l1box = document.getElementById("l1-questions");
  const l1Questions = [
    "1. Where will the woman go on holiday?",
    "2. What time will they meet?",
    "3. What will Tom have for breakfast?",
    "4. What will the boy do this afternoon?",
    "5. What subject is the girl studying?"
  ];
  l1Questions.forEach((q, idx) => {
    const i = idx + 1;
    const div = document.createElement("div");
    div.className = "mc-question";
    div.innerHTML = `<p>${q}</p>
      <div class="mc-options">
        <label><input type="radio" name="l1-${i}" value="A"> A</label>
        <label><input type="radio" name="l1-${i}" value="B"> B</label>
        <label><input type="radio" name="l1-${i}" value="C"> C</label>
      </div>`;
    l1box.appendChild(div);
  });
});

// ================= MAIN CHECK =================
function checkAll() {
  const studentName = document.getElementById("studentName").value.trim();
  const testDate = document.getElementById("testDate").value;
  const parentPhone = document.getElementById("parentPhone").value.trim();

  if (!studentName || !parentPhone) {
    alert("Vui lòng nhập đầy đủ Họ tên học sinh và SĐT phụ huynh trước khi nộp bài!");
    return;
  }

  let listeningScore = 0, listeningTotal = 0;
  let readingScore = 0, readingTotal = 0;

  // Listening Part 1 (MC)
  for (let i = 1; i <= 5; i++) {
    listeningTotal++;
    listeningScore += checkRadioGroup(`l1-${i}`, ANSWERS.l1[i - 1]);
  }
  // Listening Part 2 (text)
  for (let i = 1; i <= 5; i++) {
    listeningTotal++;
    listeningScore = checkTextField(`l2-${i}`, ANSWERS.l2[i - 1], listeningScore);
  }
  // Listening Part 3 (MC)
  for (let i = 1; i <= 5; i++) {
    listeningTotal++;
    listeningScore += checkRadioGroup(`l3-${i}`, ANSWERS.l3[i - 1]);
  }
  // Listening Part 4 (MC)
  for (let i = 1; i <= 5; i++) {
    listeningTotal++;
    listeningScore += checkRadioGroup(`l4-${i}`, ANSWERS.l4[i - 1]);
  }
  // Listening Part 5 (letter matching)
  for (let i = 1; i <= 5; i++) {
    listeningTotal++;
    listeningScore = checkTextField(`l5-${i}`, ANSWERS.l5[i - 1], listeningScore);
  }

  // Reading Part 1 (10 text)
  for (let i = 1; i <= 10; i++) {
    readingTotal++;
    readingScore = checkTextField(`r1-${i}`, ANSWERS.r1[i - 1], readingScore);
  }
  // Reading Part 2 (letter matching)
  for (let i = 1; i <= 5; i++) {
    readingTotal++;
    readingScore = checkTextField(`r2-${i}`, ANSWERS.r2[i - 1], readingScore);
  }
  // Reading Part 3 (text + mc title)
  for (let i = 1; i <= 5; i++) {
    readingTotal++;
    readingScore = checkTextField(`r3-${i}`, ANSWERS.r3text[i - 1], readingScore);
  }
  readingTotal++;
  {
    const el = document.getElementById("r3-6");
    const ok = el.value === ANSWERS.r3mc;
    readingScore += ok ? 1 : 0;
    let next = el.parentElement.querySelector(".result");
    if (next) next.remove();
    const span = document.createElement("span");
    span.className = "result " + (ok ? "correct" : "wrong");
    span.textContent = ok ? " ✔" : ` ✘ (Đáp án: ${ANSWERS.r3mc})`;
    el.parentElement.appendChild(span);
  }
  // Reading Part 4 (10 text)
  for (let i = 1; i <= 10; i++) {
    readingTotal++;
    readingScore = checkTextField(`r4-${i}`, ANSWERS.r4[i - 1], readingScore);
  }
  // Reading Part 5 (7 text)
  for (let i = 1; i <= 7; i++) {
    readingTotal++;
    readingScore = checkTextField(`r5-${i}`, ANSWERS.r5[i - 1], readingScore);
  }
  // Reading Part 6 (5 text)
  for (let i = 1; i <= 5; i++) {
    readingTotal++;
    readingScore = checkTextField(`r6-${i}`, ANSWERS.r6[i - 1], readingScore);
  }

  const score = listeningScore + readingScore;
  const total = listeningTotal + readingTotal;

  // Build summary of every question for the email
  const summaryLines = [];
  document.querySelectorAll(".qrow, .mc-question").forEach(block => {
    const resultSpan = block.querySelector(".result");
    if (!resultSpan) return;
    const clone = block.cloneNode(true);
    const cloneResult = clone.querySelector(".result");
    if (cloneResult) cloneResult.remove();
    let answerGiven = "";
    const inputEl = block.querySelector("input[type=text], input[type=tel]");
    const selectEl = block.querySelector("select");
    const checkedRadio = block.querySelector("input[type=radio]:checked");
    if (inputEl) answerGiven = inputEl.value;
    else if (selectEl) answerGiven = selectEl.value;
    else if (checkedRadio) answerGiven = checkedRadio.value;
    const questionText = clone.textContent.replace(/\s+/g, " ").trim();
    summaryLines.push(`${questionText} => Trả lời: "${answerGiven}" | ${resultSpan.textContent.trim()}`);
  });

  const box = document.getElementById("scoreBox");
  box.style.display = "block";
  const name = studentName || "Bạn";
  box.innerHTML = `🎉 ${name} đạt <span style="color:#e8672e">${score}/${total}</span> điểm!<br><span style="font-size:.6em;color:#777;" id="sendStatus">Đang gửi kết quả về email...</span>`;
  box.scrollIntoView({ behavior: "smooth", block: "center" });

  const RESULT_EMAIL = "bichnguyen260887@gmail.com";
  const subject = `Ket qua test Grade 4 - ${studentName} - ${score}/${total} diem`;
  const bodyLines = [
    `Student name: ${studentName}`,
    `Parent phone: ${parentPhone}`,
    `Date: ${testDate}`,
    `Total score: ${score} / ${total}`,
    `Listening score: ${listeningScore} / ${listeningTotal}`,
    `Reading score: ${readingScore} / ${readingTotal}`,
    ``,
    `Chi tiet bai lam:`,
    ...summaryLines
  ];
  const mailtoUrl = `mailto:${RESULT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

  if (FORMSPREE_ENDPOINT && FORMSPREE_ENDPOINT.indexOf("PASTE_") === -1) {
    const payload = {
      _subject: `Kết quả test Grade 4 - ${studentName} - ${score}/${total} điểm`,
      "Student name": studentName,
      "Parent phone": parentPhone,
      "Date": testDate,
      "Total score": `${score} / ${total}`,
      "Listening score": `${listeningScore} / ${listeningTotal}`,
      "Reading score": `${readingScore} / ${readingTotal}`,
      "Chi tiết bài làm": summaryLines.join("\n")
    };
    fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(res => {
        const statusEl = document.getElementById("sendStatus");
        if (res.ok) {
          statusEl.textContent = "✅ Đã gửi kết quả về email cho giáo viên.";
          statusEl.style.color = "#3aa655";
        } else {
          throw new Error("Formspree response not ok");
        }
      })
      .catch(err => {
        console.error("Gửi email tự động thất bại:", err);
        const statusEl = document.getElementById("sendStatus");
        statusEl.textContent = "⚠️ Gửi tự động thất bại. Bấm nút bên dưới để gửi thủ công.";
        statusEl.style.color = "#e0453c";
        showManualMailButton(box, mailtoUrl);
      });
  } else {
    const statusEl = document.getElementById("sendStatus");
    statusEl.textContent = "Bấm nút bên dưới để gửi kết quả qua email.";
    showManualMailButton(box, mailtoUrl);
  }
}

function showManualMailButton(box, mailtoUrl) {
  const mailBtn = document.createElement("a");
  mailBtn.href = mailtoUrl;
  mailBtn.className = "btn";
  mailBtn.style.display = "inline-block";
  mailBtn.style.marginTop = "14px";
  mailBtn.style.textDecoration = "none";
  mailBtn.textContent = "📧 Gửi kết quả qua Email";
  box.appendChild(document.createElement("br"));
  box.appendChild(mailBtn);
}
