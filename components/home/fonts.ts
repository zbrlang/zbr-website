import { Instrument_Serif, Inter, Space_Grotesk, Unbounded } from "next/font/google";

const display = Unbounded({ subsets: ["latin"], variable: "--f-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const body = Inter({ subsets: ["latin"], variable: "--f-body" });
const soft = Space_Grotesk({ subsets: ["latin"], variable: "--f-soft" });

export const fonts = `${display.variable} ${serif.variable} ${body.variable} ${soft.variable}`;
