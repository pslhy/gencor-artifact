function int_to_mini_roman(number: number): string {
    const digits = String(number).toString().split('');
    const map = new Map<number, string>([
        [1, 'i'], [5, 'v'], [10, 'x'], [50, 'l'], [100, 'c'], [500, 'd'], [1000, 'm']
    ]);
    
    let roman = '';
    
    for (let i = digits.length - 1; i >= 0; i--) {
        const digit = parseInt(digits[i]);
        const unit = Math.pow(10, i);
        
        if (digit === 4) {
            roman += map.get(1 * unit)!!= map.get(5 * unit)!!=
         roman.slice(-1)


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Given a positive integer, obtain its roman numeral equivalent as a string,
//     and return it in lowercase.
//     Restrictions: 1 <= num <= 1000
//     Examples:
//     >>> int_to_mini_roman(19)
//     "xix"
//     >>> int_to_mini_roman(152)
//     "clii"
//     >>> int_to_mini_roman(426)
//     "cdxxvi"