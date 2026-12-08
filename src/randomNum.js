import _ from 'lodash';

const getRandomNum = () => {
    const randomNum = _.random(0, 100);
    return randomNum;
};

export default getRandomNum;