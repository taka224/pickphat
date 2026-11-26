(function () {
  var btn = document.querySelector('header button[aria-controls="site-nav"]');
  var nav = document.getElementById("site-nav");
  if (!btn || !nav) return;

  var mq = window.matchMedia("(min-width: 1024px)");

  function setOpen(open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    if (mq.matches) {
      nav.removeAttribute("hidden");
      document.body.style.overflow = "";
    } else {
      nav.hidden = !open;
    }
  }

  if (mq.matches) {
    nav.removeAttribute("hidden");
  }

  btn.addEventListener("click", function () {
    if (mq.matches) return;
    setOpen(btn.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!mq.matches) setOpen(false);
    });
  });

  function navLinks() {
    return Array.prototype.slice.call(nav.querySelectorAll("a"));
  }

  document.addEventListener("keydown", function (e) {
    if (!mq.matches && btn.getAttribute("aria-expanded") === "true") {
      if (e.key === "Escape") {
        setOpen(false);
        btn.focus();
        return;
      }
      if (e.key === "Tab") {
        var links = navLinks();
        if (links.length === 0) return;
        var last = links[links.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === btn) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            btn.focus();
          }
        }
      }
    }
  });

  mq.addEventListener("change", function () {
    if (mq.matches) {
      nav.removeAttribute("hidden");
      document.body.style.overflow = "";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "メニューを開く");
    } else {
      nav.hidden = true;
      document.body.style.overflow = "";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "メニューを開く");
    }
  });
})();

(function () {
  var form = document.querySelector("#contact form");
  if (!form) return;

  var fields = [
    {
      el: document.getElementById("contact-name"),
      messages: { valueMissing: "お名前を入力してください。" },
    },
    {
      el: document.getElementById("contact-email"),
      messages: {
        valueMissing: "メールアドレスを入力してください。",
        typeMismatch: "メールアドレスの形式で入力してください（例：name@example.com）。",
      },
    },
    {
      el: document.getElementById("contact-message"),
      messages: { valueMissing: "メッセージを入力してください。" },
    },
  ].filter(function (f) {
    return f.el;
  });

  // JS が動く環境ではブラウザ標準のエラー吹き出しの代わりに独自表示を使う
  form.setAttribute("novalidate", "");

  function errorEl(field) {
    return document.getElementById(field.el.id + "-error");
  }

  function validate(field) {
    var v = field.el.validity;
    var msg = "";
    if (v.valueMissing || (field.el.required && field.el.value.trim() === "")) {
      msg = field.messages.valueMissing;
    } else if (v.typeMismatch) {
      msg = field.messages.typeMismatch;
    }
    var out = errorEl(field);
    if (out) out.textContent = msg;
    if (msg) {
      field.el.setAttribute("aria-invalid", "true");
    } else {
      field.el.removeAttribute("aria-invalid");
    }
    return !msg;
  }

  fields.forEach(function (field) {
    field.el.addEventListener("blur", function () {
      if (field.el.value !== "" || field.el.hasAttribute("aria-invalid")) {
        validate(field);
      }
    });
    field.el.addEventListener("input", function () {
      if (field.el.hasAttribute("aria-invalid")) validate(field);
    });
  });

  form.addEventListener("submit", function (e) {
    var firstInvalid = null;
    fields.forEach(function (field) {
      if (!validate(field) && !firstInvalid) firstInvalid = field.el;
    });
    if (firstInvalid) {
      e.preventDefault();
      firstInvalid.focus();
    }
  });
})();
