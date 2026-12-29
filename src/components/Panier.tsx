import { formatPrix } from "../outils.ts";
import type { LignePanier } from "../types.ts";

type PanierProps = {
  lignes: LignePanier[];
  total: number;
  onRetirer: (idProduit: number) => void;
};

export function Panier({ lignes, total, onRetirer }: PanierProps) {
  if (lignes.length === 0) {
    return (
      <section className="panier">
        <h2>Votre panier</h2>
        <p>Votre panier est vide.</p>
      </section>
    );
  }

  return (
    <section className="panier">
      <h2>Votre panier</h2>
      <ul>
        {lignes.map((ligne) => (
          <li key={ligne.produit.id}>
            {ligne.produit.nom} × {ligne.quantite} :{" "}
            {formatPrix(ligne.produit.prix * ligne.quantite)}
            <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>
      <p>Total : {formatPrix(total)}</p>
    </section>
  );
}