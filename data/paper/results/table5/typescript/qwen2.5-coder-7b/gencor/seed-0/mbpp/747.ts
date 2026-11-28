
function lcs_of_three(X: string, Y: string, Z: string): number { 
    let m = X.length; 
    let n = Y.length; 
    let o = Z.length; 

    let lcsuff = Array.from({ length: m + 1 }, 
        (el: any) => Array.from({ length: n + 1 }, (el: any) => Array(o + 1).fill(0))); 

    for (let i = 0; i <= m; i++) { 
        for (let j = 0; j <= n; j++) { 
            for (let k = 0; k <= o; k++) { 
                if (i == 0 || j == 0 || k == 0) 
                    lcsuff[i][j][k] = 0; 
                else if (X[i - 1] == Y[j - 1] && X[i - 1] == Z[k - 1]) 
                    lcsuff[i][j][k] = lcsuff[i - 1][j - 1][k - 1] + 1; 
                else
                    lcsuff[i][j][k] = Math.max(Math.max(lcsuff[i - 1][j][k],  
                                            lcsuff[i][j - 1][k]),  
                                            lcsuff[i][j][k - 1]); 
            } 
        } 
    } 

    return lcsuff[m][n][o]; 
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/
