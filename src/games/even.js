import _ from "lodash";
import isEven from "../checkEven.js";
import app from "../index.js";

console.log('Answer "yes" if the number is even, otherwise answer "no".');

const getEvenData = () => {
  let randomNum = _.random(0, 100);
  const questionEven = "Question: " + randomNum;

  let correctAnswerEven = isEven(randomNum);

  return [questionEven, correctAnswerEven];
};

export default () => app(getEvenData);
