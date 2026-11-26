export function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function categoryColor(category: "hotel" | "clinic" | "hospital"): string {
  switch (category) {
    case "hotel":
      return "#F5A524";
    case "clinic":
      return "#2FCB8C";
    case "hospital":
      return "#0A6EBD";
  }
}

export function categoryLabel(category: "hotel" | "clinic" | "hospital"): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}
