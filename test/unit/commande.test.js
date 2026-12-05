
const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande - paiement simulé", () => {
  let panier;
  let options;

  beforeEach(() => {
    panier = [{ price: 250, quantity: 2 }];
    options = { ville: "Rabat" };
  });

  it("accepte la commande si le paiement réussit", async () => {
    // Arrange
    const paiement = {
      debiter: sinon.stub().resolves({
        ok: true,
        id: "TX001"
      })
    };

    // Act
    const resultat = await passerCommande(
      panier, options, paiement
    );

    // Assert
    expect(resultat.statut).to.equal("PAYEE");
    expect(resultat.total).to.equal(535);
    expect(resultat.transaction).to.equal("TX001");

    sinon.assert.calledOnceWithExactly(paiement.debiter, 535);
  });

  it("refuse la commande si le paiement échoue", async () => {
    // Arrange
    const paiement = {
      debiter: sinon.stub().resolves({
        ok: false
      })
    };

    // Act
    const resultat = await passerCommande(
      panier, options, paiement
    );

    // Assert
    expect(resultat.statut).to.equal("REFUSEE");
    expect(resultat.total).to.equal(535);
  });
});
