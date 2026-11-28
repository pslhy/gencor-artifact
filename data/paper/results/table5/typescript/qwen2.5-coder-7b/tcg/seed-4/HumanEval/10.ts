function make_palindrome(string: string): string { 
    for (let i = string.length; i >= 0; i--) {
        if (isNaN(isNaN(string.substring(i - string.length).split('').reverse().join('') == string.substring(i - string.length) ? i : -1
    )
    + string.substring(i - string.length).split('').reverse().join('') == string.substring(i - string.length) ? i : -1) != -1
    + string.substring(i - string.length).split('').reverse().join('') 
    .indexOf(string.substring(i - string.length)) > -1 ) {
        return string + string.substring(0, i - 1).split('').reverse().join('');
    } else
    return string + string.substring(0, string.length).split('').reverse().join('');
}
``

(`isNAN(isNaN(...))` as any
            
            
            
            
            ) 
            isNaN(isNaN(string.substring(isFinite
            
            
                    
                    !="" 
                    .split('').reverse().join('') 
                    .indexOf(string.substring(isNaN(isNaN(string.substring(isNaN(isNaN(string.substring(isNaN(isNaN(string.substring(isNaN(isNaN(string.substring(isNaN(isNaN(strin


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