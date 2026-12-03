// One Pound, One Perfect Banana Cake — a classic banana cake built on
// 1 lb (454 g) each of flour, butter, sugar, eggs and very ripe bananas.
// Node 22, standard library only. Writes the recipe to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const RECIPE = `One Pound, One Perfect Banana Cake

Five ingredients, 1 lb (454 g) each: plain flour, soft unsalted butter, caster sugar, eggs (9 large) and very ripe bananas, mashed. Plus 2 tsp baking powder, 1 tsp vanilla, a pinch of salt.

1. Heat oven to 180°C (350°F); butter and line a 23 cm round tin.
2. Beat butter and sugar 4–5 minutes until pale and fluffy.
3. Beat in the eggs one at a time, then the vanilla.
4. Stir in the banana, then fold in flour, baking powder and salt until just combined.
5. Bake 55–65 minutes until golden and a skewer comes out clean; cool 15 minutes in the tin, then turn out.

A golden, buttery crumb; a kitchen smelling of warm banana.

Variations: add 100 g chocolate chips and walnuts; or use brown sugar and 1 tsp cinnamon for half the sugar.

Tips: use bananas almost black — ripe starch is sugar, so the flavour comes through. Stop folding the moment the flour disappears, or the crumb turns tough. Keep the oven shut for the first 40 minutes, so it rises evenly.`;

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), RECIPE, 'utf8');
