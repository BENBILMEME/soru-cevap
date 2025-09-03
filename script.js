// Basit SHA-256 hash fonksiyonu
async function sha256(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Admin hash (SHA-256)
const adminHash = "f1a5e6b2d6b3c2f1e5a7d3f6b2c1d4e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3";

function submitQuestion() {
  const name = document.getElementById("name").value.trim();
  const question = document.getElementById("question").value.trim();

  if (!name) { alert("Lütfen isminizi giriniz."); return; }
  if (!question) { alert("Lütfen sorunuzu yazınız."); return; }

  const stored = JSON.parse(localStorage.getItem("questions")) || [];
  stored.push({ name, question });
  localStorage.setItem("questions", JSON.stringify(stored));

  document.getElementById("name").value = "";
  document.getElementById("question").value = "";

  alert("Sorunuz kaydedildi!");
}

function loadQuestions() {
  const container = document.getElementById("questionsList");
  container.innerHTML = "";
  const stored = JSON.parse(localStorage.getItem("questions")) || [];
  if (stored.length === 0) { container.innerHTML = "<p>Henüz soru yok.</p>"; return; }

  stored.forEach((q, index) => {
    const div = document.createElement("div");
    div.className = "question";
    div.innerHTML = `<span><b>${q.name}</b>: ${q.question}</span>
                     <button onclick="deleteQuestion(${index})">Sil</button>`;
    container.appendChild(div);
  });
}

function deleteQuestion(index) {
  const stored = JSON.parse(localStorage.getItem("questions")) || [];
  stored.splice(index, 1);
  localStorage.setItem("questions", JSON.stringify(stored));
  loadQuestions();
}

// Admin giriş
async function adminLogin() {
  const pass = document.getElementById("adminPass").value.trim();
  const hash = await sha256(pass);
  if (hash === adminHash) {
    document.getElementById("loginCard").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    loadQuestions();
  } else {
    alert("Hatalı giriş.");
  }
}

// Sayfa açıldığında soruları hazırla
window.onload = loadQuestions;
