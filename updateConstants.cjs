const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, 'src', 'constants.ts');
let content = fs.readFileSync(targetPath, 'utf8');

// Use an AST or regex approach. Given the scale, we can regex replace the options array slightly manually, 
// but it's safer to just do a string replacement for the `/` separated questions.

// Actually, since there are many questions, and we want to change:
// options: ["harmful / pollution", "clean / recycling", "natural / weather", "safe / protection"],
// to:
// type: "MULTI_SELECT",
// options: ["harmful", "pollution", "clean", "recycling", "natural", "weather", "safe", "protection"],
// correct_answer: "harmful, pollution",

const sectionRegex = /questions:\s*\[([\s\S]*?)\]\n\s*}/g;

const parsedContent = content.replace(/{\s*id: \d+,\s*question_text: "[^"]+",(?:\s*type: "[^"]+",)?(?:\s*image_url: "[^"]+",)?\s*options: \[[^\]]+\],\s*correct_answer: "[^"]+",\s*explanation_correct: "[^"]+",\s*explanation_wrong: "[^"]+",\s*hint: "[^"]+"\s*}/g, (match) => {

    // Check if it's a candidate for multi-select (has / in the correct answer)
    const correctAnswerMatch = match.match(/correct_answer:\s*"([^"]+)"/);
    if (!correctAnswerMatch) return match;

    const correctAnswer = correctAnswerMatch[1];
    if (correctAnswer.includes(' / ') && !match.includes('type: "INPUT"')) {
        // Extract options
        const optionsMatch = match.match(/options:\s*\[(.*?)\]/);
        if (!optionsMatch) return match;

        let rawOptions = optionsMatch[1];
        // Split by comma and string quotes to get individual items from ["a / b", "c / d"]
        const optionStrings = [...rawOptions.matchAll(/"([^"]+)"/g)].map(m => m[1]);

        // Flatten the split parts
        let allWords = new Set();
        optionStrings.forEach(opt => {
            opt.split(' / ').forEach(word => {
                allWords.add(word);
            });
        });

        const newOptionsString = Array.from(allWords).map(w => `"${w}"`).join(', ');
        const newCorrectAnswer = correctAnswer.split(' / ').join(',');

        // Build replacement
        let newMatch = match;
        // Insert type if it doesn't exist
        if (!newMatch.includes('type:')) {
            newMatch = newMatch.replace(/question_text: "([^"]+)",/, `question_text: "$1",\n        type: "MULTI_SELECT",`);
        } else {
            newMatch = newMatch.replace(/type: "[^"]+",/, `type: "MULTI_SELECT",`);
        }

        // Replace options
        newMatch = newMatch.replace(/options:\s*\[.*?\]/, `options: [${newOptionsString}]`);

        // Replace correct answer
        newMatch = newMatch.replace(/correct_answer:\s*"[^"]+"/, `correct_answer: "${newCorrectAnswer}"`);

        return newMatch;
    }

    return match;
});

fs.writeFileSync(targetPath, parsedContent);
console.log("Updated constants.ts successfully");
