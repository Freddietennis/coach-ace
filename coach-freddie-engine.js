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
