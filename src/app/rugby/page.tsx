import type { Metadata } from "next";
import PaginaDeporte from "@/components/deporte/PaginaDeporte";

export const metadata: Metadata = {
  title: "Rugby",
  description: "Rugby en el VGB Rugby y Hockey Club: categorías, horarios de entrenamiento, plantel, fixture, resultados y fotos.",
  alternates: { canonical: "/rugby" },
};

export default function RugbyPage() {
  return <PaginaDeporte deporte="Rugby" />;
}
