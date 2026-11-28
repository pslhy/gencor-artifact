function rgb_to_hsv(r: number, g: number, b: number): number[] {
    r = r / 255;
    g = g / 255;
    b = b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    let v = max;

    // calculate hue
    if (max !== min) {
        const d = max - min;
        if (max === r) {
            h = (g - b) / d * 60;
        } else if (max === g) {
            h = (b - r) / d * 60 + 120;
        } else if (max === b) {
            h = (r - g) / d * 60 + 240;
        }

        // calculate saturation
        if (h < 0) {
            h += 360;
        }
        s = (max === 0 ? 0 : d / max) * 100;
    }
    return [Math.round(h), Math.round(s), Math.round(v * 100)];
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/