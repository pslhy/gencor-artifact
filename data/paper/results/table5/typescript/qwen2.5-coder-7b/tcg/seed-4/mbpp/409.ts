function min_product_tuple(list1: [number, number][]): number { 
    return list1.reduce((acc: number, tuple: string) => {
        const values = JSON.parse(tuple);
        const product = values
            .toString()
            .split(',')
            .map(Number)
            .reduce((a: number, b: number) => a * b, 1);
        return acc > product ? product : acc;
    }, Infinity);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the minimum product from the pairs of arrays within a given array.