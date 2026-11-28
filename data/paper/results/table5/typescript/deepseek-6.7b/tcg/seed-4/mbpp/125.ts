function find_length(string: string): number {
    let count0 = 0;
    let count1 = 0;
    let max_diff = 0;
    let diff = 0;
    let output = 0;
    let n = string.length;
    for (let i = 0; i < n; i++) {
        if (string[i] == '0') {
            count0 += 1;
            diff = count1 - count0;
            if (diff > max_diff) {
                max_diff = diff;
                output = i + 1;
            }
        } else {
            count1 += 1;
            diff = count1 - count0;
            if (diff > max_diff) {
                max_diff = diff;
                output = i + 1;
            }
        }
    }
    return output;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum difference between the number of 0s and number of 1s in any sub-string of the given binary string.