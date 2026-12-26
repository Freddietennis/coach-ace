/* Coach Freddie Intelligence Layer
   Loaded after the legacy interface. Keeps the existing chat UI/session storage
   while moving the model call behind the server-side /api/chat endpoint.
*/
(() => {
  // The model key now lives on the server; the old browser-key gate is no longer used.
  window.checkKey = () => true;
  window.resetKey = () => { const modal = document.getElementById("modal-key"); if (modal) modal.style.display = "none"; };
  const previousCall = window.callGroq;
  window.callGroq = async function(messages) {
    const saved = (() => {
      try { return JSON.parse(localStorage.getItem("ace_coaching_profile") || "{}"); }
      catch (_) { return {}; }
    })();
    const profile = {
      level: saved.level || document.getElementById("player-level")?.value || "intermediate",
      goal: saved.goal || document.getElementById("player-goal")?.value || "overall game",
      style: saved.style || "",
      handedness: saved.handedness || "",
      language: saved.language === "es" ? "es" : "en"
    };
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ messages, profile, language: profile.language })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Coach Freddie is temporarily unavailable.");
    return data.reply || "";
  };

  // Rebrand visible interface text without changing legacy storage keys or account data.
  const rebrand = () => {
    document.title = "Coach Freddie — Tennis Intelligence System";
    document.querySelectorAll("body *").forEach((el) => {
      if (el.children.length === 0 && el.textContent && /Coach Ace/g.test(el.textContent)) {
        el.textContent = el.textContent.replace(/Coach Ace/g, "Coach Freddie");
      }
    });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rebrand);
  else rebrand();
  window.addEventListener("load", rebrand);
})();

(function(){
  // Own the complete send flow here. The legacy inline send handler still
  // checks for a browser Groq key before calling this server-side engine.
  // Replacing it avoids that obsolete gate and guarantees a visible error
  // instead of leaving the composer stuck in its busy state.
  window.send = async function coachFreddieSend() {
    if (busy) return;
    if (typeof isLimited === "function" && isLimited()) {
      if (typeof showPaywall === "function") showPaywall();
      return;
    }
    const ta = document.getElementById("msg-ta");
    const sendButton = document.getElementById("send-btn");
    if (!ta || !sendButton) return;
    const message = ta.value.trim();
    if (!message && (!Array.isArray(attachedFiles) || !attachedFiles.length)) return;

    busy = true;
    sendButton.disabled = true;
    sendButton.setAttribute("aria-busy", "true");
    const files = Array.isArray(attachedFiles) ? attachedFiles.slice() : [];
    const media = files.map(file => ({ url: file.url, file: file.file }));
    attachedFiles = [];
    const chips = document.getElementById("chips");
    if (chips) chips.innerHTML = "";
    ta.value = "";
    ta.style.height = "auto";

    try {
      if (typeof renderMessage === "function") renderMessage("user", message, media);
      if (typeof showTyping === "function") showTyping();
      let content = message || (media.length ? "Please analyse the attached tennis image." : "");
      if (media.length) content = "[Tennis image attached] " + (message || "Please analyse my technique.");
      if (!Array.isArray(window._history)) window._history = [];
      window._history.push({ role: "user", content });
      const reply = await window.callGroq(window._history);
      if (!reply || typeof reply !== "string") throw new Error("Coach Freddie returned an empty response. Please try again.");
      window._history.push({ role: "assistant", content: reply });
      if (typeof incrementUsage === "function") incrementUsage();
      if (typeof rmTyping === "function") rmTyping();
      if (typeof renderMessage === "function") renderMessage("assistant", reply);
      const title = window._history.find(item => item.role === "user")?.content?.slice(0, 40) || "Tennis Session";
      if (typeof window.saveSession === "function") window.saveSession(title);
    } catch (error) {
      if (Array.isArray(window._history) && window._history.length && window._history[window._history.length - 1].role === "user") window._history.pop();
      if (typeof rmTyping === "function") rmTyping();
      if (typeof renderMessage === "function") {
        const messageText = error?.name === "AbortError"
          ? "Coach Freddie is taking longer than expected. Please try sending again."
          : (error?.message || "Something interrupted the coaching response. Please try again.");
        renderMessage("assistant", "⚠️ " + messageText);
      }
    } finally {
      busy = false;
      sendButton.disabled = false;
      sendButton.removeAttribute("aria-busy");
      if (typeof updateUsageUI === "function") updateUsageUI();
      ta.focus();
    }
  };

})();
