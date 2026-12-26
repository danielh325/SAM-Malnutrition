import { AGE0, ARM0, table } from './model.js';

/** WHO rule for children aged 6 to 59 months: arm under 115 mm, or swelling in both feet, is severe. 115 to 124 mm is moderate. */
export const SEVERE = 115, MODERATE = 125;
export const check = (mm, swelling = false) => (swelling || mm < SEVERE ? 'severe' : mm < MODERATE ? 'moderate' : 'normal');

/** What the saved model says, in %. It was trained on made-up children and never sees swelling. */
export const model = (age, mm) => table[age - AGE0][Math.min(table[0].length - 1, Math.max(0, mm - ARM0))];
export const calls = (age, mm) => model(age, mm) >= 50;

/** Share of severe arm sizes, from `low` mm up to the WHO line and over every age, where the model says no. */
export function missed(low) {
  let miss = 0, all = 0; for (let a = 0; a < table.length; a++) for (let mm = low; mm < SEVERE; mm++) { all++; miss += !calls(a + AGE0, mm); }
  return miss / all;
}
