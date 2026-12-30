// Short quote form (date, guests, phone or email) on listing, city, guide and topic pages.
// Saves to the same Supabase table as the full quote form, with the page it came from. No dependencies.
(function () {
  var forms = document.querySelectorAll("form.qform");
  Array.prototype.forEach.call(forms, function (form) {
    var t0 = Date.now();
    var dt = form.querySelector('input[type="date"]');
    if (dt) { var now = new Date(); dt.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var es = form.dataset.lang === "es";
      var ok = form.querySelector(".notice");
      var btn = form.querySelector('button[type="submit"]');
      var cEl = form.querySelector('[name="contact"]');
      var fd = new FormData(form);
      function show(msg, bad) { ok.textContent = msg; ok.hidden = false; ok.classList.toggle("error", !!bad); }
      var thanks = es ? "¡Listo! Recibirá respuesta en 1–2 días hábiles." : "Done! Expect replies within 1–2 business days.";
      // Spam traps: hidden honeypot field, or a form sent faster than a person can fill it.
      if (fd.get("company_website") || Date.now() - t0 < 2500) { form.reset(); show(thanks); return; }
      var contact = String(fd.get("contact") || "").trim(), email = null, phone = null;
      if (contact.indexOf("@") !== -1) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || contact.length > 320) { show(es ? "Revise su correo electrónico." : "Please check your email address.", true); cEl.focus(); return; }
        email = contact;
      } else {
        var d = contact.replace(/\D/g, "");
        if (d.length < 10 || d.length > 15) { show(es ? "Escriba un teléfono de 10 dígitos o un correo electrónico." : "Enter a 10-digit phone number or an email address.", true); cEl.focus(); return; }
        phone = contact.slice(0, 50);
      }
      if (!form.dataset.endpoint) { show(es ? "Gracias. Esta es una vista previa: el formulario no envía nada todavía." : "Thanks. This is a preview: the form doesn't send anything yet."); return; }
      var details = { form: "short-quote", guests: fd.get("guests"), consent: "yes", page_type: form.dataset.page, page: location.pathname };
      if (form.dataset.listing) details.listing = form.dataset.listing;
      if (form.dataset.listingName) details.listing_name = form.dataset.listingName;
      var row = { site: form.dataset.site, form_type: "quote", language: es ? "es" : "en", name: null, email: email, phone: phone, event_date: fd.get("date") || null, details: details };
      if (btn) btn.disabled = true;
      fetch(form.dataset.endpoint, { method: "POST", headers: { "Content-Type": "application/json", "apikey": form.dataset.key, "Prefer": "return=minimal" }, body: JSON.stringify(row) })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); show(thanks); })
        .catch(function () { show(es ? "No se pudo enviar. Intente de nuevo." : "Couldn't send. Please try again.", true); })
        .then(function () { if (btn) btn.disabled = false; });
    });
  });
})();
