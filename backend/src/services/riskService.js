exports.calculateRisk = (speed, violations) => {
  let risk = 0;

  if (speed > 80) {
    risk += 10;
  }

  if (violations >= 3) {
    risk += 20;
  }

  return risk;
};