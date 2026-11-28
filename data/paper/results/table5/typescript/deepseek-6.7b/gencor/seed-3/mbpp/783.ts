
function rgb_to_hsv(r: number, g: number, b: number): number[] {
    r /= 255;
    g /= 255;
    b /= 255;

    let max = Math.max(r, g, b);
    let min = Math.min(r, g, b);
    let h = 0;
    let s = max === 0 ? 0 : (max - min) / max;
    let v = max;

    if (max === min) {
        h = 0;
    } else {
        let d = max - min;
        if (r === max) {
            h = (g - b) / d + (g < b ? 6 : 0);
        } else if (g === max) {
            h = (b - r) / d + 2;
        } else if (b === max) {
            h = (r - g) / d + 4;
        }
        h /= 6;
    }

    return [h * 360, s * 100, v * 100];
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/
