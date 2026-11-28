
function max_fill(grid: number[][], capacity: number): number {
  const m = grid.length; // Number of rows
  const n = grid[0].length; // Number of columns
  let count = 0;

  // Initialize the capacity of each bucket
  const bucketCapacity = Array(n).fill(capacity);

  // Loop through each row
  for (let i = 0; i < m; i++) {
    // Loop through each column
    for (let j = 0; j < n; j++) {
      // Check if the current cell has water (1)
      if (grid[i][j] === 1) {
        // Decrease the capacity of the corresponding bucket
        bucketCapacity[j]--;
        // If the bucket is empty, refill it and count the number of trips
        if (bucketCapacity[j] === 0) {
          bucketCapacity[j] = capacity;
          count++;
        }
      }
    }
  }

  return count;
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
