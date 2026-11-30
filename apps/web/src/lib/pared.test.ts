import assert from 'node:assert/strict';
import { test } from 'node:test';
import { descripcionPared, sinAportes } from './pared.ts';

test('sin aportes mientras no hay nada recaudado', () => {
  assert.equal(sinAportes(0), true);
  // Un ajuste manual negativo no puede dejar el contador en rojo: también cuenta como vacío.
  assert.equal(sinAportes(-50), true);
  assert.equal(sinAportes(1), false);
  assert.equal(sinAportes(3240), false);
});

test('la pared vacía se describe con la meta, no con ceros', () => {
  assert.equal(descripcionPared(0, '0', '10.000', 0), 'Pared de 100 ladrillos todavía sin levantar. La meta es USD 10.000.');
  assert.equal(
    descripcionPared(32, '3.240', '10.000', 32),
    '32 de 100 ladrillos levantados: USD 3.240 de USD 10.000, 32 por ciento de la meta.',
  );
});
