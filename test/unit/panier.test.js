
const { expect } = require("chai");
const { verifierQuantite, calculerTotal } = require("../../src/panier");

describe("Tests du panier", () => {
  let panier;
  const stock = 12;

  beforeEach(() => {
    panier = [{ price: 250, quantity: 2 }];
  });

  // TC01 : quantité égale à 0
  it("TC01 - refuse une quantité de 0", () => {
    expect(() => verifierQuantite(0, stock))
      .to.throw(RangeError);
  });

  // TC02 : quantité minimale valide
  it("TC02 - accepte une quantité de 1", () => {
    expect(() => verifierQuantite(1, stock))
      .to.not.throw();
  });

  // TC03 : quantité égale au stock
  it("TC03 - accepte une quantité de 12", () => {
    expect(() => verifierQuantite(12, stock))
      .to.not.throw();
  });

  // TC04 : quantité supérieure au stock
  it("TC04 - refuse une quantité de 13", () => {
    expect(() => verifierQuantite(13, stock))
      .to.throw("Stock insuffisant");
  });

  // TC05 : livraison payante
  it("TC05 - calcule un total de 535 MAD", () => {
    const total = calculerTotal(panier, { ville: "Rabat" });

    expect(total).to.equal(535);
  });

  // TC06 : livraison gratuite
  it("TC06 - offre la livraison dès 1000 MAD", () => {
    panier[0].quantity = 4;

    const total = calculerTotal(panier, { ville: "Rabat" });

    expect(total).to.equal(1000);
  });

  // Test d'exemple fourni
  it("applique RAMADAN20 à 20 %", () => {
    const total = calculerTotal(panier, {
      ville: "Rabat",
      codes: ["RAMADAN20"]
    });

    expect(total).to.equal(435);
  });
  // TC07 : un code promo ne doit être appliqué qu'une seule fois
it("TC07 - refuse le cumul du même code promo", () => {
  const total = calculerTotal(panier, {
    ville: "Rabat",
    codes: ["RAMADAN20", "RAMADAN20"]
  });

  expect(total).to.equal(435);
});
});
