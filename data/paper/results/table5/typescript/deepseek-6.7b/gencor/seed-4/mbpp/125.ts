
function find_length(string: string): number {
    let count0 = 0;
    let count1 = 0;
    let maxDiff = 0;
    for (let i = 0; i < string.length; i++) {
        if (string[i] === '0') {
            count0++;
        } else if (string[i] === '1') {
            count1++;
        }
        if (count0 === count1 && maxDiff < count1) {
            maxDiff = count1;
        } else if (count0 > count1) {
            count0 = 0;
            count1 = 0;
        }
    }
    return maxDiff * 2;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum difference between the number of 0s and number of 1s in any sub-string of the given binary string.
