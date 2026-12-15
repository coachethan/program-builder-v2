// The two fonts the exported Google Sheet uses, so the sample sheet on the export page looks the
// same: Alfa Slab One for the big titles and Nunito (bold) for everything else.
import { Alfa_Slab_One, Nunito } from "next/font/google";

export const alfaSlab = Alfa_Slab_One({ weight: "400", subsets: ["latin"], display: "swap" });
export const nunito = Nunito({ subsets: ["latin"], weight: ["400", "700", "800"], display: "swap" });
