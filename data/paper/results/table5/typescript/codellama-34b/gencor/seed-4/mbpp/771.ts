
function check_expression(exp: string): boolean {
   if (exp.length === 0) {
      return true;
   }

   const stack = new Array<string>();
   const parentheses = {
      '(': ')',
      '{': '}',
      '[': ']'
   };

   for (let i = 0; i < exp.length; i++) {
      const char = exp[i];
      if (char === '(' || char === '[' || char === '{') {
         stack.push(parentheses[char]);
      } else if (stack.length > 0 && stack[stack.length - 1] === char) {
         stack.pop();
      } else {
         return false;
      }
   }

   return stack.length === 0;
}

// example usage:
console.log(check_expression('[()]{}{[()()]()}')); // true
console.log(check_expression('[(])')); // false

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check if the given expression is balanced or not. https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/
