
function check_monthnumb_number(monthnum2: number): boolean {
    let leapyear = (monthnum2 === 2) ? true : false;
    let num_days = (monthnum2 === 2 && leapyear) ? 29 :
    (monthnum2 === 2 && !leapyear) ? 28 :
    (!(monthnum2 === 2) && (monthnum2 % 4 === 0) && (monthnum2 % 100 !== 0 || monthnum2 % 400 === 0) ? 29 : 28);
    return num_days === 31;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether the given month number contains 31 days or not.
