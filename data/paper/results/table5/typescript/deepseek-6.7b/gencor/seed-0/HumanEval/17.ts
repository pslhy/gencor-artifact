
function parse_music(music_string: string): number[] {
    const musicArray = music_string.split(' ');
    const beatsPerNote = musicArray.map(note => {
        if (note === 'o')
            return 4;
        else if (note === 'o|')
            return 2;
        else if (note === '.|')
            return 1;
        return 0;  // should never happen as input is validated
    });
    return beatsPerNote;
}

// <System Prompt>
//     You are an expert in TypeScript programming. Solve the given problem by writing solution code in TypeScript. When answering, insert the solution code in a ```typescript...``` block.
//     Do not include test cases or explanations as comments in the code.
// 
// < User Prompt >
//     Input to this function is a string representing musical notes in a special ASCII format.
//     Your task is to parse this string and return array of integers corresponding to how many beats does each
//     not last.
//     Here is a legend:
//     'o' - whole note, lasts four beats
//     'o|' - half note, lasts two beats
//     '.|' - quater note, lasts one beat
//     >>> parse_music("o o| .| o| o| .| .| .| .| o o")
//     [4, 2, 1, 2, 2, 1, 1, 1, 1, 4, 4]
