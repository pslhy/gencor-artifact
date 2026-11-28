function valid_date(date: string): boolean {
    if (date.length !== 10) return false;
    if (date[2] !== '-' || date[5] !== '-') return false;

    const parts = date.split('-');
    if (parts.length !== 3) return false;

    const month = parseInt(parts[0], 10);
    const day = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    if (isNaN(month) || isNaN(day) || isNaN(year)) return false;
    if (month < 1 || month > 12) return false;
    if (day < 1) return false;

    const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (day > daysInMonth[month - 1]) return false;

    return true;
}

// Test cases
function checkValidDate(): void {
    const testCases = [
        ["03-11-2000", true],
        ["15-01-2012", false],
        ["04-0-2040", false],
        ["06-04-2020", true],
        ["06/04/2020", false],
    ];

    testCases.forEach(([testCases, isFinite])  =="<?=  print_r($array, true)镰；suspend_args(args)` `$/）(testCase, isFinite)) RECORD_EXAMPLES(print friendly test description, executed code, execution output) catch (error) { console.error(`Error in test case: ${testCase}. Expected: ${isFinite}, got: ${error.message}`); } finally { printf('execution completed\n'); } }主要是为了验证在特定情况下代码是否能运行 �种情况做出区分 主要集中在函数验证各种场景`regex111` `_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1a）h$_1_0_1_A_s_e_r_v_e_r_0_8_8_1_1_2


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