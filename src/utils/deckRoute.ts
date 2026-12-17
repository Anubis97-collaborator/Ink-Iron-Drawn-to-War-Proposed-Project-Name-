export type DeckId = "1941" | "1987";

export function detectDeckFromLocation(
  pathname: string,
  search: string,
  hash: string
): DeckId {
  const cleanPath = pathname.replace(/\/+$/, "");
  if (cleanPath.endsWith("/1987")) return "1987";
  const params = new URLSearchParams(search);
  if (params.get("deck") === "1987") return "1987";
  if (hash === "#1987" || hash === "#/1987") return "1987";
  return "1941";
}

export function buildDeckUrl(deck: DeckId, baseUrl = "/"): string {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return deck === "1987" ? `${normalizedBase}1987` : normalizedBase;
}
