import _ from "lodash";
import app from "../index.js";
import isPrime from "../isPrime.js";

console.log('Answer "yes" if given number is prime. Otherwise answer "no".');

const getPrimeData = () => {
  let randomNum = _.random(0, 100);
  const questionPrime = randomNum;

  let correctAnswerPrime = isPrime(randomNum) ? "yes" : "no";

  return [questionPrime, correctAnswerPrime];
};

export default () => app(getPrimeData);
