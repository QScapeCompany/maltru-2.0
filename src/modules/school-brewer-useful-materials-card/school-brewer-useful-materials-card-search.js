import { setCardGroupOpen } from "./school-brewer-useful-materials-card-table.js";

export function initUsefulMaterialsCardSearch() {
  const section = document.querySelector(
    ".school-brewer-useful-materials-card",
  );
  if (!section) return;

  const input = section.querySelector(".header-nav__search__form-text");
  const table = section.querySelector(".table-simple");

  if (!input || !table) return;

  const HIGHLIGHT_CLASS = "is-highlighted";

  function clearHighlights() {
    table
      .querySelectorAll(`.group-row td.${HIGHLIGHT_CLASS}`)
      .forEach((cell) => {
        cell.classList.remove(HIGHLIGHT_CLASS);
      });
  }

  function resetTable() {
    clearHighlights();

    table.querySelectorAll(".table-show-type-tr").forEach((header) => {
      header.closest("tr").style.display = "";
    });

    table.querySelectorAll(".group-rows-body").forEach((body) => {
      setCardGroupOpen(body, false, false);
    });

    table.querySelectorAll("tr.group-row").forEach((row) => {
      row.style.display = "";
    });
  }

  function hasMatch(row, query) {
    const cells = row.querySelectorAll("td");

    for (let i = 0; i < cells.length; i += 1) {
      if (i === 0) continue;

      if (cells[i].textContent.toLowerCase().includes(query)) {
        return { matched: true, cell: cells[i] };
      }
    }

    return { matched: false, cell: null };
  }

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();

    if (!query) {
      resetTable();
      return;
    }

    clearHighlights();

    table.querySelectorAll(".table-show-type-tr").forEach((header) => {
      const headerRow = header.closest("tr");
      const groupBody = headerRow?.closest("tbody")?.nextElementSibling;

      if (!groupBody || !groupBody.classList.contains("group-rows-body")) {
        return;
      }

      const rows = groupBody.querySelectorAll("tr.group-row");
      let hasVisibleRow = false;

      rows.forEach((row) => {
        const { matched, cell } = hasMatch(row, query);

        if (matched) {
          hasVisibleRow = true;
          row.style.display = "";
          cell.classList.add(HIGHLIGHT_CLASS);
        } else {
          row.style.display = "none";
        }
      });

      headerRow.style.display = hasVisibleRow ? "" : "none";
      setCardGroupOpen(groupBody, hasVisibleRow, false);
    });
  });
}

export function initUsefulMaterialsCardFilter() {
  const section = document.querySelector(
    ".school-brewer-useful-materials-card",
  );
  if (!section) return;

  const select = section.querySelector(
    ".custom-select.select-model .hidden-select",
  );
  const table = section.querySelector(".table-simple");

  if (!select || !table) return;

  function resetFilter() {
    table.querySelectorAll(".table-show-type-tr").forEach((header) => {
      header.closest("tr").style.display = "";
    });

    table.querySelectorAll(".group-rows-body").forEach((body) => {
      setCardGroupOpen(body, false, false);
    });

    table.querySelectorAll("tr.group-row").forEach((row) => {
      row.style.display = "";
    });
  }

  function applyFilter(value) {
    table.querySelectorAll(".table-show-type-tr").forEach((header) => {
      const headerRow = header.closest("tr");
      const groupBody = headerRow?.closest("tbody")?.nextElementSibling;
      const groupValue = headerRow?.dataset.group;

      if (!groupBody || !groupBody.classList.contains("group-rows-body")) {
        return;
      }

      const isMatch = !value || value === groupValue;

      headerRow.style.display = isMatch ? "" : "none";
      setCardGroupOpen(groupBody, false, false);
    });
  }

  select.addEventListener("change", () => {
    const value = select.value;

    if (!value) {
      resetFilter();
    } else {
      applyFilter(value);
    }
  });
}
