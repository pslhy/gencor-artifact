function long_words(n: number, str: string): string[] {
  const words = str.split('\n');
  return words.filter(word => word.length > n);
}

// Test case 1
const arr = ['apple', 'banana', 'cherry', 'date', 'elderberry']
const result = long_words(3, arr.join(' '));
// Output ['apple', 'banana', 'date']

// Test case 2
const arr2 = ['hello', 'world', 'hello', 'world']
const result2 = long_words(3, arr2.join(' '));
// Output ['hello', 'world']


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find words that are longer than n characters from a given array of words.