# West Kountry Casuals — boutique 3D

Site e-commerce streetwear immersif : Next.js 15 (App Router), React Three Fiber + drei, GSAP ScrollTrigger, Lenis, Tailwind CSS v4, Motion, Zustand.

## Lancer

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build      # build de production
npm run start      # sert le build
```

## Structure

- `app/` : pages (accueil, `/shop`, `/product/[slug]`, `/wishlist`, `/checkout`) et transition de page (`template.tsx`).
- `components/home/` : sections de l'accueil (hero 3D avec ballon en cuir, manifeste, galerie horizontale épinglée, veste 3D pilotée au scroll, lookbook, catégories, marquee).
- `components/three/` : scènes 3D. Le ballon et les vêtements sont générés en code (aucun téléchargement), chargés à la demande et mis en pause hors écran.
- `lib/products.ts` : catalogue fictif. Modifiez les produits, prix, couleurs et tailles ici.
- `lib/store.ts` : panier + wishlist (sauvegardés dans le navigateur).
- `public/brand/` : logo détouré (versions claire/foncée). Régénérer depuis le logo source : `npm run logo -- chemin/vers/logo.jpg`.

## Brancher de vrais modèles 3D

Ajoutez un fichier `.glb` optimisé dans `public/models/` puis le champ `model: "/models/mon-produit.glb"` sur le produit dans `lib/products.ts`. La fiche produit chargera ce modèle à la place du modèle procédural.

## Photos

Les visuels produits et le lookbook sont des illustrations vectorielles générées à partir des silhouettes. Remplacez-les par vos photos (dossier `public/lookbook/`) dans `components/home/Lookbook.tsx` et `components/ProductCard.tsx`.

## Checkout

Le paiement est une démo : aucun paiement réel n'est pris. Branchez Stripe ou Shopify pour la production.
