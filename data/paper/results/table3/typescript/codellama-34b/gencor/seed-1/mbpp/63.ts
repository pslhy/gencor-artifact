
function max_difference(test_list: [number, number][]): number {
    let max_diff = 0
    for (let i = 0; i < test_list.length; i++) {
        for (let j = i + 1; j < test_list.length; j++) {
            let diff = Math.abs(test_list[i]["yvalue" as any] - test_list[j]["yvalue" as any]);
            if (diff > max_diff) {
                max_diff = diff;
            }
        }
    }
    return max_diff;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum difference between available pairs in the given array array.
