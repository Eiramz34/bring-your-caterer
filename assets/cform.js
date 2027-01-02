// Free checklist signup: email required, saved to the email list, then the download link appears.
// The checklist's address comes back from the database only after signup, so it is not in the page source.
(function () {
  var forms = document.querySelectorAll("form.cform");
  Array.prototype.forEach.call(forms, function (form) {
    var t0 = Date.now();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var es = form.dataset.lang === "es";
      var msg = form.querySelector(".notice");
      var btn = form.querySelector('button[type="submit"]');
      var emailEl = form.querySelector('[name="email"]');
      var done = form.parentNode.querySelector(".cform-done");
      function show(text, bad) { msg.textContent = text; msg.hidden = false; msg.classList.toggle("error", !!bad); }
      var email = String(emailEl.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) { show(es ? "Revise su correo electrónico." : "Please check your email address.", true); emailEl.focus(); return; }
      // Spam traps: hidden honeypot field, or a form sent faster than a person can type.
      if (form.querySelector('[name="company_website"]').value || Date.now() - t0 < 2000) { show(es ? "Gracias. Revise su correo." : "Thanks. Check your email."); return; }
      if (!form.dataset.endpoint) { reveal("#preview"); return; }
      if (btn) btn.disabled = true;
      msg.hidden = true;
      fetch(form.dataset.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": form.dataset.key },
        body: JSON.stringify({ p_site: form.dataset.site, p_language: es ? "es" : "en", p_email: email, p_page: location.pathname })
      }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (path) { if (typeof path !== "string" || path.charAt(0) !== "/") throw 0; reveal(path); })
        .catch(function () { show(es ? "No se pudo enviar. Intente de nuevo." : "Couldn't send. Please try again.", true); })
        .then(function () { if (btn) btn.disabled = false; });
      function reveal(path) {
        var a = done.querySelector("a.cform-dl");
        a.href = path;
        form.hidden = true; done.hidden = false;
        a.focus();
      }
    });
  });
})();
