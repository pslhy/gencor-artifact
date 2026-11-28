
function sort_matrix(M: number[][]): number[][] {
    const rows = M.length;
    const cols = M[0].length;
    const sorted_indices = [...Array(rows)];
    for (let r = 0; r < rows; r++) {
        sorted_indices[r] = new Array<number>();
        for (let c = 0; c < cols; c++) {
            sorted_indices[r][c] = r * cols + c;
        }
    }
    sorted_indices.sort((a, b) => (a[rows] + a[cols]) - (b[rows] + b[cols]));
    const sorted_matrix = [...Array(rows)];
    for (let r = 0; r < rows; r++) {
        sorted_matrix[r] = new Array<number>();
        for (let c = 0; c < cols; c++) {
            sorted_matrix[r][c] = M[sorted_indices[r][c] / cols][sorted_indices[r][c] % cols];
        }
    }
    return sorted_matrix;
}

function main() : void {
    const matrix: number[][] = [[1, 2], [3, 4], [5, 6]];
    const sorted_matrix = sort_matrix(matrix);
    console.log(sorted_matrix);
}

main();

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort a given matrix in ascending order according to the sum of its rows.
