import React from "react";
import { Text } from "react-native";

const emojiMap: Record<string, string> = {
  home: "🏠",
  search: "🔍",
  calendar: "📅",
  bookmark: "🔖",
  user: "👤",
  bell: "🔔",
  back: "←",
  heart: "❤️",
  chevron: "›",
  close: "✕",
  plus: "+",
  minus: "−",
  location: "📍",
  verified: "✓",
  hotel: "🏨",
  clinic: "🏥",
  hospital: "🏥",
  emergency: "🚨",
  star: "⭐",
  building: "🏨",
  shield: "🛡️",
  menu: "☰",
  filter: "⚙️",
  edit: "✎",
  settings: "⚙️",
  phone: "📞",
  check: "✓",
  export: "↗",
};

type Props = { name: string; size?: number; color?: string };

export default function Icon({ name, size = 20, color }: Props) {
  const glyph = emojiMap[name];
  if (!glyph) return null;
  return <Text style={{ fontSize: size, color: color || "#0f4a38", lineHeight: size + 2 }}>{glyph}</Text>;
}