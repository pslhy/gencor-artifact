
function maxAverageOfPath(cost: number[][]): number {
  let maxAverage = -Infinity;
  const n = cost.length;

  // Initialize dp table with a value of -Infinity
  const dp: number[][] = [];
  for (let i = 0; i < n; i++) {
    dp[i] = new Array(n).fill(-Infinity);
  }

  // Initialize the first row and column with the cost values
  for (let i = 0; i < n; i++) {
    dp[0][i] = cost[0][i];
    dp[i][0] = cost[i][0];
  }

  // Fill in the dp table
  for (let i = 1; i < n; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]) + cost[i][j];
    }
  }

  // Compute the maximum average
  for (let i = 0; i < n; i++) {
    maxAverage = Math.max(maxAverage, dp[n - 1][i] / (n - i));
  }

  return maxAverage;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.
