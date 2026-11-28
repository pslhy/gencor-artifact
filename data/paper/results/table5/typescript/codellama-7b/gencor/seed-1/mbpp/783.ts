
function rgb_to_hsv(r: number, g: number, b: number): number[] {
    let min = Math.min(r, g, b);
    let max = Math.max(r, g, b);
    let hue = 60 * ((max - min) / (max + min));
    let saturation = (max == 0 ? 0 : 1 - (min / max));
    let value = max;
    return [hue, saturation, value];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/
