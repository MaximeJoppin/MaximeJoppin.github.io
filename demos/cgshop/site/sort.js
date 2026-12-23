//
//  sort.js
//
//  US17 - Sortable tables.

(function () {
    "use strict";

    // Number at the start of a cell, or null if the cell is not a number
    function toNumber(text) {
        var value = parseFloat(text);
        return isNaN(value) ? null : value;
    }

    // Compares two cells: numbers as numbers, texts in French order
    function compare(a, b) {
        var na = toNumber(a);
        var nb = toNumber(b);
        if (na !== null && nb !== null) return na - nb;
        return a.localeCompare(b, "fr", { numeric: true });
    }

    function makeSortable(table) {
        var headers = table.querySelectorAll("thead th");
        var body = table.tBodies[0];
        if (!body) return;
        var current = -1;      // column sorted now
        var ascending = true;

        headers.forEach(function (th, column) {
            var label = th.textContent;
            th.style.cursor = "pointer";

            th.addEventListener("click", function () {
                // new column -> ascending, same column -> switch
                ascending = (column === current) ? !ascending : true;
                current = column;

                var rows = Array.from(body.rows);
                rows.sort(function (r1, r2) {
                    var result = compare(r1.cells[column].textContent.trim(),
                                         r2.cells[column].textContent.trim());
                    return ascending ? result : -result;
                });
                rows.forEach(function (row) { body.appendChild(row); });

                // only the clicked column shows an arrow
                headers.forEach(function (other) {
                    if (other !== th) other.textContent = other.getAttribute("data-label");
                });
                th.textContent = label + (ascending ? " ▲" : " ▼");
            });
            th.setAttribute("data-label", label);
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        document.querySelectorAll("table.sortable").forEach(makeSortable);
    });
})();
