function max_Abs_Diff(arr: number[]): number {
    let maxDiff = 0;

    for(const [i, x] of arr.slice(1).map((x, i) => [i, x])) {
        const absDiff = Math.abs(arr[i] - x);
        if (absDiff > maxDiff) {
            maxDiff = absDiff;
        }
    }

    return maxDiff;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the maximum difference between any two elements in a given array.