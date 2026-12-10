const isEven = (n) => {
    if (Number.isInteger(n) && n % 2 === 0) {
        return 'yes';
    } else {
        return 'no';
    };
};

export default isEven;