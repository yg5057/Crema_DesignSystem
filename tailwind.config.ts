import type { Config } from "tailwindcss";

/**
 * Crema Design System — Tailwind Config
 * tokens/ 폴더의 CSV(Figma Variables 내보내기)를 그대로 매핑한 설정입니다.
 */

// ── Primitive Colors (crema_colors_primitive.csv) ──────────────
const primitive = {
  gray: {
    50: "#F7F7F7", 100: "#EFEFEF", 200: "#DCDCDC", 300: "#C7C7C7",
    400: "#ADADAD", 500: "#8C8C8C", 600: "#6E6E6E", 700: "#595959",
    800: "#3D3D3D", 900: "#1C1C1C",
  },
  orange: {
    50: "#FDF3EE", 100: "#FAE0D5", 200: "#F6C4AD", 300: "#F2A080",
    400: "#EC7A55", 500: "#E55A2B", 600: "#D14721", 700: "#B83A16",
    800: "#8E2A0D", 900: "#6B1E07",
  },
  red: {
    100: "#FDE9E9", 200: "#F9C3C3", 300: "#F49898", 400: "#EE6B6B",
    500: "#E53B3B", 600: "#D42222", 700: "#BE1C1C", 800: "#A01515",
    900: "#7A0D0D",
  },
  green: {
    100: "#D2F5E2", 200: "#A8EBC4", 300: "#7DDBA9", 400: "#54CC8E",
    500: "#2ABD70", 600: "#22A361", 700: "#1E8750", 800: "#17663F",
    900: "#0D4A2E",
  },
  yellow: {
    50: "#FEFDF0", 100: "#FCF8D7", 200: "#F9F2B0", 300: "#F5E884",
    400: "#F2DC58", 500: "#EDD024", 600: "#D4AE00", 700: "#BD9400",
    800: "#9C6E00", 900: "#7A5600",
  },
  black: "#000000",
  white: "#FFFFFF",
};

// ── Semantic Colors (crema_colors_semantic.csv) ────────────────
const semantic = {
  // 텍스트: text-label-*
  label: {
    white: primitive.white,
    deep: primitive.gray[900],
    strong: primitive.gray[800],
    DEFAULT: primitive.gray[700],
    subtle: primitive.gray[600],
    subtler: primitive.gray[500],
    active: primitive.orange[700],
    primary: primitive.orange[500],
    error: primitive.red[500],
  },
  // 배경/채움: bg-fill-*
  fill: {
    white: primitive.white,
    "footer-gray": primitive.gray[50],
    "input-gray": primitive.gray[100],
    disabled: primitive.gray[200],
    light: primitive.gray[300],
    medium: primitive.gray[400],
    active: primitive.orange[700],
    primary: primitive.orange[500],
    "tooltip-orange": primitive.orange[200],
    "selected-orange": primitive.orange[100],
    "timer-red": primitive.red[200],
    "foodbar-green": primitive.green[500],
    "number-yellow": primitive.yellow[500],
    "banner-yellow": primitive.yellow[100],
  },
  // 테두리: border-line-*
  line: {
    white: primitive.white,
    strong: primitive.gray[900],
    medium: primitive.gray[600],
    light: primitive.gray[400],
    subtle: primitive.gray[300],
    subtler: primitive.gray[200],
    primary: primitive.orange[500],
    secondary: primitive.orange[200],
    error: primitive.red[500],
  },
  // 페이지 배경: bg-background-*
  background: {
    DEFAULT: primitive.white,
    plain: primitive.white,
  },
  // 딤/오버레이: bg-opacity-* (Transparency 토큰)
  dim: {
    deep: "rgba(0,0,0,0.87)",
    strong: "rgba(0,0,0,0.70)",
    medium: "rgba(0,0,0,0.55)",
    light: "rgba(0,0,0,0.38)",
    subtle: "rgba(0,0,0,0.12)",
  },
};

