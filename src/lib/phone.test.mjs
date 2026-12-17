import assert from "node:assert/strict";
import test from "node:test";
import { formatPhone, isPhone } from "./phone.ts";

test("aplica a máscara enquanto a pessoa digita", () => {
  assert.equal(formatPhone(""), "");
  assert.equal(formatPhone("11"), "(11");
  assert.equal(formatPhone("119"), "(11) 9");
  assert.equal(formatPhone("1191234"), "(11) 9123-4");
  assert.equal(formatPhone("11912345678"), "(11) 91234-5678");
});

test("aceita fixo, +55, zero inicial e ignora o que sobra", () => {
  assert.equal(formatPhone("1133334444"), "(11) 3333-4444");
  assert.equal(formatPhone("+55 (11) 91234-5678"), "(11) 91234-5678");
  assert.equal(formatPhone("011 91234-5678"), "(11) 91234-5678");
  assert.equal(formatPhone("55991234567"), "(55) 99123-4567");
  assert.equal(formatPhone("119123456789"), "(11) 91234-5678");
  assert.equal(formatPhone("abc"), "");
});

test("só considera completo com DDD e número", () => {
  assert.equal(isPhone("(11) 91234-5678"), true);
  assert.equal(isPhone("(11) 3333-4444"), true);
  assert.equal(isPhone("(11) 9123-4"), false);
  assert.equal(isPhone(""), false);
});
