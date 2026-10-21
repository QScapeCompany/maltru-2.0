export function choosePointCheckbox() {
  const containers = document.querySelectorAll(
    ".order-placement__ways, .modal-self-pickup__ways",
  );
  if (!containers.length) return;

  containers.forEach((container) => {
    const blocks = container.querySelectorAll(".checkbox");

    blocks.forEach((block) => {
      const input = block.querySelector('input[type="checkbox"]');
      if (!input) return;

      if (input.checked) {
        block.classList.add("active");
      }

      block.addEventListener("click", (e) => {
        if (e.target.closest(".filter-param-text")) return;

        const wasActive = block.classList.contains("active");
        if (wasActive) return;

        blocks.forEach((sibling) => {
          sibling.classList.remove("active");
          const siblingInput = sibling.querySelector('input[type="checkbox"]');
          if (siblingInput) siblingInput.checked = false;
        });

        block.classList.add("active");
        input.checked = true;
      });
    });
  });
}
