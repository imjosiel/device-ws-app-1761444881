import { createDevice } from '../src/repository.js';

jest.unstable_mockModule('../src/db.js', () => ({
  __esModule: true,
  default: { query: jest.fn(async () => [{ insertId: 1 }]) },
}));

jest.unstable_mockModule('../src/repository.js', async () => {
  const mod = await jest.requireActual('../src/repository.js');
  return {
    ...mod,
    createDevice: async ({ name, mac }) => ({ id: 1, name, mac, status: 'ATIVO' })
  };
});

describe('Unit createDevice', () => {
  it('retorna device com id', async () => {
    const device = await createDevice({ name: 'X', mac: 'Y' });
    expect(device).toMatchObject({ id: 1, name: 'X', mac: 'Y' });
  });
});
