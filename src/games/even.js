import getRandomNum from "../randomNum.js";
import isEven from "../checkEven.js";
import app from "../index.js";

console.log('Answer "yes" if the number is even, otherwise answer "no".');

const getEvenData = () => {
    let result = [];

    let randomNum = getRandomNum();
    const questionEven = 'Question: ' + randomNum;

    let correctAnswerEven = isEven(randomNum);
    
    return result = [questionEven, correctAnswerEven];
}
   


export default () => app (getEvenData);

