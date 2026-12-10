#!/usr/bin/env node

import getUserName from "../src/cli.js";
import getRandomNum from "../src/randomNum.js";

console.log("Welcome to the Brain Games!");

console.log("Hi " + getUserName() + "!");

console.log('Answer "yes" if the number is even, otherwise answer "no".');

console.log("Question: " + getRandomNum());
