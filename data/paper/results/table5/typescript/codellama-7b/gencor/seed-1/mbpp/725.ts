
function extract_quotation(text1: string): any[] {
    const quotes = [text1.indexOf('"'), text1.indexOf('"', text1.indexOf('"') + 1), text1.indexOf('"', text1.indexOf('"', text1.indexOf('"') + 1) + 1), text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"') + 1) + 1) + 1), text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"') + 1) + 1) + 1) + 1), text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"') + 1) + 1) + 1) + 1) + 1), text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"') + 1) + 1) + 1) + 1) + 1) + 1), text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"') + 1) + 1) + 1) + 1) + 1) + 1) + 1), text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"', text1.indexOf('"') + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1];
    const values = [
        "value1",
        "value2",
        "value3",
        "value4",
        "value5",
        "value6",
        "value7",
        "value8",
        "value9",
        "value10",
    ];
    const result = values.map((value, index) => {
        return { value: quotes[index] === -1 ? "" : value, position: quotes[index] };
    });
    return result;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks " " of the given string.
