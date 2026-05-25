// =======================
// ELEMENTS
// =======================
const chat = document.getElementById("chat");
const input = document.getElementById("msg");
const langSelect = document.getElementById("lang");

// =======================
// AUTO SCROLL
// =======================
function scrollToBottom() {
  chat.scrollTo({
    top: chat.scrollHeight,
    behavior: "smooth"
  });
}

// =======================
// ADD MESSAGE
// =======================
function addMsg(text, type) {
  const msgDiv = document.createElement("div");
  msgDiv.className = "msg " + type;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerText = text;

  const img = document.createElement("img");
  img.className = "avatar";

  if (type === "bot") {
    img.src = "assets/bot-avatar.png";
    msgDiv.appendChild(img);
    msgDiv.appendChild(bubble);
  } else {
    img.src = "assets/user-avatar.png";
    msgDiv.appendChild(bubble);
    msgDiv.appendChild(img);
  }

  chat.appendChild(msgDiv);

  // 🔥 FIXED AUTO SCROLL (AFTER RENDER)
  setTimeout(() => {
    scrollToBottom();
  }, 100);
}

// =======================
// TYPING INDICATOR
// =======================
function addTyping() {
  const typingDiv = document.createElement("div");
  typingDiv.className = "msg bot";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerText = "Typing...";

  typingDiv.appendChild(bubble);
  chat.appendChild(typingDiv);

  // 🔥 ensure scroll works
  setTimeout(() => {
    scrollToBottom();
  }, 100);

  return typingDiv;
}

function removeTyping(el) {
  if (el) el.remove();

  // 🔥 ensure scroll after removal
  setTimeout(() => {
    scrollToBottom();
  }, 100);
}

// =======================
// EMOTION DETECTION
// =======================
function detectEmotion(text) {
  text = text.toLowerCase();

  if (text.includes("sad") || text.includes("cry") || text.includes("alone"))
    return "sad";

  if (text.includes("stress") || text.includes("pressure") || text.includes("exam"))
    return "stress";

  if (text.includes("angry") || text.includes("hate"))
    return "angry";

  return "normal";
}

// =======================
// SAFETY CHECK
// =======================
function isCritical(text) {
  text = text.toLowerCase();

  return (
    text.includes("suicide") ||
    text.includes("kill myself") ||
    text.includes("i want to die") ||
    text.includes("hurt myself")
  );
}

// =======================
// SEND MESSAGE
// =======================
async function send() {
  const userText = input.value.trim();
  const lang = langSelect.value;

  if (!userText) return;

  addMsg(userText, "user");
  input.value = "";

  // 💙 SAFETY RESPONSE
  if (isCritical(userText)) {
    addMsg(
      "I'm really sorry you're feeling this way 💙 Please talk to someone you trust or a counselor. You are not alone.",
      "bot"
    );
    return;
  }

  const emotion = detectEmotion(userText);

  const typing = addTyping();

  try {
    const res = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: userText,
        lang: lang,
        emotion: emotion,
      }),
    });

    const data = await res.json();

    removeTyping(typing);

    addMsg(data.reply || "⚠️ No response", "bot");

  } catch (err) {
    console.error(err);
    removeTyping(typing);
    addMsg("⚠️ Unable to connect. Please try again.", "bot");
  }
}

// =======================
// ENTER KEY
// =======================
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    send();
  }
});

// =======================
// VOICE INPUT 🎤
// =======================
function startVoice() {
  const langMap = {
    en: "en-IN",
    hi: "hi-IN",
    kn: "kn-IN",
    tu: "kn-IN"
  };

  const selectedLang = langSelect.value;

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice not supported in this browser");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = langMap[selectedLang] || "en-IN";

  recognition.start();

  recognition.onresult = function (event) {
    const text = event.results[0][0].transcript;
    input.value = text;
    send();
  };

  recognition.onerror = function () {
    alert("Voice recognition error");
  };
}

// =======================
// WELCOME MESSAGE
// =======================
window.onload = () => {
  setTimeout(() => {
    addMsg("Hi 👋 I’m here for you 💙 You can share anything.", "bot");
  }, 500);
};