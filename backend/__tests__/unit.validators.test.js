import { deviceCreateSchema } from '../src/validators.js';

describe('deviceCreateSchema', () => {
  it('aceita name e mac válidos', () => {
    const { error, value } = deviceCreateSchema.validate({ name: 'A', mac: '11:22' });
    expect(error).toBeUndefined();
    expect(value).toMatchObject({ name: 'A', mac: '11:22' });
  });
  it('rejeita ausência de name', () => {
    const { error } = deviceCreateSchema.validate({ mac: '11:22' });
    expect(error).toBeTruthy();
  });
  it('rejeita ausência de mac', () => {
    const { error } = deviceCreateSchema.validate({ name: 'A' });
    expect(error).toBeTruthy();
  });
});
