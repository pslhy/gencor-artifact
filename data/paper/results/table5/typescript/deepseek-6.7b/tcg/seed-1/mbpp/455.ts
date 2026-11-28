function check_monthnumb_number(monthnum2: number): boolean {
    if(monthnum2 === 1 || monthnum2 === 3 || monthnum2 === 5 || monthnum2 === 7 || monthnum2 === 8 || monthnum2 === 10 || monthnum2 === 12) {
        return true;
    } else {
        return false;
    }
}

// Tests

let month1: number = 1;
let month2: number = 2;

if (check_monthnumb_number(month1)) {
    let result = `Month number ${month1} has 31 days`; 
    let res = '\nResult: ' + result; 
    let ENV = '\nMonth variations - ENV: ' + '\n'; 
    ENV += 1 + ', ' + 2 + ', ' + 3 + ', ' + 4 + ', ' + 5 + ', ' + 6 + ', ' + 7 + ', ' + 8 + '


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to check whether the given month number contains 31 days or not.