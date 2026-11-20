import { setHopsGroupOpen } from "./school-brewer-useful-materials-hops-table.js";

const HIGHLIGHT_CLASS = "is-highlighted";
const SEARCHABLE_CELLS = [0, 3, 4]; // сорт, аромат, аналоги
const TYPE_CELL_INDEX = 2;
const TYPE_LABELS = {
  aromatic: "Ароматный",
  bitter: "Горький",
  dual: "Двойного назначения",
};

let context = null;

function getContext() {
  if (context) return context;

  const section = document.querySelector(
    ".school-brewer-useful-materials-hops",
  );
  if (!section) return null;

  const table = section.querySelector(".table-simple");
  if (!table) return null;

  context = {
    table,
    input: section.querySelector(".header-nav__search__form-text"),
    regionSelect: section.querySelector("#region"),
    typeSelect: section.querySelector("#hop-type"),
  };

  return context;
}

function clearHighlights() {
  context.table
    .querySelectorAll(`.group-row td.${HIGHLIGHT_CLASS}`)
    .forEach((cell) => {
      cell.classList.remove(HIGHLIGHT_CLASS);
    });
}

function resetTable() {
  clearHighlights();

  context.table.querySelectorAll(".table-show-type-tr").forEach((header) => {
    header.closest("tr").style.display = "";
  });

  context.table.querySelectorAll(".group-rows-body").forEach((body) => {
    setHopsGroupOpen(body, false, false);
  });

  context.table.querySelectorAll("tr.group-row").forEach((row) => {
    row.style.display = "";
  });
}

function hasMatch(row, query) {
  const cells = row.querySelectorAll("td");

  for (const index of SEARCHABLE_CELLS) {
    const cell = cells[index];

    if (cell?.textContent.toLowerCase().includes(query)) {
      return { matched: true, cell };
    }
  }

  return { matched: false, cell: null };
}

function applyState() {
  if (!context) return;

  const query = context.input?.value.trim().toLowerCase() ?? "";
  const region = context.regionSelect?.value ?? "";
  const type = context.typeSelect?.value ?? "";

  if (!query && !region && !type) {
    resetTable();
    return;
  }

  clearHighlights();

  context.table.querySelectorAll(".table-show-type-tr").forEach((header) => {
    const headerRow = header.closest("tr");
    const groupBody = headerRow?.closest("tbody")?.nextElementSibling;

    if (!groupBody || !groupBody.classList.contains("group-rows-body")) {
      return;
    }

    const isRegionMatch = !region || headerRow.dataset.group === region;

    if (!isRegionMatch) {
      headerRow.style.display = "none";
      setHopsGroupOpen(groupBody, false, false);
      return;
    }

    let visibleRows = 0;

    groupBody.querySelectorAll("tr.group-row").forEach((row) => {
      let isVisible = true;

      if (query) {
        const { matched, cell } = hasMatch(row, query);
        isVisible = matched;

        if (matched && cell) {
          cell.classList.add(HIGHLIGHT_CLASS);
        }
      }

      if (isVisible && type) {
        const typeCell = row.querySelectorAll("td")[TYPE_CELL_INDEX];
        isVisible = typeCell?.textContent.trim() === TYPE_LABELS[type];
      }

      row.style.display = isVisible ? "" : "none";
      if (isVisible) visibleRows += 1;
    });

    // Как в карточке солодов: выбор региона без поиска/типа оставляет только заголовок.
    if (!query && !type) {
      headerRow.style.display = "";
      setHopsGroupOpen(groupBody, false, false);
      return;
    }

    // Нет подходящих сортов — скрываем всю группу вместе с заголовком.
    headerRow.style.display = visibleRows > 0 ? "" : "none";
    setHopsGroupOpen(groupBody, visibleRows > 0, false);
  });
}

export function initUsefulMaterialsHopsSearch() {
  if (!getContext()?.input) return;

  context.input.addEventListener("input", applyState);
}

export function initUsefulMaterialsHopsFilter() {
  if (!getContext()) return;

  context.regionSelect?.addEventListener("change", applyState);
  context.typeSelect?.addEventListener("change", applyState);
}
