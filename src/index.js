import getUserName from "../src/cli.js";
import readlineSync from "readline-sync";

console.log("Welcome to the Brain Games!");

const userName = getUserName();
console.log("Hi " + userName + "!");


const app = (gameFunction) => {

    let userRightAnswers = 0;

    for (let i = 0; i < 3; i += 1) {

        let result = gameFunction();
        let question = result[0];
        let correctAnswer = result[1];
        
        console.log(question);
        
        let userAnswer = readlineSync.question("Your answer: ");

        if (userAnswer === correctAnswer) {
            console.log("Correct!");
            userRightAnswers += 1;
        } else {
            console.log(
            '"' +
                userAnswer +
                '"' +
                " is the wrong answer ;(. The correct answer was " +
                '"' +
                correctAnswer +
                '"' +
                ".",
            );
            console.log("Let's try again, " + userName + "!");
            break;
        };
    };

    if (userRightAnswers === 3) {
        console.log("Congratulations, " + userName + "!");
    };

};

export default app;

