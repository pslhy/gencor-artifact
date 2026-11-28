function rotate_right(list: number[], m: number): number[] { 
    m = m % list.length; 
    let n = list.length; 
    list.reverse(); 
    let part1 = list.slice(0, m).reverse(); 
    let part2 = list.slice(m, n).reverse(); 
    list = part1.concat(part2); 
    return list; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to rotate a given array by specified number of items to the right direction. https://www.geeksforgeeks.org/tsthon-program-right-rotate-array-n/