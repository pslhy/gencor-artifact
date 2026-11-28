
function valid_date(date: string): boolean {
    // Check for empty string
    if (date.length === 0) {
        return false;
    }

    // Check if the format is mm-dd-yyyy
    const pattern = /^\d{2}-\d{2}-\d{4}$/;
    if (!pattern.test(date)) {
        return false;
    }

    // Extract the month, day and year
    const parts = date.split('-').map(Number);
    const month = parts[0];
    const day = parts[1];
    const year = parts[2];

    // Check if the month is between 1 and 12
    if (month < 1 || month > 12) {
        return false;
    }

    // Check if the day is valid for the month
    const maxDays = [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (day < 1 || day > maxDays[month]) {
        return false;
    }

    // If the day is February and the year is not a leap year, then it's not valid
    if (month === 2 && year % 4 !== 0) {
        return day === 28;
    }

    return true;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     You have to write a function which validates a given date string and
//     returns true if the date is valid otherwise false.
//     The date is valid if all of the following rules are satisfied:
//     1. The date string is not empty.
//     2. The number of days is not less than 1 or higher than 31 days for months 1,3,5,7,8,10,12. And the number of days is not less than 1 or higher than 30 days for months 4,6,9,11. And, the number of days is not less than 1 or higher than 29 for the month 2.
//     3. The months should not be less than 1 or higher than 12.
//     4. The date should be in the format: mm-dd-yyyy
//     >>> valid_date("03-11-2000")
//     true
//     >>> valid_date("15-01-2012")
//     false
//     >>> valid_date("04-0-2040")
//     false
//     >>> valid_date("06-04-2020")
//     true
//     >>> valid_date("06/04/2020")
//     false
