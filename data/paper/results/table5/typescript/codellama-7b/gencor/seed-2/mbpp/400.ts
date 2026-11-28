
function extract_freq(test_list: [number, number][]): number {
    let unique_arr = new Set();
    for (let arr of test_list) {
        if (!unique_arr.has(arr)) {
            unique_arr.add(arr);
        }
    }
    return unique_arr.size;
}

const result = extract_freq([[1, 2], [1, 2], [1, 3], [2, 3], [3, 4], [1, 2], [3, 4]]);
console.log(result);

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the number of unique arrays in the given array.
