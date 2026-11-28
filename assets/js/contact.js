/* Contact form: sends the message to parker101watches@gmail.com through FormSubmit (formsubmit.co).
   The address is in the form's data-endpoint and action attributes in contact.html. */
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var button = form.querySelector("button[type=submit]");
  var message = form.elements["message"];

  // Pre-fill the message when a visitor arrives from a watch on the Showcase page.
  var watch = new URLSearchParams(window.location.search).get("watch");
  if (watch && message && !message.value) {
    message.value = "I'd like to know more about the " + watch.slice(0, 60) + ". ";
  }

  function say(text, kind) {
    status.textContent = text;
    status.className = "status" + (kind ? " " + kind : "");
  }

  function showSent(email) {
    var sent = document.getElementById("sent");
    document.getElementById("sent-email").textContent = email;
    form.hidden = true;
    sent.hidden = false;
    sent.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    var data = {
      _subject: form.elements["_subject"].value,
      _template: "table",
      _captcha: "false",
      name: form.elements["name"].value.trim(),
      email: form.elements["email"].value.trim(),
      phone: form.elements["phone"].value.trim() || "(not given)",
      message: form.elements["message"].value.trim()
    };

    // Bots fill the hidden box. Show them a success screen and send nothing.
    if (form.elements["_honey"].value) { showSent(data.email); return; }

    button.disabled = true;
    say("Sending…", "");

    fetch(form.dataset.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && String(j.success) === "true", body: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error((res.body && res.body.message) || "Request failed");
        showSent(data.email);
      })
      .catch(function (err) {
        console.error("Contact form:", err);
        button.disabled = false;
        say("Message not sent. Check your connection and try again.", "err");
      });
  });
})();
