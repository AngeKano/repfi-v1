import { redirect } from "next/navigation";

// Plus de page d'accueil dans l'application : la vitrine (et le bouton
// « Présentation ») est sur clickinsight.org. Le middleware envoie déjà « / »
// vers /dashboard (connecté) ou /auth/signin ; ceci n'est qu'un filet.
export default function Home() {
  redirect("/auth/signin");
}
