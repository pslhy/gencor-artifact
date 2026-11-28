function count_first_elements(test_tup: (number | [number, number])[]): number {
    let count = 0;
    for (const tup of test_tup) {
        if (typeof tup === "number") {
            count++;
        } else {
            count += tup
                ? tup
                    ? count += 1
                    : 0
                : 0;
        }
    }
    return count;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the number of elements that occurs before the array element in the given array.