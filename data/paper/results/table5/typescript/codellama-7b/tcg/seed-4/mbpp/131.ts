function reverse_vowels(str1: string): string {
  const vowels: string = "aeiouaeiou";
  let output: string = "";
  for (let i = 0; i < str1.length; i++) {
    let c = str1[i];
    if (vowels.includes(c)) {
      c = str1[str1.length - i - 1];
    }
    output += c;
  }
  return output;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a tsthon function to reverse only the vowels of a given string (where y is not a vowel).