
function max_fill(grid: number[][], capacity: number): number {
  let result = 0;
  let rowSum = 0;
  let colSum = 0;

  // Calculate the sum of all rows and columns
  for (const row of grid) {
    rowSum += row.reduce((a: number, b: number) => a + b, 0);
    colSum += row.reduce((a: number, b: number) 
    => Math.max(a, b), 0);
  }

  // Calculate the maximum water level that can be reached
  const maxLevel = Math.max(rowSum, colSum);

  // Calculate the number of times the bucket must be lowered
  for (let i = 0; i < capacity; i++) {
    result += maxLevel - i;
  }

  return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given a rectangular grid of wells. Each row represents a single well,
//     and each 1 in a row represents a single unit of water.
//     Each well has a corresponding bucket that can be used to extract water from it,
//     and all buckets have the same capacity.
//     Your task is to use the buckets to empty the wells.
//     Output the number of times you need to lower the buckets.
//     Example 1:
//     >>> max_fill([[0, 0, 1, 0], [0, 1, 0, 0], [1, 1, 1, 1]], 1)
//     6
//     Example 2:
//     >>> max_fill([[0, 0, 1, 1], [0, 0, 0, 0], [1, 1, 1, 1], [0, 1, 1, 1]], 2)
//     5
//     Example 3:
//     >>> max_fill([[0, 0, 0], [0, 0, 0]], 5)
//     0
//     Constraints:
//     * all wells have the same length
//     * 1 <= grid.length <= 10^2
//     * 1 <= grid[:,1].length <= 10^2
//     * grid[i][j] -> 0 | 1
//     * 1 <= capacity <= 10
