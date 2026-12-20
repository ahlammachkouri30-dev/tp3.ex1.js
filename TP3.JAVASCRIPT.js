const produits = [ { nom: "Clavier", prix: 250, stock: 10 }, { nom: "Souris", prix: 120, stock: 0 },
     { nom: "ecran", prix: 1800, stock: 5 },
      { nom: "Casque", prix: 350, stock: 8 },
       { nom: "Webcam", prix: 450, stock: 0 } ];

function ParcoursProduits(produit,callback){
    for(let produit of produits){
         callback(produit);}
    }

function afficherProduit(p){
console.log(p);

}
function afficherSiDisponible(ps){
if(ps.stock>0){
    console.log("produit dispo");
}
 console.log("produit non dispo");
}
function afficherAvecReduction(pr){
    console.log(pr.prix-pr.prix*0.1);
}

parcourirProduits(produits,afficherProduit);
parcourirProduits(produits,afficherSiDisponible);
parcourirProduits(produits,afficherAvecReduction);

function filtrerProduits(produits, condition){
let tab=[];
for(let i of produits){
    if (condition(produit)){
        tab.push(produit);
    }
} return tab;
}

function estDisponible(produit){
    return produit.stock>0;
}
function MoinsDe500(produit){
    return produit.prix<500;
}
function RuptureStock(produit){
    return produit.stock===0;
}
 console.log(filtrerProduits(produits, estDisponible));
 console.log(filtrerProduits(produits,MoinsDe500));
 console.log(filtrerProduits(produits,RuptureStock));

function transformerProduits(produits, callback){
let tab=[];
for(let p in produits){
   tab.push(callback(produits[p]));
} 
return tab;
}

function nomProduit(produit){
    return produit.nom;
}

function prixReduction20(produit){
    return produit.prix-((produit.prix*20)/100);
}

function stock(produit){
    return produit.prix*produit.stock;
}

 console.log(transformerProduits(produits,nomProduit));
 console.log(transformerProduits(produits,prixReduction20));
 console.log(transformerProduits(produits,stock));

 function disponible(produit) {
    return produit.stock > 0;
}

console.log(filtrerProduits(produits, disponible));

console.log(filtrerProduits(produits, function(p) {
    return p.stock > 0;
}));

console.log(filtrerProduits(produits, p => p.stock > 0));

produits.forEach(afficherProduit);

produits.forEach(afficherSiDisponible);

produits.forEach(afficherAvecReduction);

console.log(produits.filter(p => p.stock > 0));

console.log(produits.filter(p => p.prix < 500));

console.log(produits.filter(p => p.stock === 0));

console.log(produits.map(p => p.nom));

console.log(produits.map(p => p.prix * 0.8));

console.log(produits.map(p => p.prix * p.stock));

console.log(produits.filter(p => p.stock > 0 && p.prix < 500).map(p => p.nom));

