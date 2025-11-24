// chemistry.js

// collision detection utility
export function isColliding(rectA, rectB) {
  return !(
    rectA.right < rectB.left ||
    rectA.left > rectB.right ||
    rectA.bottom < rectB.top ||
    rectA.top > rectB.bottom
  );
}

// Lookup logic for reactions
import reactionData from "./data/reactions-game.json"; // adjust path if needed

// Build a lookup map for unordered reactant pairs
const lookup = {};
reactionData.validReactions.forEach(r => {
  const key = [r.reactants[0], r.reactants[1]].sort().join("|");
  lookup[key] = r;
});

/**
 * Find a reaction (correct or diversion) for two reactants.
 * @param {string} smilesA
 * @param {string} smilesB
 * @returns {{ products: string[], label: string, isWrong: boolean } | null}
 */
export function findReaction(smilesA, smilesB) {
  const key = [smilesA, smilesB].sort().join("|");
  const found = lookup[key];
  if (!found) return null;
  return {
    products: found.products,
    label: found.label,
    isWrong: !!found.isWrong
  };
}
