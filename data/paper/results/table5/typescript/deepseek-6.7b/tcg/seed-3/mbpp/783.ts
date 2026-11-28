function rgb_to_hsv(r: number, g: number, b: number): number[] {
    r /= 255;
    g /= 255;
    b /= 255;

    let max = Math.max(r, g, b);
    let min = Math.min(r, g, b);
    let h: number = 0;
    let s: number = (max == 0) ? 0 : (max-min)/max;
    let v: number = max;

    if(max != min){
        let d = max-min;
        h = (g == min) ? (b-r)/d*60 + 120 : 
             (b == min) ? (r-g)/d*60 + 240 :
                           (r-b)/d*60;
    }
    h = h < 0 ? h + 360 : h; 

    return [h, s*100, v*100]; 
}


// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/