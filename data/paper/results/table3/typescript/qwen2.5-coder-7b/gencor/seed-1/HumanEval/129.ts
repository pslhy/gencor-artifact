
function minPath(grid: number[][], k: number): number[] { // Function to find the minimum path of length k in a grid
    const n = grid.length; // Get the number of rows and columns in the grid
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // Direction arrays for exploring the neighbors
    let minPathValue: number[] = []; // Variable to store the minimum path value

    function dfs(x: number, y: number, path: number[]): void { // Depth-first search function
        if (path.length === k) { // If the path length reaches k
            if (minPathValue.length === 0 || path < minPathValue) { // If no path has been found or the current path is lexicographically smaller
                minPathValue = [...path]; // Update the minimum path value
            }
            return; // End the function
        }
        for (const [dx, dy] of directions) { // For each direction
            const newX = x + dx; // New x-coordinate
            const newY = y + dy; // New y-coordinate
            if (newX >= 0 && newX < n && newY >= 0 && newY < n) { // If the new coordinates are within the grid boundaries
                dfs(newX, newY, [...path, grid[newX][newY]]); // Recur with the new coordinates and the updated path
            }
        }
    }

    for (let i = 0; i < n; i++) { // For each row
        for (let j = 0; j < n; j++) { // For each column
            dfs(i, j, [grid[i][j]]); // Start DFS from the current cell
        }
    }
    return minPathValue; // Return the minimum path value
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
