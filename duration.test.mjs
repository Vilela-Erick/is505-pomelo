import { test } from "node:test";
import assert from "node:assert/strict";
import { example, validate } from "./server/domain.mjs";

function withMinutes(minutes) {
  return {
    ...example,
    sessions: [{ ...example.sessions[0], minutes }],
  };
}

test("Acepta sesiones de 1 a 1440 minutos enteros", () => {
  for (const minutes of [1, 120, 1440]) {
    assert.equal(validate(withMinutes(minutes)), undefined);
  }
});

test("Rechaza sesiones con duraciones inválidas", () => {
  for (const minutes of [0, -1, 1.5, 1441]) {
    assert.match(validate(withMinutes(minutes)), /duración válida/);
  }
});
