function max_run_uppercase(test_str: string): number {
   const uppercase_lowercase: { [key: string]: number } = { "a": 0, "b": 0, "c": 0, "d": 0, "e": 0, "f": 0, "g": 0, "h": 0, "i": 0, "j": 0, "k": 0, "l": 0, "m": 0, "n": 0, "o": 0, "p": 0, "q": 0, "r": 0, "s": 0, "t": 0, "u": 0, "v": 0, "w": 0, "x": 0, "y": 0, "z": 0 };
   let max_run: number = 0;
   let current_run: number = 0;

   for (let i: number = 0; i < test_str.length; i++) {
       const current_char: string = test_str.charAt(i);
       if (uppercase_lowercase[current_char.toLowerCase()] === current_char.toUpperCase()


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find maximum run of uppercase characters in the given string.