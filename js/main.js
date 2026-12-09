/* Dota 2 Stats Hub — small helpers: sortable hero table and feedback form */
(function () {
  "use strict";

  /* ---------- Hero table: search, filter, sort ---------- */
  var table = document.getElementById("hero-table");
  if (table) {
    var tbody = table.tBodies[0];
    var rows = Array.prototype.slice.call(tbody.rows);
    var search = document.getElementById("hero-search");
    var attr = document.getElementById("hero-attr");
    var role = document.getElementById("hero-role");
    var count = document.getElementById("hero-count");
    var sortKey = "win";
    var sortDir = -1;

    function applyFilters() {
      var term = search.value.trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (tr) {
        var ok =
          (!term || tr.dataset.search.indexOf(term) > -1) &&
          (!attr.value || tr.dataset.attr === attr.value) &&
          (!role.value || tr.dataset.roles.split(",").indexOf(role.value) > -1);
        tr.hidden = !ok;
        if (ok) { shown++; }
      });
      count.textContent = "Showing " + shown + " of " + rows.length + " heroes";
    }

    function applySort() {
      var numeric = sortKey !== "name" && sortKey !== "attr";
      rows.sort(function (a, b) {
        var x = a.dataset[sortKey];
        var y = b.dataset[sortKey];
        if (numeric) { x = parseFloat(x); y = parseFloat(y); }
        if (x < y) { return -1 * sortDir; }
        if (x > y) { return 1 * sortDir; }
        return a.dataset.name < b.dataset.name ? -1 : 1;
      });
      rows.forEach(function (tr) { tbody.appendChild(tr); });
      Array.prototype.forEach.call(table.querySelectorAll("th[data-key]"), function (th) {
        th.setAttribute("aria-sort", th.dataset.key === sortKey ? (sortDir === 1 ? "ascending" : "descending") : "none");
      });
    }

    Array.prototype.forEach.call(table.querySelectorAll("th[data-key] button"), function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.parentNode.dataset.key;
        if (key === sortKey) {
          sortDir = -sortDir;
        } else {
          sortKey = key;
          sortDir = (key === "name" || key === "attr") ? 1 : -1;
        }
        applySort();
      });
    });

    [search, attr, role].forEach(function (el) {
      el.addEventListener("input", applyFilters);
      el.addEventListener("change", applyFilters);
    });
    applyFilters();
  }

  /* ---------- Feedback form (practice form: nothing is sent anywhere) ---------- */
  var form = document.getElementById("feedback-form");
  if (form) {
    var status = document.getElementById("form-status");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var name = form.elements["name"].value.trim();
      status.textContent = "Thanks, " + name + ". Your feedback was received on this page. This practice form does not send email.";
      status.hidden = false;
      form.reset();
      status.focus();
    });
  }
})();
