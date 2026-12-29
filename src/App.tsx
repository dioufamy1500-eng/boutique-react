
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
  // 1. État du panier
  const [panier, setPanier] = useState<LignePanier[]>([]);

  // 2. État de la recherche
  const [recherche, setRecherche] = useState("");

  // 3. État de la catégorie
  const [categorie, setCategorie] = useState("toutes");

  // Ajouter un produit
  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit));
  }

  // Retirer un produit
  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit));
  }

  // Calcul du total
  const total = totalPanier(panier);

  // 4. Filtrer les produits
  const texte = recherche.trim().toLowerCase();

  const produitsAffiches = catalogue.filter((p) => {
    const bonneCategorie =
      categorie === "toutes" || p.categorie === categorie;

    const bonNom = p.nom.toLowerCase().includes(texte);

    return bonneCategorie && bonNom;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />

      <main className="page">
        <section>
          {/* Barre de recherche et filtre */}
          <div className="filtres">
            <input
              type="search"
              placeholder="Rechercher un produit"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />

            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
            >
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>

          {/* Catalogue filtré */}
          <Catalogue
            produits={produitsAffiches}
            onAjouter={ajouter}
          />
        </section>

        <Panier
          lignes={panier}
          total={total}
          onRetirer={retirer}
        />
      </main>
    </>
  );
}

export default App;
