import React from "react";
import SvgBase, { Path as PathBase, Circle as CircleBase, Rect as RectBase } from "react-native-svg";
const Svg = SvgBase as any;
const Path = PathBase as any;
const Circle = CircleBase as any;
const Rect = RectBase as any;

const paths: Record<string, React.ReactNode> = {
  home: <Path d="M4 11l8-7 8 7M6 10v10h12V10" />,
  search: <><Circle cx="11" cy="11" r="6.5" /><Path d="M16 16l4.5 4.5" /></>,
  calendar: <><Rect x="4" y="5" width="16" height="16" rx="3" /><Path d="M4 10h16M8 3v4M16 3v4" /></>,
  bookmark: <Path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  user: <><Circle cx="12" cy="8" r="4" /><Path d="M4 21a8 8 0 0 1 16 0" /></>,
  bell: <><Path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6" /><Path d="M10 19a2 2 0 0 0 4 0" /></>,
  back: <Path d="M15 5l-7 7 7 7" />,
  share: <Path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />,
  heart: <Path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  chevron: <Path d="M9 5l7 7-7 7" />,
  close: <Path d="M6 6l12 12M18 6L6 18" />,
  plus: <Path d="M12 5v14M5 12h14" />,
  minus: <Path d="M5 12h14" />,
  location: <><Path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><Circle cx="12" cy="9.5" r="2.5" /></>,
  verified: <><Path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /><Path d="M9 12l2 2 4-4" /></>,
  hotel: <><Path d="M5 21V6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v15" /><Path d="M3 21h18" /><Path d="M12 9v6M9 12h6" /></>,
  clinic: <><Circle cx="12" cy="8" r="4" /><Path d="M4 21a8 8 0 0 1 16 0" /></>,
  hospital: <><Path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /><Path d="M9 12l2 2 4-4" /></>,
  emergency: <Path d="M13 3L5 13h6l-1 8 8-10h-6l1-8z" />,
  menu: <Path d="M4 7h16M4 12h16M4 17h10" />,
  filter: <Path d="M4 6h16M7 12h10M10 18h4" />,
  edit: <Path d="M4 20h4l10-10-4-4L4 16v4zM14 6l4 4" />,
  settings: <><Circle cx="12" cy="12" r="3" /><Path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
  phone: <Path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  star: <Path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 18l-5.8 3 1.1-6.5L2.6 9.8l6.5-.9L12 3z" />,
  check: <Path d="M5 12.5l4.5 4.5L19 7.5" />,
  export: <Path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />,
  building: <><Path d="M3 21h18M5 21V8l7-4 7 4v13" /><Path d="M9 21v-5h6v5" /></>,
  shield: <><Path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /><Path d="M9 12l2 2 4-4" /></>,
};

type Props = { name: string; size?: number; color?: string };

export default function Icon({ name, size = 20, color }: Props) {
  const content = paths[name];
  if (!content) return null;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || "#0f4a38"} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
      {content}
    </Svg>
  );
}
