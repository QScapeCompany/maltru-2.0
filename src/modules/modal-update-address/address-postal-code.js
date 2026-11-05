import {
  DADATA_SUGGEST_URL,
  DADATA_TOKEN,
} from "../../reused-js/dadata-init.js";

const buildAddressQuery = ({ city, street, house }) => {
  const parts = [city, street, house].filter(Boolean);
  return parts.join(", ");
};

const fetchPostalCode = async (query) => {
  const response = await fetch(DADATA_SUGGEST_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Token ${DADATA_TOKEN}`,
    },
    body: JSON.stringify({ query, count: 1 }),
  });

  if (!response.ok) throw new Error(`Dadata error: ${response.status}`);

  const data = await response.json();
  return data.suggestions?.[0]?.data?.postal_code || "";
};

export function initAddressPostalCode() {
  const cityInput = document.getElementById("order-town");
  const streetInput = document.getElementById("order-street");
  const houseInput = document.getElementById("order-house");
  const indexInput = document.getElementById("order-postal-code");

  if (!cityInput || !streetInput || !houseInput || !indexInput) return;

  const updatePostalCode = async () => {
    const city = cityInput.value.trim();
    const street = streetInput.value.trim();
    const house = houseInput.value.trim();

    if (!city || !street || !house) return;

    try {
      const query = buildAddressQuery({ city, street, house });
      const postalCode = await fetchPostalCode(query);
      if (postalCode) indexInput.value = postalCode;
    } catch (error) {
      console.warn("Не удалось получить почтовый индекс:", error);
    }
  };

  [cityInput, streetInput, houseInput].forEach((input) => {
    input.addEventListener("blur", updatePostalCode);
  });
}
