function find_Index(n: number): number {
    let i = 1;
    let sum = 0;

    while (true) {
        sum += i;

        if (sum.toString().length === n) {
            return i;
        }

        if (sum.toString().length > n) {
            return -1;
        }

        i++;
    }
    return -1; // if no such number exists then will return -1
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the index of smallest triangular number with n digits. https://www.geeksforgeeks.org/index-of-smallest-triangular-number-with-n-digits/