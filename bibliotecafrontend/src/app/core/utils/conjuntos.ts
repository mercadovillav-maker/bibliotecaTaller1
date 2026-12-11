/** Elementos que están en `a` y no están en `b`. */
export function diferencia(a: Set<number>, b: Set<number>): number[] {
  return Array.from(a).filter(x => !b.has(x));
}

/** true si los dos conjuntos tienen exactamente los mismos elementos. */
export function iguales(a: Set<number>, b: Set<number>): boolean {
  return a.size === b.size && diferencia(a, b).length === 0;
}