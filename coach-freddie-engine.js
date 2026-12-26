/* Coach Freddie Intelligence Layer
   Loaded after the legacy interface. Keeps the existing chat UI/session storage
   while moving the model call behind the server-side /api/chat endpoint.
*/
(() => {
  // The model key now lives on the server; the old browser-key gate is no longer used.
  window.checkKey = () => true;
  window.resetKey = () => { const modal = document.getElementById("modal-key"); if (modal) modal.style.display = "none"; };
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
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 35000);
    let response;
    try {
      response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ messages, profile, language: profile.language }),
        signal: controller.signal
      });
    } catch (error) {
      if (error && error.name === "AbortError") {
        throw new Error("Coach Freddie is taking longer than expected. Please try again.");
      }
      throw new Error("I couldn't reach Coach Freddie. Check your connection and try again.");
    } finally {
      clearTimeout(timeout);
    }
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
  // Defensive send flow: catch failures from preflight through rendering,
  // and always release the composer so it cannot remain frozen.
  window.send = async function coachFreddieSend() {
    const ta = document.getElementById("msg-ta");
    const sendButton = document.getElementById("send-btn");
    if (!ta || !sendButton || window._coachFreddieBusy) return;

    let userAdded = false;
    let submittedText = "";
    let completed = false;
    try {
      if (typeof isLimited === "function" && isLimited()) {
        if (typeof showPaywall === "function") showPaywall();
        return;
      }

      const message = ta.value.trim();
      submittedText = message;
      const files = typeof attachedFiles !== "undefined" && Array.isArray(attachedFiles) ? attachedFiles.slice() : [];
      if (!message && !files.length) return;

      window._coachFreddieBusy = true;
      try { busy = true; } catch (_) {}
      sendButton.disabled = true;
      sendButton.setAttribute("aria-busy", "true");

      const media = files.map(file => ({ url: file.url, file: file.file }));
      try { attachedFiles = []; } catch (_) {}
      const chips = document.getElementById("chips");
      if (chips) chips.innerHTML = "";
      ta.value = "";
      ta.style.height = "auto";

      if (typeof renderMessage === "function") renderMessage("user", message, media);
      if (typeof showTyping === "function") showTyping();

      let content = message || "Please analyse the attached tennis image.";
      if (media.length) content = "[Tennis image attached] " + (message || "Please analyse my technique.");
      if (!Array.isArray(window._history)) window._history = [];
      window._history.push({ role: "user", content });
      userAdded = true;

      const reply = await window.callGroq(window._history);
      if (!reply || typeof reply !== "string") throw new Error("Coach Freddie returned an empty response. Please try again.");

      window._history.push({ role: "assistant", content: reply });
      completed = true;
      try { if (typeof incrementUsage === "function") incrementUsage(); } catch (error) { console.warn("Usage update failed:", error); }
      if (typeof rmTyping === "function") rmTyping();
      if (typeof renderMessage === "function") renderMessage("assistant", reply);

      // Persist in the background: a slow Firestore refresh must never hold the chat composer.
      const title = window._history.find(item => item.role === "user")?.content?.slice(0, 40) || "Tennis Session";
      if (typeof window.saveSession === "function") {
        Promise.resolve().then(() => window.saveSession(title)).catch(error => {
          console.warn("Coach Freddie session save failed:", error);
        });
      }
    } catch (error) {
      if (userAdded && Array.isArray(window._history) && window._history.length &&
          window._history[window._history.length - 1].role === "user") {
        window._history.pop();
      }
      try { if (typeof rmTyping === "function") rmTyping(); } catch (_) {}
      if (!completed && submittedText && !ta.value) ta.value = submittedText;
      const language = (() => { try { return JSON.parse(localStorage.getItem("ace_coaching_profile") || "{}").language; } catch (_) { return "en"; } })();
      const fallback = language === "es" ? "No pude completar la respuesta. Inténtalo de nuevo." : "I couldn't complete the response. Please try again.";
      const message = "⚠️ " + (language === "es" ? fallback : (error?.message || fallback));
      try {
        if (typeof renderMessage === "function") renderMessage("assistant", message);
        else throw new Error("Chat renderer unavailable");
      } catch (_) {
        const output = document.getElementById("messages");
        if (output) {
          const notice = document.createElement("div");
          notice.setAttribute("role", "alert");
          notice.className = "msg-row assistant";
          notice.textContent = message;
          output.appendChild(notice);
        }
      }
    } finally {
      window._coachFreddieBusy = false;
      try { busy = false; } catch (_) {}
      sendButton.disabled = false;
      sendButton.removeAttribute("aria-busy");
      try { if (typeof updateUsageUI === "function") updateUsageUI(); } catch (_) {}
      try { ta.focus(); } catch (_) {}
    }
  };
})();

 
// Route arrow clicks to the server-backed send action even if the composer is re-rendered.
// Keep the existing Enter-key handler and ensure each click can submit only once.
(() => {
  if (window._coachFreddieArrowBound) return;
  window._coachFreddieArrowBound = true;
  document.addEventListener("click", event => {
    const button = event.target.closest?.("#send-btn");
    if (!button || button.disabled) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    Promise.resolve(window.send()).catch(error => {
      console.error("Coach Freddie send failed:", error);
      button.disabled = false;
      button.removeAttribute("aria-busy");
    });
  }, true);
})();
