import type { Metadata } from "next";
import PaginaDeporte from "@/components/deporte/PaginaDeporte";

export const metadata: Metadata = {
  title: "Hockey",
  description: "Hockey en el VGB Rugby y Hockey Club: categorías, horarios de entrenamiento, plantel, fixture, resultados y fotos.",
  alternates: { canonical: "/hockey" },
};

export default function HockeyPage() {
  return <PaginaDeporte deporte="Hockey" />;
}
