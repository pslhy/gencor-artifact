function rgb_to_hsv(r: number, g: number, b: number): number[] { 
    r /= 255; 
    g /= 255; 
    b /= 255; 

    let maxc = Math.max(r, g, b); 
    let minc = Math.min(r, g, b); 
    let delta = maxc - minc; 

    let h: number; 
    let s: number; 
    let v: number; 

    if (maxc == minc) { 
        h = 0; 
    } else if (maxc == r) {
        h = 60 * (((g - b) / delta) % 6); 
    } else if (maxc == g) { 
        h = 60 * (((b - r) / delta) + 2); 
    } else { 
        h = 60 * (((r - g) / delta) + 4); 
    } 

    if (maxc == 0) { 
        s = 0; 
    } else { 
        s = (delta / maxc) * 100; 
    } 

    v = maxc * 100; 

    return [h, s, v]; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/