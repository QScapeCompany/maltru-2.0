import gsap from "gsap";

const groupStates = new WeakMap();

export function setHopsGroupOpen(groupBody, open, animate = true) {
  if (!groupBody) return;

  const state = groupStates.get(groupBody);
  if (state) state.isOpen = open;

  gsap.killTweensOf(groupBody);
  if (state?.arrow) gsap.killTweensOf(state.arrow);

  if (open) {
    groupBody.style.display = "table-row-group";

    if (animate) {
      gsap.fromTo(
        groupBody,
        { height: 0 },
        { height: "auto", duration: 0.4, ease: "power2.out" },
      );
    } else {
      gsap.set(groupBody, { height: "auto" });
    }
  } else if (animate) {
    gsap.to(groupBody, {
      height: 0,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => {
        if (!groupStates.get(groupBody)?.isOpen) {
          groupBody.style.display = "none";
        }
      },
    });
  } else {
    groupBody.style.display = "none";
    gsap.set(groupBody, { height: 0 });
  }

  if (state?.arrow) {
    if (animate) {
      gsap.to(state.arrow, {
        rotation: open ? 180 : 0,
        duration: 0.4,
        ease: open ? "power2.out" : "power2.in",
      });
    } else {
      gsap.set(state.arrow, { rotation: open ? 180 : 0 });
    }
  }
}

export function initUsefulMaterialsHopsTable() {
  const table = document.querySelector(
    ".school-brewer-useful-materials-hops .table-simple",
  );
  if (!table) return;

  table.querySelectorAll("tbody").forEach((tbody) => {
    const headerRow = tbody.querySelector(".table-show-type-tr");
    const groupRows = Array.from(tbody.querySelectorAll(".group-row"));

    if (!headerRow || groupRows.length === 0) return;

    const groupBody = document.createElement("tbody");
    groupBody.className = "group-rows-body";

    groupRows.forEach((row) => {
      const nameCell = row.querySelector("td");
      const openButton = row.querySelector("button");

      if (openButton && nameCell) {
        openButton.classList.add("modal-useful-materials-hops-open");
        openButton.dataset.hopName = nameCell.textContent.trim();
      }

      groupBody.appendChild(row);
    });

    tbody.after(groupBody);

    headerRow.style.cursor = "pointer";
    groupStates.set(groupBody, {
      isOpen: false,
      arrow: headerRow.querySelector("svg"),
    });
    setHopsGroupOpen(groupBody, false, false);

    headerRow.addEventListener("click", () => {
      const state = groupStates.get(groupBody);
      setHopsGroupOpen(groupBody, !state.isOpen);
    });
  });
}
