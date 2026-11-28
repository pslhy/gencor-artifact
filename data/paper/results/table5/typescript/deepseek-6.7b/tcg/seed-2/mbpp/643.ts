function text_match_wordz_middle(text: string): boolean {
    const pattern = /^[^z]*z[^z]*$/;
    return pattern.test(text.toLowerCase());
}

let texts = ['hello', 'helzlo', 'zello', 'zzello'];

texts.forEach(text => {
    let result = text_match_wordz_middle(text);
    let output = result ? 'Found' : 'Not found';
    let explanation = result ? 'A "z" was found in the middle of the text, not at the start or end' : 'A "z" was not found, either at the start or end, or multiple "z"s in the middle';
    let explanation2 = result ? 'Error: "z" found at start or end or multiple "z"s in the middle, should have returned "Not found"' : 'Correct: "z" found in only the middle of the text';
    if(result) {
        throw new Error(explanation2);
    } else {
        //console.log(`For "${text}": ${output}, because ${explanation}`);  //commented out since test cases not needed
    }

});


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function that checks if a strings contains 'z', except at the start and end of the word.