import _ from "lodash";
import app from "../index.js";
import getProgression from "../getProgression.js";

console.log("What number is missing in the progression?");

const getProgressionData = () => {
  let progressionLength = _.random(5, 10);
  let end = progressionLength - 1;
  let indexOfProressionElement = _.random(0, end);

  let progression = getProgression(progressionLength);
  let correctAnswerProgression = _.toString(progression[indexOfProressionElement]);
  let progressionWithMissElement = progression;
  progressionWithMissElement[indexOfProressionElement] = "..";

  const questionProgression = progressionWithMissElement.join(" ");

  return [questionProgression, correctAnswerProgression];
};

export default () => app(getProgressionData);
