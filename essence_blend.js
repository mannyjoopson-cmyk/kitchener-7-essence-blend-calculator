/**
 * Damped Top-3 Style Essence Blend Normalizer (Zero-Dependency)
 */
function normalizeEssenceBlend(rawScores, gamma = 1.35) {
  const entries = Object.entries(rawScores)
    .map(([key, val]) => [key, Math.pow(Math.max(Number(val) || 0, 0.1), gamma)])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const total = entries.reduce((sum, [, v]) => sum + v, 0);
  const pcts = entries.map(([, v]) => Math.round((v / total) * 100));
  pcts[0] += 100 - (pcts[0] + pcts[1] + pcts[2]);

  return entries.map(([key], idx) => ({
    rank: idx + 1,
    essence: key,
    percentage: pcts[idx]
  }));
}

if (require.main === module) {
  console.log(normalizeEssenceBlend({
    ethereal: 11, classic: 8, natural: 7, romantic: 4, dramatic: 3, ingenue: 2, gamine: 1
  }));
}

module.exports = { normalizeEssenceBlend };
