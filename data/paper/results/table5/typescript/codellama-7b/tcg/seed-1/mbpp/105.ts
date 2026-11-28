function count(lst: boolean[]): number {
    let countZero = 0;

    for(const elem of lst) {
        if(elem)
            countZero++;
    }

    return countZero;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to count true booleans in the given array.