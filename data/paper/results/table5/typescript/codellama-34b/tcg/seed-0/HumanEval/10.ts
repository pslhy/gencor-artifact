function make_palindrome(string: string): string {
  const reverse = (str: string) : string => str.split('').reverse().join('');

  let palindrome = "";
  let i = 0;
  while (i < string.length) {
    if (string[i] === string[string.length - i - 1]) {
      palindrome += string[i++];
    } else {
      break;
    }
  }

  const prefix = string.slice(0, string.length - i);
  const suffix = reverse(prefix);
  return palindrome + suffix;
}

const palindrome = make_palindrome("cata");


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Find the shortest palindrome that begins with a supplied string.
//     Algorithm idea is simple:
//     - Find the longest postfix of supplied string that is a palindrome.
//     - Append to the end of the string reverse of a string prefix that comes before the palindromic suffix.
//     >>> make_palindrome("")
//     ""
//     >>> make_palindrome("cat")
//     "catac"
//     >>> make_palindrome("cata")
//     "catac"