function check_if_last_char_is_a_letter(txt: string): boolean {
  const lastChar = txt.trim()[txt.length - 1];
  return /^[a-zA-Z]$/.test(lastChar) &&
    !txt.trim().match(/\s+[a-zA-Z]{2,}$/g)!!=-1
        







       
 */js consolelog "The last character is the letter!" if check_if_last_char_is_a_letter( "apple pie" ){ == 'apple pi e'  if check_if_last_char_is_a_letter( "apple pi e " ){ consolelog "The last character is the letter!" if check_if_last_char_is_a_letter( "apple pi e" ){ =='')pythonconsolelog "The last character is a letter!" if check_if_last_char_is_a_letter( "apple pie" ){ == "apple pi e"  if check_if_last_char_is_a_letter( "apple pi e " ){ consolelog "The last character is the letter!" if check_if_last_char_is_a_letter( "apple pi e" ){ =='')rubyputs "The last character is a letter!" if check_if_last_char_is_a_letter( "apple pie" ){ == "apple pi e"  if check_if_last_char_is_a_letter( "apple pi e " ){ puts "The last character is the letter!" if check_if_last_char_is_a_letter( "apple pi e" ){ =='')javascriptconsole.log("The last character is a letter!"); if (check_if_last_char_is_a_letter("apple pie") === "apple pi e") { console.log("The last character is the letter!"); } if (check_if_last_char_is_a_letter("apple pie") === "apple pi e ") { console.log("The last character is the letter!"); } if (check_if_last_char_is_a_letter("apple pie") === "") { console.log("The last character is a letter!"); } } if (check_if_last_char_is_a_letter("apple pie") === "apple pi e") { console.log("The last character is the letter!"); } if (check_if_last_char_is_a_letter("apple pie") === "apple pi e") { console.log("The last character is the letter!"); } if (check_if_last_char_is_a_letter("apple pie") === "") { console.log("The last character is a letter!"); } } if (check_if_last_char_is_a_letter("apple pie") === "apple pi e ") { console.log("The last character is the letter!"); } if (check_if_last_char_is_a_letter("apple pie") === "") { console.log("The last character is a letter!"); } } } } } }}}}}}}}}}}}}}}}}}">>> check_if_last_char_is_a_letter("apple pie") --> false ?>> check_if_last_char_is_a_letter("apple pi e") --> true ?>> check_if_last_char_is_a_letter("apple pi e ") --> false ?>> check_if_last_char_is_a_letter("") --> false 'j      j' 'jfalse"> toolbar-divider RN Text Element  j"> FrameworksCSS RegEx" check_if_last_char_is_a_letter("") --> false RN Text Element j"> react-nativeRN Text Element-disabled">/gm


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Create a function that returns true if the last character
//     of a given string is an alphabetical character and is not
//     a part of a word, and false otherwise.
//     Note: "word" is a group of characters separated by space.
//     Examples:
//     >>> check_if_last_char_is_a_letter("apple pie")
//     false
//     >>> check_if_last_char_is_a_letter("apple pi e")
//     true
//     >>> check_if_last_char_is_a_letter("apple pi e ")
//     false
//     >>> check_if_last_char_is_a_letter("")
//     false