function rgb_to_hsv(r: number, g: number, b: number): number[] { 
    r /= 255; 
    g /= 255; 
    b /= 255; 
    let max = Math.max(r, g, b); 
    let min = Math.min(r, g, b); 
    let h = 0; 
    let s = 0; 
    let v = max; 
    let d = max - min; 
    s = (max === 0) ? 0 : (d / max); 
    if (max === min) { 
        h = 0; // achromatic 
    } else { 
        if (max === r) { 
            h = (g - b) / d + (g < b ? 6 : 0); 
        } else if (max === g) { 
            h = (b - r) / d + 2; 
        } else if (max === b) { 
            h = (r - g) / d + 4; 
        } 
        h /= 6; 
    } 
    return [h * 360, s * 100, v * 100]; 
} 

// Example usage:
const rgbColor = [1.0, 0.5, 0.2];
const hsvColor = rgb_to_hsv(rgbColor[0], rgbColor[1], rgbColor[2]);


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/