// ── Semantic Colors (theme.css CSS 변수 기반, 다크모드 대응) ────
// theme.css의 :root / .dark 변수를 유틸리티 클래스로 노출합니다.
const themeVars = {
  background: { DEFAULT: "var(--background)", plain: "var(--background)" },
  foreground: "var(--foreground)",
  card: { DEFAULT: "var(--card)", foreground: "var(--card-foreground)" },
  popover: { DEFAULT: "var(--popover)", foreground: "var(--popover-foreground)" },
  primary: { DEFAULT: "var(--primary)", foreground: "var(--primary-foreground)" },
  secondary: { DEFAULT: "var(--secondary)", foreground: "var(--secondary-foreground)" },
  muted: { DEFAULT: "var(--muted)", foreground: "var(--muted-foreground)" },
  accent: { DEFAULT: "var(--accent)", foreground: "var(--accent-foreground)" },
  destructive: { DEFAULT: "var(--destructive)", foreground: "var(--destructive-foreground)" },
  border: "var(--border)",
  input: { DEFAULT: "var(--input)", background: "var(--input-background)" },
  "switch-background": "var(--switch-background)",
  ring: "var(--ring)",
  chart: {
    1: "var(--chart-1)", 2: "var(--chart-2)", 3: "var(--chart-3)",
    4: "var(--chart-4)", 5: "var(--chart-5)",
  },
  sidebar: {
    DEFAULT: "var(--sidebar)",
    foreground: "var(--sidebar-foreground)",
    primary: "var(--sidebar-primary)",
    "primary-foreground": "var(--sidebar-primary-foreground)",
    accent: "var(--sidebar-accent)",
    "accent-foreground": "var(--sidebar-accent-foreground)",
    border: "var(--sidebar-border)",
    ring: "var(--sidebar-ring)",
  },
};

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/stories/**/*.{ts,tsx}",
  ],
  theme: {
    // ── Breakpoints (crema_breakpoints.csv) ────────────────────
    screens: {
      mobile: "360px",   // 4 col / gutter 16 / margin 16
      tablet: "768px",   // 8 col / gutter 16 / margin 24
      nav: "1024px",     // 12 col / gutter 20 / margin 32
      desktop: "1280px", // 12 col / gutter 20 / margin 40, max 1280
    },
    extend: {
      colors: { ...primitive, ...semantic, ...themeVars },

      // ── Typography (crema_typography.csv) — text-* ───────────
      fontSize: {
        display1: ["40px", { lineHeight: "56px", fontWeight: "600", letterSpacing: "0" }],
        display2: ["32px", { lineHeight: "48px", fontWeight: "700", letterSpacing: "-0.5px" }],
        title1: ["32px", { lineHeight: "48px", fontWeight: "700", letterSpacing: "0" }],
        "title2-bold": ["24px", { lineHeight: "36px", fontWeight: "700", letterSpacing: "0" }],
        "title2-medium": ["24px", { lineHeight: "36px", fontWeight: "500", letterSpacing: "0" }],
        title3: ["20px", { lineHeight: "34px", fontWeight: "700", letterSpacing: "0" }],
        title4: ["18px", { lineHeight: "18px", fontWeight: "700", letterSpacing: "0" }],
        heading1: ["32px", { lineHeight: "48px", fontWeight: "600", letterSpacing: "-0.5px" }],
        heading2: ["24px", { lineHeight: "24px", fontWeight: "700", letterSpacing: "0" }],
        body1: ["16px", { lineHeight: "24px", fontWeight: "400", letterSpacing: "0" }],
        body2: ["14px", { lineHeight: "17px", fontWeight: "600", letterSpacing: "0" }],
        body3: ["12px", { lineHeight: "17px", fontWeight: "400", letterSpacing: "0" }],
        "label1-semibold": ["20px", { lineHeight: "20px", fontWeight: "600", letterSpacing: "0" }],
        "label1-regular": ["20px", { lineHeight: "20px", fontWeight: "400", letterSpacing: "0" }],
        label2: ["18px", { lineHeight: "18px", fontWeight: "700", letterSpacing: "0" }],
        "label3-semibold": ["16px", { lineHeight: "16px", fontWeight: "600", letterSpacing: "0" }],
        "label3-medium": ["16px", { lineHeight: "16px", fontWeight: "500", letterSpacing: "0" }],
        "label4-bold": ["14px", { lineHeight: "14px", fontWeight: "700", letterSpacing: "0" }],
        "label4-semibold": ["14px", { lineHeight: "14px", fontWeight: "600", letterSpacing: "-0.5px" }],
        "label4-medium": ["14px", { lineHeight: "14px", fontWeight: "500", letterSpacing: "0" }],
        "label5-bold": ["12px", { lineHeight: "12px", fontWeight: "700", letterSpacing: "0" }],
        "label5-semibold": ["12px", { lineHeight: "12px", fontWeight: "600", letterSpacing: "0" }],
        "label5-medium": ["12px", { lineHeight: "12px", fontWeight: "500", letterSpacing: "0" }],
        caption1: ["16px", { lineHeight: "19px", fontWeight: "500", letterSpacing: "0" }],
        "caption2-bold": ["14px", { lineHeight: "14px", fontWeight: "700", letterSpacing: "0" }],
        "caption2-medium": ["14px", { lineHeight: "14px", fontWeight: "500", letterSpacing: "0" }],
        caption3: ["12px", { lineHeight: "18px", fontWeight: "400", letterSpacing: "0" }],
      },

      fontFamily: {
        sans: [
          "Pretendard Variable", "Pretendard", "-apple-system",
          "BlinkMacSystemFont", "system-ui", "Roboto",
          "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo",
          "Noto Sans KR", "Malgun Gothic", "sans-serif",
        ],
      },

      // ── Spacing (crema_spacing.csv) — p-*, m-*, gap-* ─────────
      spacing: {
        none: "0px",
        "7xs": "2px", "6xs": "4px", "5xs": "8px", "4xs": "12px",
        "3xs": "16px", "2xs": "20px", xs: "24px", sm: "28px",
        md: "32px", lg: "36px", xl: "40px", "2xl": "44px",
        "3xl": "48px", "4xl": "52px", "5xl": "56px", "6xl": "60px",
        "7xl": "64px",
      },

      // ── Shape / Radius (crema_shape.csv) — rounded-* ──────────
      borderRadius: {
        none: "0px",
        "3xs": "2px", "2xs": "4px", xs: "8px", sm: "12px",
        md: "16px", lg: "20px", xl: "24px", "2xl": "28px",
        "3xl": "32px", circle: "999px",
      },

      // ── Border Weight (crema_shape.csv) — border-* ────────────
      borderWidth: {
        sm: "1px",
        md: "1.5px",
        lg: "2px",
      },

      // ── Shadow (crema_shadow.csv) — shadow-* ──────────────────
      boxShadow: {
        dropdown: "0px 4px 10px 0px rgba(0,0,0,0.12)",
        card: "0px 0px 4px 0px rgba(95,95,96,0.12), 0px 2px 8px 0px rgba(95,95,96,0.08)",
        emphasize: "0px 0px 1.5px 0px rgba(0,0,0,0.38), 0px 4px 12px 0px rgba(0,0,0,0.04)",
      },

      // ── Grid Gutter (crema_breakpoints.csv) ───────────────────
      gap: {
        "gutter-mobile": "16px",
        "gutter-tablet": "16px",
        "gutter-pc": "20px",
      },
      maxWidth: {
        desktop: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
