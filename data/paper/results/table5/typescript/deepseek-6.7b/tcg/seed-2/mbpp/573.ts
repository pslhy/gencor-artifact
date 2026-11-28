function unique_product(list_data: number[]): number {
    let unique = Array.from(new Set(list_data.map(n => n.toString() ))
    .values()).map(n => parseInt(n));
    let product = 1;
    for(let i = 0; i < unique.length; i++){
        product *= unique[i];
    }
    return product;
}

let data = [2,3,4,5,2,6,4];
let result = unique_product(data);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to calculate the product of the unique numbers in a given array.