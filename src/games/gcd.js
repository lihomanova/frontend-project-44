import _ from "lodash";
import app from "../index.js";
import getGCD from "../getGCD.js";

console.log("Find the greatest common divisor of given numbers.");

const getGCDData = () => {
  let firstRandomNum = _.random(0, 100);
  let secondRandomNum = _.random(0, 100);

  const questionGCD = firstRandomNum + " " + secondRandomNum;

  let correctAnswerGCD = _.toString(getGCD(firstRandomNum, secondRandomNum));

  return [questionGCD, correctAnswerGCD];
};

export default () => app(getGCDData);
