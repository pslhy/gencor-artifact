function match_parens(lst: string[]): string {
    const left = [...lst[0] + lst[1] + "()" + lst[1] + lst[0] + "()] // Combine the two strings and add opening and closing parentheses to check balancing.  "||".split("||")] // Create a list of all possible ways to combine the two strings.  for (let i = 0; i < left.length; i++) = ')') {  // Check if the string is balanced.  if (left[i] == '(') {  count++  } else {  count--  }  if (count === 0) {  // Balanced string found, return "||".join(left[i])  "||".join(left[i]) = "||".join("||".join(left[i])) }  return "||".join(left[i]) = "||".join("||".join(left[i])) }}  match_parens(["||", "||", "||"]) = "||".join("||".join([["||", "||", "||"])] = "||".join("||".join([["||", "||", "||"]])) = "||".join("||".join([["||", "||"]])) = "||".join("||".join([["||"]])) = "||".join("||".join(["||"])) = "||""


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You are given an array of two strings, both strings consist of open
//     parentheses '(' or close parentheses ')' only.
//     Your job is to check if it is possible to concatenate the two strings in
//     some order, that the resulting string will be good.
//     A string S is considered to be good if and only if all parentheses in S
//     are balanced. For example: the string '(())()' is good, while the string
//     '())' is not.
//     Return 'Yes' if there's a way to make a good string, and return 'No' otherwise.
//     Examples:
//     >>> match_parens(["()(", ")"])
//     "Yes"
//     >>> match_parens([")", ")"])
//     "No"