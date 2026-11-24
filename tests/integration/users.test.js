const request = require('supertest');
const app = require('../../src/app');
const commandes = require('../../src/commande');
const mailer = require('../../src/mailer');

beforeEach(() => {
  commandes.reset();
});

describe('API demo', () => {
  test('GET /health renvoie ok', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('GET /users/u1 renvoie l utilisateur', async () => {
    const response = await request(app).get('/users/u1');
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id: 'u1', name: 'Ada Lovelace' });
  });

  test('GET /users/inconnu renvoie 404', async () => {
    const response = await request(app).get('/users/inconnu');
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: 'User not found' });
  });

  test('POST /commandes calcule le total et envoie un mail', async () => {
    const response = await request(app).post('/commandes').send({
      email: 'ada@example.test',
      items: [{ prix: 10, qte: 2 }, { prix: 5, qte: 2 }],
    });
    expect(response.status).toBe(201);
    expect(response.body.total).toBe(30);
    expect(mailer.getOutbox()).toHaveLength(1);
    expect(mailer.getOutbox()[0].to).toBe('ada@example.test');
  });

  test('POST /commandes refuse une charge utile invalide', async () => {
    const response = await request(app).post('/commandes').send({ email: 'nope', items: [] });
    expect(response.status).toBe(400);
  });

  test('GET /commandes/:id renvoie la commande créée', async () => {
    const created = await request(app).post('/commandes').send({
      email: 'ada@example.test',
      items: [{ prix: 20, qte: 1 }],
    });
    const response = await request(app).get(`/commandes/${created.body.id}`);
    expect(response.status).toBe(200);
    expect(response.body.total).toBe(20);
  });

  test('GET /commandes/inconnu renvoie 404', async () => {
    const response = await request(app).get('/commandes/inconnu');
    expect(response.status).toBe(404);
  });

  test('POST /login accepte les identifiants de démo', async () => {
    const response = await request(app).post('/login').send({
      email: 'ada@example.test',
      password: 'demo',
    });
    expect(response.status).toBe(200);
    expect(response.text).toContain('id="dashboard"');
  });

  test('POST /login refuse un mot de passe erroné', async () => {
    const response = await request(app).post('/login').send({
      email: 'ada@example.test',
      password: 'wrong',
    });
    expect(response.status).toBe(401);
  });
});
test('ne divulgue pas la technologie du serveur', async () => {
const res = await request(app).get('/users/1');
expect(res.headers['x-powered-by']).toBeUndefined();
});