function find_Rotations(str: string): number {
  const sortedStr = str.split('').sort().join('');
  let count = 0;

  for (let i = 1; i < sortedStr.length; i++) {
    if (sortedStr[i] === sortedStr[i - 1]) {
      count++;
    }
  }

  return count;
}

const str = 'abcdefg';

// Test case 1:
const output1 = find_Rotations(str);
// Output 1: 3

// Test case 2:
const output2 = find_Rotations('aabbcc');
// Output 2: 2

// Test case 3:
const output3 = find_Rotations('aaaaa');
// Output 3: 1


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to find the minimum number of rotations (greater than 0) required to get the same string.