function check_tuplex(tuplex: (string | number)[], tuple1: any): boolean {  
    return tuplex.includes(tuple1.valueOf() as string | number);  
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether an element exists within an array.