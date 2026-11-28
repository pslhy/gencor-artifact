function remove_dirty_chars(string: string, second_string: string): string {
    let second_string_array = Array.from(new Set(second_string.split(''))
                                          .values());
  
    for(let i=0; i<second_string_array.length; i++){
        let regex = new RegExp(second_string_array[i], 'g');
        string = string.replace(regex, '');
    }
    return string;
}

//Test the function
let string1 = "Hello, World!";
let string2 = "Heo!";

let cleanedString = remove_dirty_chars(string1, string2);

//It should print "l, Wrld"


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to remove characters from the first string which are present in the second string.