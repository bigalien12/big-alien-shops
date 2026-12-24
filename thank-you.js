(function () {
  const msgEl = document.getElementById("checkoutMsg");
  if (!msgEl) return;

  function showThankYouPopup(isPaystack) {
    if (document.getElementById("baThankYouOverlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "baThankYouOverlay";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.65);display:flex;align-items:center;justify-content:center;padding:20px;";

    const title = isPaystack ? "Payment Confirmed!" : "Thank You for Your Order!";
    const body = isPaystack
      ? "Your payment to <strong>BIG ALIEN VENTURE</strong> was confirmed and your order is now being processed."
      : "Your order with <strong>BIG ALIEN VENTURE</strong> has been received. Your bank transfer is awaiting verification.";

    overlay.innerHTML = `
      <div style="background:#fff;color:#172033;max-width:420px;width:100%;padding:32px 24px;border-radius:18px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,0.25);font-family:system-ui,-apple-system,sans-serif;">
        <div style="width:58px;height:58px;margin:0 auto 14px;border-radius:50%;background:#e7f7ec;color:#15803d;display:grid;place-items:center;font-size:30px;font-weight:800;">✓</div>
        <h2 style="margin:0 0 10px;font-size:22px;">${title}</h2>
        <p style="margin:0 0 22px;color:#5b677c;line-height:1.5;">${body}</p>
        <div style="display:grid;gap:10px;">
          <button id="baThankYouClose" type="button" style="background:#0866f5;color:#fff;border:0;padding:13px;border-radius:12px;font-weight:700;font-size:15px;cursor:pointer;">View My Orders</button>
          <a href="https://wa.me/2347025136166?text=Hello%20BIG%20ALIEN%20VENTURE%2C%20I%20just%20placed%20an%20order." target="_blank" rel="noopener" style="display:block;background:#16a34a;color:#fff;text-decoration:none;padding:13px;border-radius:12px;font-weight:700;font-size:15px;">Chat on WhatsApp</a>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    document.getElementById("baThankYouClose").onclick = () => overlay.remove();
  }

  const checkMessage = () => {
    const text = (msgEl.textContent || "").trim();
    if (/^Order placed\./i.test(text)) showThankYouPopup(false);
    if (/^Payment confirmed!/i.test(text)) showThankYouPopup(true);
  };

  const observer = new MutationObserver(checkMessage);
  observer.observe(msgEl, { childList: true, characterData: true, subtree: true });
})();
