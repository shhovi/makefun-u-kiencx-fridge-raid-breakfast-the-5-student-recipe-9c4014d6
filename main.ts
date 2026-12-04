import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const recipeLines = [
  'Fridge-Raid Protein Pancake',
  'Serves 1; 10 minutes; about 36g protein.',
  'Ingredients: 2 eggs; 120g Greek yogurt, plus 50g to serve; 45g rolled oats; 50g frozen spinach, thawed and squeezed; 20g grated cheese; 1 tsp oil; 1/4 tsp salt; 2 pinches black pepper; 1 pinch chilli flakes.',
  '1. Whisk eggs, 120g yogurt, oats, salt, pepper and chilli in a mug; rest 2 minutes while the pan heats.',
  '2. Stir in spinach, squeezed very dry, and cheese so the pancake crisps instead of steaming.',
  '3. Add oil to a nonstick pan on medium heat; pour in batter and spread to a thick round.',
  '4. Cook 3 minutes until edges set, flip, then cook 2 minutes until golden and firm.',
  '5. Slide onto a plate, spoon over 50g yogurt, add extra chilli, and eat hot.',
];

const recipe = recipeLines.join('\n');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const characterCount = [...recipe].length;

if (characterCount < 1 || characterCount > 1000) {
  throw new Error(`entry.txt must be 1 to 1000 characters; got ${characterCount}`);
}

if (recipe.trim().length === 0) {
  throw new Error('entry.txt must not be only white space');
}

const requiredParts = ['Ingredients:', '1.', '2.', '3.', '4.', '5.', 'protein'];
for (const part of requiredParts) {
  if (!recipe.includes(part)) {
    throw new Error(`recipe is missing required part: ${part}`);
  }
}

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), recipe, 'utf8');
console.log(`Wrote entry.txt (${characterCount} characters) to ${outputDir}`);
