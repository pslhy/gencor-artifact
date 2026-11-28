function freq_count(list1: number[]): {[key: number]: number} {
    let result: {[key: number]: number} = {};
    for (const element of list1) {
        result[element] = (result[element] || 0) + 1;
    }
    return result;
}

// Test case 1:
let input1 = [1, 2, 2, 3, 3, 3];
let expected1 = '{"1": 1, "2": 2, "3": 3}';
let output1 = freq_count(input1).toString();

// Test case 2:
let input2 = [4, 4, 4, 4, 4, 4];
let expected2 = '{"4": 6}';
let output2 = freq_count(input2).toString();

// Test case 3:
let input3 = [1, 2, 3, 4, 5, 6];
let expected3 = '{"1": 1, "2": 1, "3": 1, "4": 1, "5": 1, "6": 1}';
let output3 = freq_count(input3).toString();


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to get the frequency of all the elements in an array, returned as an object.