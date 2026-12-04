/* =========================================================================
   6D Euclidean Vector Scoring Engine (Pure Logic)
   ========================================================================= */

(function (global) {
  'use strict';

  const BQC = (global.BQC = global.BQC || {});

  function computeUserVector(answers, questions, axisCount = 6) {
    const rawSums = new Array(axisCount).fill(0);
    const axisCounts = new Array(axisCount).fill(0);

    questions.forEach((q, idx) => {
      const val = answers[idx] ?? 3;
      const scored = q.reverse ? (6 - val) : val;
      rawSums[q.axis] += scored;
      axisCounts[q.axis] += 1;
    });

    return rawSums.map((sum, idx) => {
      const count = axisCounts[idx] || 1;
      const minSum = count;
      const range = count * 4; // 1..5 per question => range is 4 * count
      return Math.round(((sum - minSum) / range) * 100);
    });
  }

  function euclideanDistance(v1, v2) {
    let sumSq = 0;
    for (let i = 0; i < v1.length; i++) {
      const diff = v1[i] - v2[i];
      sumSq += diff * diff;
    }
    return Math.sqrt(sumSq);
  }

  function distanceToAffinity(dist) {
    // Max theoretical 6D distance is ~245. Scale cleanly to 0-100%.
    return Math.max(0, Math.min(100, Math.round(100 - (dist / 2.2))));
  }

  function evaluateVector(userVector, colors, characters) {
    const colorMatches = colors
      .map(c => {
        const dist = euclideanDistance(userVector, c.idealVector);
        return { color: c, dist, affinity: distanceToAffinity(dist) };
      })
      .sort((a, b) => a.dist - b.dist);

    const charMatches = characters
      .map(ch => {
        const dist = euclideanDistance(userVector, ch.vector);
        return { character: ch, dist, affinity: distanceToAffinity(dist) };
      })
      .sort((a, b) => a.dist - b.dist);

    return {
      primary: colorMatches[0],
      top4Colors: colorMatches.slice(0, 4),
      allColors: colorMatches,
      closestChar: charMatches[0]
    };
  }

  function generateDemoVector(colors) {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    return randomColor.idealVector.map(v => {
      const jitter = Math.floor(Math.random() * 25) - 12; // -12 to +12
      return Math.max(5, Math.min(98, v + jitter));
    });
  }

  function parseScoresParam(searchString, axisCount = 6) {
    try {
      const params = new URLSearchParams(searchString);
      const sParam = params.get('s');
      if (!sParam) return null;

      const parsed = sParam.split(',').map(n => Number.parseInt(n.trim(), 10));
      if (
        parsed.length === axisCount &&
        parsed.every(n => Number.isInteger(n) && n >= 0 && n <= 100)
      ) {
        return parsed;
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  BQC.SCORING = {
    computeUserVector,
    euclideanDistance,
    distanceToAffinity,
    evaluateVector,
    generateDemoVector,
    parseScoresParam
  };
})(window);
