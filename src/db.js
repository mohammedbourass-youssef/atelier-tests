const users = new Map([
  ['u1', { id: 'u1', name: 'Ada Lovelace', email: 'ada@example.test' }],
  ['u2', { id: 'u2', name: 'Alan Turing', email: 'alan@example.test' }],
]);

const commandes = new Map();

const getUser = (id) => users.get(id) || null;

const findUserByEmail = (email) =>
  [...users.values()].find((user) => user.email === email) || null;

const saveCommande = (commande) => {
  commandes.set(commande.id, commande);
  return commande;
};

const getCommande = (id) => commandes.get(id) || null;

const clearCommandes = () => commandes.clear();

module.exports = {
  getUser,
  findUserByEmail,
  saveCommande,
  getCommande,
  clearCommandes,
};
