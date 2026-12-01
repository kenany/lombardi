/**
 * Estimates a one-repetition maximum using Lombardi's formula.
 *
 * @param weight The weight lifted.
 * @param reps The number of repetitions performed with `weight`.
 * @returns The estimated one-repetition maximum.
 *
 * @example
 * ```ts
 * lombardi(100, 10);
 * // => 125.89254117941672
 * ```
 */
export function lombardi(weight: number, reps: number): number {
  return weight * reps ** 0.1;
}
