
function rgb_to_hsv(r: number, g: number, b: number): number[] { 
    r /= 255; 
    g /= 255; 
    b /= 255; 

    let maxc = Math.max(r, g, b); 
    let minc = Math.min(r, g, b); 
    let delta = maxc - minc; 

    let h: number = 0; 
    let s: number = 0; 
    let v: number = maxc; 

    if (maxc != 0) { 
        s = delta / maxc; 
        if (r == maxc) { 
            h = (g - b) / delta; 
        } else if (g == maxc) { 
            h = 2 + (b - r) / delta; 
        } else if (b == maxc) { 
            h = 4 + (r - g) / delta; 
        } 
    } 

    h = Math.min(h * 60, 360); 

    if (h < 0) { h += 360; } 

    return [h, s, v]; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/
