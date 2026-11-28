function unique_product(list_data: number[]): number {
    let uniqueNumbers = Array.from(new Set(list_data.filter(num => num !== 0 && num !== Infinity && isNaN(num) === false && isFinite(num))).
    values() as number[]);
    let product = uniqueNumbers.reduce((acc: number, num: number) => acc * num, 1);
    return uniqueNumbers.length > 0 ? product : 0;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to calculate the product of the unique numbers in a given array.