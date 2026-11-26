/* Karibu mockup interactions — dependency-free, progressive enhancement. */
(function () {
  "use strict";

  var K = (window.K = window.K || {});

  K.$ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  K.$$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  K.on = function (root, event, selector, handler) {
    if (!root) return;
    root.addEventListener(event, function (e) {
      var target = e.target.closest(selector);
      if (target && root.contains(target)) handler(e, target);
    });
  };

  K.toast = function (message) {
    var el = K.$("#toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      (K.$(".phone") || document.body).appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.classList.remove("show");
    }, 2400);
  };

  K.initChips = function () {
    K.$$("[data-chip-group]").forEach(function (group) {
      group.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-chip]");
        if (!chip || !group.contains(chip)) return;
        K.$$("[data-chip]", group).forEach(function (c) {
          c.classList.remove("active");
          c.setAttribute("aria-pressed", "false");
        });
        chip.classList.add("active");
        chip.setAttribute("aria-pressed", "true");
        var msg = chip.getAttribute("data-toast");
        if (msg) K.toast(msg);
      });
    });
  };

  K.initSeg = function () {
    K.$$(".segmented").forEach(function (group) {
      group.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn || !group.contains(btn)) return;
        K.$$("button", group).forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        var panel = btn.getAttribute("data-panel");
        if (panel) {
          var scope = group.closest("[data-panel-scope]") || document;
          K.$$("[data-panel-name]", scope).forEach(function (p) {
            p.classList.toggle("hide", p.getAttribute("data-panel-name") !== panel);
          });
        }
      });
    });
  };

  K.initTabs = function () {
    K.$$("[data-tabs]").forEach(function (tabs) {
      tabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-tab]");
        if (!btn || !tabs.contains(btn)) return;
        var name = btn.getAttribute("data-tab");
        K.$$("[data-tab]", tabs).forEach(function (b) {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        var scope = tabs.closest("[data-tab-scope]") || document;
        K.$$("[data-tab-panel]", scope).forEach(function (p) {
          var tokens = (p.getAttribute("data-tab-panel") || "").split(/\s+/);
          p.classList.toggle("hide", tokens.indexOf(name) === -1);
        });
      });
    });
  };

  K.initSwitches = function () {
    K.$$(".switch").forEach(function (sw) {
      sw.addEventListener("click", function () {
        sw.classList.toggle("on");
        sw.setAttribute("aria-checked", sw.classList.contains("on") ? "true" : "false");
      });
    });
  };

  K.initStars = function () {
    K.$$("[data-stars]").forEach(function (group) {
      var buttons = K.$$("button", group);
      var out = K.$("[data-stars-value]", group.parentNode) || K.$("[data-stars-value]");
      function paint(n) {
        buttons.forEach(function (b, i) {
          b.classList.toggle("on", i < n);
          b.setAttribute("aria-pressed", i < n ? "true" : "false");
        });
        if (out) out.textContent = n ? n + ".0" : "Tap to rate";
      }
      buttons.forEach(function (b, i) {
        b.addEventListener("click", function () {
          paint(i + 1);
          K.toast("Rating set to " + (i + 1) + " stars");
        });
      });
    });
  };

  K.initSearch = function () {
    K.$$("[data-search]").forEach(function (input) {
      var scope = input.closest("[data-search-scope]") || document;
      var items = K.$$("[data-search-item]", scope);
      var count = K.$("[data-search-count]", scope);
      input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase();
        var shown = 0;
        items.forEach(function (item) {
          var match = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
          item.classList.toggle("hide", !match);
          if (match) shown++;
        });
        if (count) count.textContent = shown + (shown === 1 ? " result" : " results");
      });
    });
  };

  K.initFav = function () {
    K.$$("[data-fav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var on = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", on ? "false" : "true");
        btn.classList.toggle("active", !on);
        var label = btn.getAttribute("data-fav-label") || "Saved";
        K.toast(on ? "Removed from " + label : "Added to " + label);
      });
    });
  };

  K.initPay = function () {
    K.$$("[data-pay]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var scope = btn.closest("[data-pay-scope]") || document;
        var pending = K.$("[data-pay-pending]", scope);
        var success = K.$("[data-pay-success]", scope);
        btn.classList.add("hide");
        if (pending) pending.classList.remove("hide");
        setTimeout(function () {
          if (pending) pending.classList.add("hide");
          if (success) success.classList.remove("hide");
          K.toast("Payment confirmed by M-Pesa");
        }, 1900);
      });
    });
  };

  K.initOtp = function () {
    K.$$(".otp").forEach(function (group) {
      var inputs = K.$$("input", group);
      inputs.forEach(function (input, i) {
        input.addEventListener("input", function () {
          input.value = input.value.replace(/\D/g, "").slice(0, 1);
          if (input.value && inputs[i + 1]) inputs[i + 1].focus();
        });
        input.addEventListener("keydown", function (e) {
          if (e.key === "Backspace" && !input.value && inputs[i - 1]) inputs[i - 1].focus();
        });
      });
    });
  };

  K.initSteppers = function () {
    K.$$("[data-stepper]").forEach(function (group) {
      var out = K.$("[data-count]", group);
      var min = parseInt(group.getAttribute("data-min") || "1", 10);
      var max = parseInt(group.getAttribute("data-max") || "8", 10);
      function set(n) {
        n = Math.max(min, Math.min(max, n));
        if (out) out.textContent = n;
        group.setAttribute("data-value", n);
      }
      set(parseInt(out ? out.textContent : "1", 10) || min);
      K.on(group, "click", "[data-step]", function (e, btn) {
        var current = parseInt(group.getAttribute("data-value") || "1", 10);
        set(current + (btn.getAttribute("data-step") === "+" ? 1 : -1));
      });
    });
  };

  K.initCopy = function () {
    K.$$("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(function () {});
        }
        K.toast("Copied " + text);
      });
    });
  };

  K.initSheets = function () {
    K.on(document, "click", "[data-open-sheet]", function (e, btn) {
      e.preventDefault();
      var id = btn.getAttribute("data-open-sheet");
      var sheet = document.getElementById(id);
      if (sheet) sheet.classList.remove("hide");
    });
    K.on(document, "click", "[data-close-sheet]", function (e, btn) {
      e.preventDefault();
      var id = btn.getAttribute("data-close-sheet");
      var sheet = document.getElementById(id);
      if (sheet) sheet.classList.add("hide");
    });
  };

  K.initVerify = function () {
    K.$$("[data-verify-row]").forEach(function (row) {
      K.on(row, "click", "[data-verify]", function (e, btn) {
        var action = btn.getAttribute("data-verify");
        var status = K.$("[data-verify-status]", row);
        var tag = K.$(".tag", status || row);
        if (status) {
          status.textContent = action === "approve" ? "Verified" : action === "reject" ? "Rejected" : "Suspended";
        }
        if (tag) {
          tag.className = "tag " + (action === "approve" ? "tag-verified" : action === "reject" ? "tag-emergency" : "tag-neutral");
          tag.textContent = action === "approve" ? "Verified" : action === "reject" ? "Rejected" : "Suspended";
        }
        K.toast(
          action === "approve"
            ? "Provider approved — verification record updated"
            : action === "reject"
            ? "Documents rejected — provider notified"
            : "Provider suspended"
        );
      });
    });
  };

  K.initReview = function () {
    K.$$("[data-review-text]").forEach(function (ta) {
      var out = K.$("[data-review-count]");
      function update() {
        if (out) out.textContent = ta.value.length + " / 280";
      }
      ta.addEventListener("input", update);
      update();
    });
  };

  K.initAll = function () {
    K.initChips();
    K.initSeg();
    K.initTabs();
    K.initSwitches();
    K.initStars();
    K.initSearch();
    K.initFav();
    K.initPay();
    K.initOtp();
    K.initSteppers();
    K.initCopy();
    K.initSheets();
    K.initVerify();
    K.initReview();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", K.initAll);
  } else {
    K.initAll();
  }
})();
