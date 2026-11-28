function find_even_pair(A: number[]): number {
    let count = 0;
    const odd_counts: number[] = [];
    for (let i = 0; i < 32; i++) {
        odd_counts[i] = 0;
    }
    for (let num of A) {
        let odd_xor = 0;
        for (let i = 0; i < 32; i++) {
            if ((num & (1 << i)) != 0) {
                odd_xor ^= 1;
            }
        }
        count += odd_counts[odd_xor]++;
    }
    return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that counts the number of pairs of integers in an array that xor to an even number.