export const DADATA_TOKEN = "29d02e2adf2b722411e20a191029cb90280cf018";
export const DADATA_SUGGEST_URL =
  "https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address";

export function dadataInit() {
  const input = document.getElementById("order-address-search");
  if (!input) return;

  Dadata.createSuggestions(input, {
    token: DADATA_TOKEN,
    type: "address",
    hint: false,
    noSuggestionsHint: false,
  });
}
