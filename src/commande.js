const { total } = require('./panier');
const db = require('./db');
const mailer = require('./mailer');

let sequence = 0;

const create = ({ email, items }) => {
  const commande = {
    id: `cmd-${++sequence}`,
    email,
    items,
    total: total(items),
    status: 'created',
  };
  db.saveCommande(commande);
  mailer.send(email, 'Commande confirmée', `Total: ${commande.total}`);
  return commande;
};

const reset = () => {
  sequence = 0;
  db.clearCommandes();
  mailer.clearOutbox();
};

module.exports = { create, reset };
