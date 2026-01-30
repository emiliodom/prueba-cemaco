/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                azul: "#101E8E",
                verde: "#93D400",
                rojo: "#C02026",
                lila: "#9C6F9B",
                "verde-oscuro": "#334D23",
                rosado: "#E67BAD",
                celeste: "#3B87B2",
                "verde-jugueton": "#1BA85D",
                blanco: "#FFFFFF",
                gris: "#707070",
            },
            fontFamily: {
                inter: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
            },
            keyframes: {
                marquee: {
                    "0%": { transform: "translateX(0)" },
                    "100%": { transform: "translateX(-50%)" },
                },
            },
            animation: {
                marquee: "marquee 18s linear infinite",
            },
        },
    },
    plugins: [],
};
