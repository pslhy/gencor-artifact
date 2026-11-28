function extract_quotation(text1: string): any[] {
    const result: any[] = [];

    const regex = /"(.*?)"/g;
    let match: RegExp;

    while (match = regex.exec(text1!== null && match.hasIndices
           ? text1[match.hasIndices.
           toString()
           .replace("$TEXT$", "Beginning")
           .replace("$TEXT$ = '", '"')
           .replace("/", "")
           .replace(/\\/g, "\\")
           .replace(/^/, "")
           .replace(/.$/, "")
           .replace(/"/g, "")
           .replace(/^\s+|\s+$/g, "")
           .replace(/\s+/g, " ")
           .replace(/\\/g, "\\")
           .replace(/^/g, "")
           .replace(/.$/g, "")
           .replace(/"/g, "")
           .replace(/^\s+|\s+$/g, "")
           .replace(/\s+/g, " ")
           .replace(/\\/g, "\\")
           .replace(/^/g, "")
           .replace(/.$/g, "")
           .replace(/"/g, "")
           .replace(/^/g, "")
           .replace(/.$/g, " ")
           .replace(/"/g, " ")
           .replace(/^\s+/g, " ")
           .replace(/\\/g, "\\")
           .replace(/^/g, "")
           .replace(/;/g, "/")
           .replace(/</g, "\\<")
           .replace(/>/g, "\\>")
           .replace(/\|/g, "\\|")
           .replace(/"/g, "\\\"</"))ixon_Regex = /.


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to extract values between quotation marks " " of the given string.