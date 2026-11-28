function maxAverageOfPath(cost: number[][]): number { 
    const n = cost.length;
    const dp = Array.from({ length: n }, v => Array(n).fill(-1));

    function pathAverage(i: number, j: number): [number, number] {
        if (i === n - 1 && j === n - 1) return [cost[i][j], 1];
        if (i >= n || j >= n) return [0, 0];

        if (dp[i][j] !== -1) return dp[i][j] as [number, number];

        const right = pathAverage(i, j + 1);
        const down = pathAverage(i + 1, j);

        const totalCost = cost[i][j] + Math.max(right[0], down[0]);
        const totalCells = 1 + Math.max(right[1], down[1]);

        dp[i][j] = [totalCost, totalCells] as [number, number]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.