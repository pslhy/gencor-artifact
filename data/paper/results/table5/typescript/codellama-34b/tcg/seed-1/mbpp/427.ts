function change_date_format(dt: string): string {
    const year = dt.substring(0, 4);
    const month = dt.substring(5, 2);
    const day = dt.substring(8, 2);
    return `${day}-${month}-${year}`;
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert a date of yyyy-mm-dd format to dd-mm-yyyy format.