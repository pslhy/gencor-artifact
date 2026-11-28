function make_palindrome(string: string): string {
  let longest_postfix = "";
  for (let i = 0; i < string.length; i++) {
    let suffix = string.slice(i);
    if (suffix.split("").reverse().join("") === suffix) {
      longest_postfix = suffix;
      break;
    }
  }
  let reverse_prefix = string.slice(0, string.length - longest_postfix.length);
  return string + reverse_prefix.split("").reverse().join("");
}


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