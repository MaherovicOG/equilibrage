import "./globals.css";

export const metadata = {
  title: "Répartition équilibrée par groupe",
  description:
    "Entrez le nombre de personnes à ajouter pour chaque groupe de bureaux et voyez combien ajouter à chaque bureau pour équilibrer le groupe.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
