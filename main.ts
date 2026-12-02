import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `UPGRADED FRIED RICE (serves 2)

SAUCE: 2 tbsp light soy, 1 tbsp oyster, 1 tsp dark soy, 1 tsp sesame oil, 1/2 tsp sugar, pinch pepper.

PROTEIN: 150 g chicken thigh, diced 2 cm, marinated 10 min: 1 tsp soy + 1 tsp cornstarch.

VEG: 80 g peas, carrots, 3 spring onion. EGG: 2 eggs, beaten. AROMATICS: 3 garlic cloves, 1 tbsp ginger, 1 shallot, minced. RICE: 400 g day old jasmine rice, cold.

1. Heat wok med-high till water dances; add oil.
2. Eggs in, set 20s, scramble to ribbons; remove.
3. Chicken in one layer, 3-4 min, turning, till browned, no pink when cut; remove.
4. Fry aromatics 30 sec, add veg, 1 min.
5. Add rice; toss 2 min till toasty.
6. Sauce round the wok edge; toss 1 min
7. Return chicken, egg, 1 tbsp chili crisp; toss 30 sec

VARIATIONS: (1) 150 g shrimp, 1 min per side. (2) 150 g smoked tofu, five spice.

TIPS: (1) Day-old rice stays separate. (2) A hot wok gives wok hei; lift off the heat if aromatics scorch. (3) Don't crowd the pan or sauce cold rice, or it goes soggy`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
