
function maxAverageOfPath(cost: number[][]): number {
    const n = cost.length;
    const dp = new Array(n + 1).fill(0).map(_ => new Array(n + 1).fill(Number.MIN_SAFE_INTEGER));

    for (let i = n - 1; i >= 0; --i) {
        for (let j = n - 1; j >= 0; --j) {
            dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]) + cost[i][j];
        }
    }

    let maxCost = dp[0][0];
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < n; ++j) {
            let sum = 0;
            for (let k = i; k < n; ++k) {
                sum += cost[k][j];
                if (k < n - 1) {
                    for (let l = j + 1; l < n; ++l) {
                        let tmp = sum / (k - i + 1) + dp[k + 1][l] / (n - (k - i + 1));
                        if (tmp > maxCost) maxCost = tmp;
                    }
                } else {
                    let tmp = sum / (k - i + 1);
                    if (tmp > maxCost) maxCost = tmp;
                }
            }
            sum = 0;
            for (let k = j; k < n; ++k) {
                sum += cost[i][k];
                if (k < n - 1) {
                    for (let l = k + 1; l < n; ++l) {
                        let tmp = sum / (k - j + 1) + dp[l][i + 1] / (n - (k - j + 1));
                        if (tmp > maxCost) maxCost = tmp;
                    }
                } else {
                    let tmp = sum / (k - j + 1);
                    if (tmp > maxCost) maxCost = tmp;
                }
            }
        }
    }
    return maxCost;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.
