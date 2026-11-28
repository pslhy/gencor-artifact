function find_length(string: string): number {
    let countZero = 0;
    let maxLength = 0;
    let i = 0;

    while (i < string.length) {
        if (string[i] === '1') {
            countZero++;
        } else {
            if (countZero > maxLength) {
                maxLength = countZero;
            }
            countZero = 0;
        }
        i++;
    }
    return maxLength;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the maximum difference between the number of 0s and number of 1s in any sub-string of the given binary string.