function move_num(test_str: string): string { 
    let res_str = test_str.split('').filter(char => !char.match(/[0-9]/g)!) + test_str.split('').filter(char => char.match(/[0-9]/g)!).join('');
    return res_str; 
}

// Test
const result = move_num("abc123");
const expected = 'abc123';
const message = result === expected ? 'Test passed' : 'Test failed';


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to move all the numbers to the end of the given string.