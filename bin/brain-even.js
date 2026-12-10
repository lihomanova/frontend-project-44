#!/usr/bin/env node

import getUserName from "../src/cli.js";
import getRandomNum from "../src/randomNum.js";
import isEven from "../src/checkEven.js";
import readlineSync from "readline-sync";

console.log("Welcome to the Brain Games!");

const userName = getUserName();
console.log("Hi " + userName + "!");

console.log('Answer "yes" if the number is even, otherwise answer "no".');

let userRightAnswers = 0;

for (let i = 0; i < 3; i += 1) {
  let randomNum = getRandomNum();
  let isEvenRandomNum = isEven(randomNum);

  console.log("Question: " + randomNum);

  let userAnswer = readlineSync.question("Your answer: ");

  if (userAnswer === isEvenRandomNum) {
    console.log("Correct!");
    userRightAnswers += 1;
  } else {
    console.log(
      '"' +
        userAnswer +
        '"' +
        " is the wrong answer ;(. The correct answer was " +
        '"' +
        isEvenRandomNum +
        '"' +
        ".",
    );
    console.log("Let's try again, " + userName + "!");
    break;
  }
}

if (userRightAnswers === 3) {
  console.log("Congratulations, " + userName + "!");
}
