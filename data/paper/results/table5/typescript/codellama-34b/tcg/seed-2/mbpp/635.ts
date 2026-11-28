function heap_sort(iterable: number[]): number[] {
    let n = iterable.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heap_sort(iterable);
    }
    for (let i = n - 1; i >= 0; i--) {
        let temp = iterable[0];
        iterable[0] = iterable[i];
        iterable[i] = temp;
        heap_sort(iterable);
    }
    return iterable;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to sort the given array.