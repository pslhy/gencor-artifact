function parse_nested_parens(paren_string: string): number[] {
    const groups = paren_string.split(' ').filter(x => x !== '');
    let result: number[] = [];
    for (let group of groups) {
        let count = 0;
        let maxCount = 0;
        for (let char of group) {
            if (char === '(') {
                count += 1;
                if (count > maxCount) {
                    maxCount = count;
                }
            } else if (char === ')') {
                count -= 1;
            }
        }
        result.push(maxCount);
    }
    return result;
}

parse_nested_parens("(()()) ((())) () ((())()())");

// outputs:
// [2, 3, 1, 3]


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Input to this function is a string represented multiple groups for nested parentheses separated by spaces.
//     For each of the group, output the deepest level of nesting of parentheses.
//     E.g. (()()) has maximum two levels of nesting while ((())) has three.
//     >>> parse_nested_parens("(()()) ((())) () ((())()())")
//     [2, 3, 1, 3]