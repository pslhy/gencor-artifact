function extract_freq(test_list: [number, number][]): number {
    const numSet = new Set<string>();
    for (let arr of test_list) {
        arr = arr;
        numSet.add(arr[0].toString() + arr[1]);
    }
    return numSet.size;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract the number of unique arrays in the given array.