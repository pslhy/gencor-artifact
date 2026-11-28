
function minPath(grid: number[][], k: number): number[] {
  const n = grid.length;
  const m = grid[0].length;
  const visited = new Set<string>();
  const queue: Array<[number, number, string]> = [];

  // Initialize the queue with the starting position
  queue.push([0, 0, '']);

  while (queue.length > 0) {
    const curr = queue.shift()!;
    const row = curr[0];
    const col = curr[1];
    const path = curr[2];

    // If the current position is a valid path of length k, return it
    if (path.length === k) {
      return path.split('-').map(Number);
    }

    // Check all neighbor cells
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        // Make sure the position is within the grid and not already visited
        if (i !== 0 || j !== 0) {
          const newRow = row + i;
          const newCol = col + j;
          const newPos = `${newRow}-${newCol}`;
          if (newRow >= 0 && newRow < n && newCol >= 0 && newCol < m && !visited.has(newPos)) {
            // Mark the position as visited and add it to the queue
            visited.add(newPos);
            queue.push([newRow, newCol, path + '-' + grid[newRow][newCol]]);
          }
        }
      }
    }
  }

  // If no valid path is found, return an empty array
  return [];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a grid with N rows and N columns (N >= 2) and a positive integer k,
//     each cell of the grid contains a value. Every integer in the range [1, N * N]
//     inclusive appears exactly once on the cells of the grid.
//     You have to find the minimum path of length k in the grid. You can start
//     from any cell, and in each step you can move to any of the neighbor cells,
//     in other words, you can go to cells which share an edge with you current
//     cell.
//     Please note that a path of length k means visiting exactly k cells (not
//     necessarily distinct).
//     You CANNOT go off the grid.
//     A path A (of length k) is considered less than a path B (of length k) if
//     after making the ordered arrays of the values on the cells that A and B go
//     through (let's call them lst_A and lst_B), lst_A is lexicographically less
//     than lst_B, in other words, there exist an integer index i (1 <= i <= k)
//     such that lst_A[i] < lst_B[i] and for any j (1 <= j < i) we have
//     lst_A[j] = lst_B[j].
//     It is guaranteed that the answer is unique.
//     Return an ordered array of the values on the cells that the minimum path go through.
//     Examples:
//     >>> minPath([[1, 2, 3], [4, 5, 6], [7, 8, 9]], 3)
//     [1, 2, 1]
//     >>> minPath([[5, 9, 3], [4, 1, 6], [7, 8, 2]], 1)
//     [1]
