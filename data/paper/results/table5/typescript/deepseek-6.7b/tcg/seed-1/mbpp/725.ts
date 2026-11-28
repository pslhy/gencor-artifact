function extract_quotation(text1: string): any[] {
    let regex = /"([^"]*)"/g;
    let result: string[] = [];
  
    let matched_string = regex.exec(text1);
  
    while (matched_string !== null) {
        result.push(matched_string && matched_string[1] ? matched_string
            && matched_string[1]
            .replace(/\\n/g, "\n")
            .replace(/\\r/g, "\r")
            .replace(/\\t/g, "\t")
            .replace(/\\"/g, "\")
            .replace(/\\'/g, "'")
            .replace(/\\\\/g, "\\")
            .replace(/\u2028/g, "\u2028")
            .replace(/\u2029/g, "\u2029")
            .replace(/\\x([0-9A-Fa-f]{2})/g, (match: string) =>
                String.fromCharCode(parseInt(match.substring(3), 16))
            )
            .replace(/\\u([0-9A-Fa-f]{4})/g, (match: string) =>
                String.fromCharCode(parseInt(match.substring(2), 16))
            )
            .replace(/\\uD83C[\uDF00-\uDFFF]/g, (match: string) => {
                const hex = match.substring(4);
                return String.fromCharCode(parseInt("0x1F3" + hex, 16));
            })
            .replace(/\\uD83D[\uDC00-\uDE4F]/g, (match: string) => {
                const hex = match.substring(4);
                return String.fromCharCode(parseInt("0x1F4" + hex, 16));
            })
            .replace(/\\uD83E[\uDD10-\uDEFF]/g, (match: string) => {
                const hex = match.substring(4);
                return String.fromCharCode(parseInt("0x40" + hex, 16));
            })
        .replace(/\\uD83D[\uDE80-\uDEFF]/g, (match: string) => {
            const hex = match.substring(4);
            return String.fromCharCode(parseInt("0x1F5" + hex, 16));
        })
        .replace(/\\uD83D[\uDC00-\uDE4F]/g, (match: string) => {
            const hex = match.substring(4);
            return String.fromCharCode(parseInt("0x1F4" + hex, 16));
        })
        .replace(/\\uD83E[\uDD10-\uDEFF]/g, (match: string) => {


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks " " of the given string.