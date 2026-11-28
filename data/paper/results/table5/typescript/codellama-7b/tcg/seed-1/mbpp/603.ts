function get_ludic(n: number): number[] {
    const ludic: number[] = [2];
    const seen: Set<number> = new Set([1]);
    for (let i = 2; i <= n; i += 1) {
        for (let j = 2; j < ludic[j - 2] ** 2; j += 1) {
            if (i % j === 0) {
                seen.add(i);
                break;
            }
        }
        if (!seen.has(i)) {
            ludic.push(i);
        }
    }
    return ludic;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get all lucid numbers smaller than or equal to a given integer.