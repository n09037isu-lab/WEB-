export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        snow: "#F8FAF7",
        alpine: "#1F5F46",
        forest: "#0F2F25",
        moss: "#DDEADF",
        mint: "#7BC9A4",
        granite: "#64706A",
        line: "#D9E1DC",
        sky: "#8DB9C7",
        sand: "#D8C9A3",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(15, 47, 37, 0.08)",
        panel: "0 10px 30px rgba(15, 47, 37, 0.07)",
      },
      fontFamily: {
        sans: [
          "Noto Sans JP",
          "Yu Gothic",
          "Hiragino Kaku Gothic ProN",
          "Meiryo",
          "sans-serif",
        ],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.18)" },
        },
        lineGrow: {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slowZoom: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.045)" },
        },
      },
      animation: {
        float: "float 5.8s ease-in-out infinite",
        pulseSoft: "pulseSoft 2.4s ease-in-out infinite",
        lineGrow: "lineGrow 1.3s ease-out both",
        fadeUp: "fadeUp 0.7s ease-out both",
        slowZoom: "slowZoom 14s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
