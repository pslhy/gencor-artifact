
function minPath(grid: number[][], k: number): number[] {
  const n = grid.length;
  const dp: number[][] = [];
  for (let i = 0; i < n; i++) {
    dp[i] = new Array(n).fill(Infinity);
    dp[i][i] = 0;
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const x = grid[i][j];
      if (x <= k) {
        dp[i][j] = 1;
      } else {
        for (let p = i - 1; p <= i + 1; p++) {
          for (let q = j - 1; q <= j + 1; q++) {
            if (p >= 0 && p < n && q >= 0 && q < n && dp[p][q] <= x - k) {
              dp[i][j] = Math.min(dp[i][j], dp[p][q] + 1);
            }
          }
        }
      }
    }
  }
  const path: number[] = [];
  let i = n - 1;
  let j = n - 1;
  while (i >= 0 && j >= 0) {
    path.unshift(grid[i][j]);
    const up = i - 1;
    const left = j - 1;
    if (up >= 0 && left >= 0 && dp[up][left] === dp[i][j] - 1) {
      i = up;
      j = left;
    } else if (up >= 0 && dp[up][j] === dp[i][j] - 1) {
      i = up;
    } else if (left >= 0 && dp[i][left] === dp[i][j] - 1) {
      j = left;
    } else {
      i++;
      j++;
    }
  }
  return path;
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
