/** Aplica a máscara brasileira: (11) 91234-5678 ou (11) 3333-4444. */
export function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").replace(/^0+/, "");
  // Com mais de 11 dígitos, o 55 da frente é o código do país, não o DDD 55.
  const d = (digits.length > 11 ? digits.replace(/^55/, "") : digits).slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  const split = d.length === 11 ? 7 : 6;
  const end = d.slice(split);
  return `(${d.slice(0, 2)}) ${d.slice(2, split)}${end && `-${end}`}`;
}

export function isPhone(value: string): boolean {
  return /^\(\d{2}\) \d{4,5}-\d{4}$/.test(value);
}
