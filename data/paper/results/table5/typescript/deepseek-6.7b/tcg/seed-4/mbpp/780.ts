function find_combinations(test_list: [number, number][]): [number, number][] {
    let result: [number, number][] = [];
    for(let i = 0; i < test_list.length; i++){
        for(let j = i+1; j < test_list.length; j++){
            result.push([test_list[i][0] + test_list[j][0], test_list[i][1] + test_list[j][1]]);
        }
    }
    return result;
}

// Testing the function
let test_list = [[1, 2], [3, 4], [5, 6]];
let result = find_combinations(test_list.slice(0, 3).sort((a,b) => a[0] - b[0] || a[1] - b[1] ) as [number, number][]);

for(let i = 0; i < result.length; i++) {
    let element = result[i];
    let SumCol = "Sum of Columns: ";
    for(let j = 0; j < element[0].toString().length; j++) {
        SumCol += "--";
    }
    let SumRow = "Sum of Rows: ";
    for(let k = 0; k < element[1].toString().length; k++) {
        SumRow += "--";
    }
    let output = `[${element[0]}, ${element[1]}]`;
    let padding = " ".repeat(output.length - 4);
    let column =`|  ${output}  |`;
    let row =`|  ${padding} |`;
    let sumCol = `|  ${SumCol}-- ]`;
    let sumRow = `|  ${SumRow}-- |`;


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the combinations of sums with arrays in the given array array. https://www.geeksforgeeks.org/tsthon-combinations-of-sum-with-arrays-in-array-array/