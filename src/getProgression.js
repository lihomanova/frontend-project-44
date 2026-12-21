import _ from "lodash";

const getProgression = (length) => {
  const result = [];
  const start = _.random(0, 5);
  const step = _.random(0, 5);

  for (let i = 0; i < length; i += 1) {
    result[i] = start + i * step;
  }

  return result;
};

export default getProgression;
