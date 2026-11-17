import gsap from "gsap";

export function schoolBrewerArticlesCardAccordion() {
  const blockDeliveryItems = document.querySelectorAll(
    ".school-brewer-articles-card__content-two-faq-item",
  );

  if (blockDeliveryItems.length === 0) {
    return;
  }

  const svgClose =
    '<svg width="12" height="2" viewBox="0 0 12 2" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
    '<g clip-path="url(#clip0_1880_31476)">\n' +
    '<path d="M11.2001 0.495117H0.797487C0.387115 0.495117 0.0544434 0.827789 0.0544434 1.23816C0.0544434 1.64853 0.387115 1.9812 0.797487 1.9812H11.2001C11.6105 1.9812 11.9431 1.64853 11.9431 1.23816C11.9431 0.827789 11.6105 0.495117 11.2001 0.495117Z" fill="#5A5A54"/>\n' +
    "</g>\n" +
    "<defs>\n" +
    '<clipPath id="clip0_1880_31476">\n' +
    '<rect width="11.9976" height="1.98145" fill="white"/>\n' +
    "</clipPath>\n" +
    "</defs>\n" +
    "</svg>\n";

  const svgOpen =
    '            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">\n' +
    '              <g clip-path="url(#clip0_2909_36641)">\n' +
    '                <path d="M11.2478 5.24902H0.74985C0.335719 5.24902 0 5.58474 0 5.99887C0 6.413 0.335719 6.74872 0.74985 6.74872H11.2478C11.6619 6.74872 11.9976 6.413 11.9976 5.99887C11.9976 5.58474 11.6619 5.24902 11.2478 5.24902Z" fill="#5A5A54"/>\n' +
    '                <path d="M6.7497 0.74985C6.7497 0.335719 6.41398 0 5.99985 0C5.58572 0 5.25 0.335719 5.25 0.74985V11.2478C5.25 11.6619 5.58572 11.9976 5.99985 11.9976C6.41398 11.9976 6.7497 11.6619 6.7497 11.2478V0.74985Z" fill="#5A5A54"/>\n' +
    "              </g>\n" +
    "              <defs>\n" +
    '                <clipPath id="clip0_2909_36641">\n' +
    '                  <rect width="11.9976" height="11.9976" fill="white"/>\n' +
    "                </clipPath>\n" +
    "              </defs>\n" +
    "            </svg>";

  blockDeliveryItems.forEach((blockDeliveryItem) => {
    const btnToggle = blockDeliveryItem.querySelector(
      ".school-brewer-articles-card__content-two-faq-item-show-more",
    );
    const blockAnimator = blockDeliveryItem.querySelector(
      ".school-brewer-articles-card__content-two-faq-item-body",
    );

    let isOpen = false;

    const showBlock = () => {
      gsap.to(blockAnimator, {
        height: "auto",
        duration: 0.4,
        ease: "power2.inOut",
      });

      isOpen = true;
    };

    const hiddenBlock = () => {
      gsap.to(blockAnimator, {
        height: 0,
        duration: 0.4,
        ease: "power2.inOut",
      });

      isOpen = false;
    };

    btnToggle.addEventListener("click", (e) => {
      if (!isOpen) {
        btnToggle.innerHTML = svgClose;
        showBlock();
      } else {
        btnToggle.innerHTML = svgOpen;
        hiddenBlock();
      }
    });
  });
}
