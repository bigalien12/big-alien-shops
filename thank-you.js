(function () {
  const msgEl = document.getElementById("checkoutMsg");
  if (!msgEl) return;

  let done = false;
  const checkMessage = () => {
    if (done) return;
    const text = (msgEl.textContent || "").trim();
    if (/^Order placed\./i.test(text)) {
      done = true;
      window.location.href = "thank-you.html?method=bank_transfer";
    } else if (/^Payment confirmed!/i.test(text)) {
      done = true;
      window.location.href = "thank-you.html?method=paystack";
    }
  };

  const observer = new MutationObserver(checkMessage);
  observer.observe(msgEl, { childList: true, characterData: true, subtree: true });
})();
