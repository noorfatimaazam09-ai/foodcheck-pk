// FoodCheck PK — curated reference dataset of common food additives.
// Risk levels reflect general international food-safety consensus
// (WHO/FSANZ/EFSA/FDA public guidance), NOT an official PFA ruling.
// levels: "safe" | "caution" | "avoid"

export const RISK_META = {
  safe: { label: "Generally Safe", color: "#6FA287" },
  caution: { label: "Use With Caution", color: "#D9A441" },
  avoid: { label: "Best Avoided", color: "#B23A32" },
};

const additives = [
  { code: "E100", name: "Curcumin (Turmeric)", category: "Colour", level: "safe", uses: "Snacks, mustard, cheese", note: "Natural pigment from turmeric. No known safety concerns at normal food levels." },
  { code: "E102", name: "Tartrazine", category: "Colour", level: "caution", uses: "Sweets, soft drinks, snacks", note: "Synthetic yellow dye. Part of the 'Southampton Six' linked to hyperactivity in some children; banned or requires warning labels in parts of the EU." },
  { code: "E110", name: "Sunset Yellow FCF", category: "Colour", level: "caution", uses: "Squash, sweets, soups", note: "Synthetic dye also in the Southampton Six group; some people report sensitivity reactions." },
  { code: "E120", name: "Cochineal / Carmine", category: "Colour", level: "safe", uses: "Yoghurt, drinks, sweets", note: "Natural colour from insects. Safe for most people; avoid if allergic to carmine or following a strict vegetarian/vegan diet." },
  { code: "E122", name: "Carmoisine", category: "Colour", level: "caution", uses: "Sweets, jellies", note: "Synthetic red azo dye linked to hyperactivity concerns; restricted for children's food in several countries." },
  { code: "E123", name: "Amaranth", category: "Colour", level: "avoid", uses: "Caviar substitutes, some drinks", note: "Banned in the USA since 1976 over cancer concerns in animal studies; still permitted in limited uses elsewhere." },
  { code: "E127", name: "Erythrosine", category: "Colour", level: "avoid", uses: "Glace cherries, some sweets", note: "Linked to thyroid effects in animal studies at high doses; use is restricted in many countries." },
  { code: "E129", name: "Allura Red AC", category: "Colour", level: "caution", uses: "Sweets, drinks, sauces", note: "Southampton Six dye; associated with hyperactivity concerns in children." },
  { code: "E131", name: "Patent Blue V", category: "Colour", level: "caution", uses: "Sweets, ice cream", note: "Can trigger allergic-type reactions in sensitive individuals." },
  { code: "E133", name: "Brilliant Blue FCF", category: "Colour", level: "safe", uses: "Drinks, sweets, ice cream", note: "Widely reviewed synthetic dye; considered low-risk at typical intake levels." },
  { code: "E150a-d", name: "Caramel Colour", category: "Colour", level: "caution", uses: "Cola drinks, sauces, baked goods", note: "Some caramel colours (150c/d) can contain 4-MEI, a compound flagged as a possible carcinogen at high exposure; levels in food are generally low." },
  { code: "E160a", name: "Beta-Carotene", category: "Colour", level: "safe", uses: "Margarine, juices, cheese", note: "Natural pigment and vitamin A precursor. Considered safe." },
  { code: "E171", name: "Titanium Dioxide", category: "Colour", level: "avoid", uses: "Sweets, chewing gum, icing", note: "Banned as a food additive in the EU since 2022 after concerns it may accumulate in the body and affect DNA; still used elsewhere." },
  { code: "E200", name: "Sorbic Acid", category: "Preservative", level: "safe", uses: "Cheese, wine, baked goods", note: "One of the safest preservatives; rarely causes reactions." },
  { code: "E202", name: "Potassium Sorbate", category: "Preservative", level: "safe", uses: "Yoghurt, dried fruit, drinks", note: "Well-studied and considered low-risk at approved levels." },
  { code: "E211", name: "Sodium Benzoate", category: "Preservative", level: "caution", uses: "Soft drinks, pickles, sauces", note: "Can form benzene (a carcinogen) when combined with vitamin C under heat/light; also linked to hyperactivity in some children when paired with certain dyes." },
  { code: "E220", name: "Sulphur Dioxide", category: "Preservative", level: "caution", uses: "Dried fruit, wine, juice concentrates", note: "Can trigger breathing problems in people with asthma or sulphite sensitivity; must be declared on labels." },
  { code: "E223", name: "Sodium Metabisulphite", category: "Preservative", level: "caution", uses: "Dried fruit, sausages, wine", note: "Sulphite compound; same asthma/sensitivity concerns as E220." },
  { code: "E249", name: "Potassium Nitrite", category: "Preservative", level: "avoid", uses: "Cured/processed meats", note: "Nitrites can form nitrosamines, classified by IARC as probable carcinogens, especially relevant with frequent processed-meat consumption." },
  { code: "E250", name: "Sodium Nitrite", category: "Preservative", level: "avoid", uses: "Bacon, sausages, hot dogs, cured meat", note: "Same nitrosamine concern as E249; WHO's IARC classifies processed meat containing nitrites as a Group 1 carcinogen risk factor." },
  { code: "E282", name: "Calcium Propionate", category: "Preservative", level: "safe", uses: "Bread, baked goods", note: "Common mould inhibitor; some anecdotal reports link it to irritability in children, though evidence is limited." },
  { code: "E300", name: "Ascorbic Acid (Vitamin C)", category: "Antioxidant", level: "safe", uses: "Juices, cereals, cured meats", note: "Also a vitamin; safe and often beneficial, though it can interact with benzoates to form benzene (see E211)." },
  { code: "E320", name: "BHA (Butylated Hydroxyanisole)", category: "Antioxidant", level: "avoid", uses: "Chips, cereals, chewing gum", note: "Classified by IARC as possibly carcinogenic to humans; banned in several countries for food use." },
  { code: "E321", name: "BHT (Butylated Hydroxytoluene)", category: "Antioxidant", level: "caution", uses: "Cereals, chewing gum, snack foods", note: "Some animal studies suggest potential health effects at high doses; regulators still permit it within limits." },
  { code: "E330", name: "Citric Acid", category: "Acidity Regulator", level: "safe", uses: "Soft drinks, sweets, jams", note: "Naturally occurring in citrus fruit; very well tolerated." },
  { code: "E407", name: "Carrageenan", category: "Stabiliser/Thickener", level: "caution", uses: "Dairy products, plant milks, deli meats", note: "Some studies suggest degraded carrageenan may irritate the gut; food-grade carrageenan is considered lower risk but remains debated." },
  { code: "E410", name: "Locust Bean Gum", category: "Thickener", level: "safe", uses: "Ice cream, sauces, dairy", note: "Natural plant-derived thickener; well tolerated." },
  { code: "E412", name: "Guar Gum", category: "Thickener", level: "safe", uses: "Sauces, ice cream, baked goods", note: "Natural fibre-based thickener; safe in normal food amounts, though very large amounts may cause bloating." },
  { code: "E421", name: "Mannitol", category: "Sweetener", level: "caution", uses: "Sugar-free sweets, chewing gum", note: "Sugar alcohol; can cause bloating or a laxative effect in larger amounts." },
  { code: "E441", name: "Gelatine", category: "Gelling Agent", level: "safe", uses: "Sweets, marshmallows, desserts", note: "Animal-derived protein; safe, but not suitable for vegetarians/vegans or in some cases halal-certification depends on source." },
  { code: "E450", name: "Diphosphates", category: "Emulsifier/Stabiliser", level: "caution", uses: "Processed meat, baked goods, cheese", note: "High phosphate intake from additives has been linked in studies to cardiovascular and kidney concerns with excessive processed-food consumption." },
  { code: "E471", name: "Mono- and Diglycerides", category: "Emulsifier", level: "safe", uses: "Bread, margarine, ice cream", note: "Very common emulsifier, generally considered safe; some sources may not be vegetarian." },
  { code: "E621", name: "Monosodium Glutamate (MSG)", category: "Flavour Enhancer", level: "safe", uses: "Snacks, instant noodles, savoury seasoning", note: "Extensively studied; major food safety bodies (FDA, EFSA, WHO) consider it safe. 'MSG sensitivity' has not been consistently reproduced in controlled studies." },
  { code: "E627", name: "Disodium Guanylate", category: "Flavour Enhancer", level: "safe", uses: "Instant noodles, snacks, soups", note: "Often used with MSG; considered safe, though sometimes avoided by people with gout due to purine content." },
  { code: "E631", name: "Disodium Inosinate", category: "Flavour Enhancer", level: "safe", uses: "Snacks, instant noodles", note: "Similar profile to E627; safe for most, caution advised for gout sufferers due to purines." },
  { code: "E951", name: "Aspartame", category: "Sweetener", level: "caution", uses: "Diet drinks, sugar-free gum, tabletop sweeteners", note: "WHO's IARC classified it as 'possibly carcinogenic' in 2023 while food safety bodies maintain current intake levels are safe; unsafe for people with the genetic condition PKU." },
  { code: "E952", name: "Cyclamate", category: "Sweetener", level: "caution", uses: "Diet drinks, sweets", note: "Banned in the USA over historic cancer concerns (later disputed); still approved with intake limits in many other countries." },
  { code: "E954", name: "Saccharin", category: "Sweetener", level: "safe", uses: "Diet drinks, sweeteners", note: "Early cancer concerns from the 1970s were later shown not to apply to humans; considered safe by current regulators." },
  { code: "E955", name: "Sucralose", category: "Sweetener", level: "safe", uses: "Diet drinks, baked goods", note: "Widely reviewed and generally considered safe; some newer studies are examining gut-microbiome effects." },
];

export default additives;
