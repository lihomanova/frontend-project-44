const isPrime = (num) => {
  if (num < 2) return false;

  for (let divisor = 2; divisor <= Math.sqrt(num); divisor += 1) {
    if (num % divisor === 0) return false;
  }

  return true;
};

export default isPrime;
