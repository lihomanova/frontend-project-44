import _ from "lodash";
import app from "../index.js";

console.log("What is the result of the expression?");

const getCalcData = () => {
  let questionCalc;
  let correctAnswerCalc;

  let firstRandomNum = _.random(0, 5);
  let secondRandomNum = _.random(0, 5);
  let operation = _.random(1, 3);

  switch (operation) {
    case 1:
      questionCalc = firstRandomNum + " + " + secondRandomNum;
      correctAnswerCalc = _.toString(firstRandomNum + secondRandomNum);
      break;
    case 2:
      questionCalc = firstRandomNum + " - " + secondRandomNum;
      correctAnswerCalc = _.toString(firstRandomNum - secondRandomNum);
      break;
    case 3:
      questionCalc = firstRandomNum + " * " + secondRandomNum;
      correctAnswerCalc = _.toString(firstRandomNum * secondRandomNum);
      break;
  }

  return [questionCalc, correctAnswerCalc];
};

export default () => app(getCalcData);
