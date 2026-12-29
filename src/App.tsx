import { useState } from "react";
import { catalogue } from "./catalogue.ts";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";
import { Panier } from "./components/Panier.tsx";
import {
  ajouterAuPanier,
  retirerDuPanier,
  nombreArticles,
  totalPanier,
} from "./panier.ts";
import type { LignePanier, Produit } from "./types.ts";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  const total = totalPanier(panier);

  return (
    <main>
      <Entete nombreArticles={nombreArticles(panier)} />
      <div className="page">
        <div>
          <Catalogue produits={catalogue} onAjouter={ajouter} />
        </div>
        <Panier lignes={panier} total={total} onRetirer={retirer} />
      </div>
    </main>
  );
}

export default App;