function unique_product(list_data: number[]): number { 
    const unique_nums = Array.from(new Set(list_data.filter(num => num !== 0).sort((a, b) => a - b)) 
    .union(new Set(list_data.filter(num => num !== 0).sort((a, b) => a - b).reverse())) 
    .values()) 
    return unique_nums.reduce((product: number, currentValue: number) => product * currentValue, 1);
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to calculate the product of the unique numbers in a given array.