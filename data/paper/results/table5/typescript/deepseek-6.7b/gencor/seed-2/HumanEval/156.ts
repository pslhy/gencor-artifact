
function int_to_mini_roman(number: number): string {
    const symbol = ["i", "v", "x", "l", "c", "d", "m"];
    const value = [1, 5, 10, 50, 100, 500, 1000];
    let roman = "";
    let i = 6;
    while(number){
        if(number >= value[i]){
            number -= value[i];
            roman += symbol[i];
        }else{
            i--;
        }
    }
    return roman.replace(/i{4}/g,"iv").replace(/i{1}/g,"i").replace(/v{2}/g,"x").replace(/x{4}/g,"xc").replace(/x{1}/g,"x").replace(/l{2}/g,"c").replace(/c{4}/g,"cd").replace(/c{1}/g,"c").replace(/d{2}/g,"m").replace(/m{4}/g,"mmm");
}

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
