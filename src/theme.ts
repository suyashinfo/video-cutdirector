export const theme = {
  ink: "#14213D",
  paper: "#FFF7E6",
  accent: "#E63946",
  highlight: "#FFC300",
  teal: "#2A9D8F",
  blue: "#2563EB",
  white: "#FFFFFF",
  font: "Arial, Helvetica, sans-serif",
};

export type ShotProps = {
  title?: string;
  subtitle?: string;
  value?: number;
  prefix?: string;
  suffix?: string;
  items?: string[];
  accent?: string;
  background?: string;
  foreground?: string;
};
