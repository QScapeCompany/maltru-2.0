const ICON_SHOW =
  '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
  '<path d="M0.833252 9.99998C0.833252 9.99998 4.16659 3.33331 9.99992 3.33331C15.8333 3.33331 19.1666 9.99998 19.1666 9.99998C19.1666 9.99998 15.8333 16.6666 9.99992 16.6666C4.16659 16.6666 0.833252 9.99998 0.833252 9.99998Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#9D9D9D"/>\n' +
  '<path d="M12.5 10C12.5 11.3807 11.3807 12.5 10 12.5C8.61929 12.5 7.5 11.3807 7.5 10C7.5 8.61929 8.61929 7.5 10 7.5C11.3807 7.5 12.5 8.61929 12.5 10Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#9D9D9D"/>\n' +
  "</svg>\n";

const ICON_HIDE =
  '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
  '<g clip-path="url(#clip0_2660_28452)">\n' +
  '<path d="M14.9499 14.95C13.5254 16.0358 11.7908 16.6374 9.99992 16.6667C4.16659 16.6667 0.833252 10 0.833252 10C1.86983 8.06825 3.30753 6.38051 5.04992 5.05M8.24992 3.53333C8.82353 3.39907 9.41081 3.33195 9.99992 3.33333C15.8333 3.33333 19.1666 10 19.1666 10C18.6607 10.9463 18.0575 11.8373 17.3666 12.6583M11.7666 11.7667C11.5377 12.0123 11.2617 12.2093 10.955 12.3459C10.6484 12.4826 10.3173 12.5561 9.98166 12.562C9.64598 12.5679 9.31255 12.5061 9.00126 12.3804C8.68997 12.2547 8.40719 12.0675 8.16979 11.8301C7.93239 11.5927 7.74525 11.31 7.61951 10.9987C7.49377 10.6874 7.43202 10.3539 7.43795 10.0183C7.44387 9.68258 7.51734 9.35154 7.65398 9.04487C7.79062 8.73821 7.98763 8.46221 8.23325 8.23333" stroke-width="1.5" stroke="#9D9D9D"/>\n' +
  '<path d="M0.833252 0.833313L19.1666 19.1666" stroke-width="1.5" stroke="#9D9D9D"/>\n' +
  "</g>\n" +
  "<defs>\n" +
  '<clipPath id="clip0_2660_28452">\n' +
  '<rect width="20" height="20" fill="white"/>\n' +
  "</clipPath>\n" +
  "</defs>\n" +
  "</svg>\n";

export function handlePasswordVisible() {
  const wrappers = document.querySelectorAll(
    ".modal-add-recipient__form-item-password",
  );

  if (!wrappers.length) return;

  wrappers.forEach((wrapper) => {
    const inputPassword = wrapper.querySelector(
      ".modal-add-recipient__form-item-password__input",
    );
    const buttonTogglePassword = wrapper.querySelector(".show-password");

    if (!inputPassword || !buttonTogglePassword) return;

    const updateIcon = () => {
      const isVisible = inputPassword.type === "text";
      buttonTogglePassword.innerHTML = isVisible ? ICON_HIDE : ICON_SHOW;
    };

    const updateVisibility = () => {
      const hasValue = inputPassword.value.length > 0;
      buttonTogglePassword.style.display = hasValue ? "flex" : "none";

      if (!hasValue && inputPassword.type === "text") {
        inputPassword.type = "password";
        updateIcon();
      }
    };

    buttonTogglePassword.addEventListener("click", () => {
      inputPassword.type =
        inputPassword.type === "password" ? "text" : "password";
      updateIcon();
    });

    inputPassword.addEventListener("input", updateVisibility);

    updateIcon();
    updateVisibility();
  });
}
