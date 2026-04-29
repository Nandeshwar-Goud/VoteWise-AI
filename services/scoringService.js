function calculateReadiness(data) {
  let score = 0;

  if (data.age >= 18) score += 20;
  if (data.registered) score += 25;
  if (data.voterId) score += 20;
  if (data.booth) score += 15;
  if (data.docs) score += 20;

  let status = "Not Ready";
  if (score > 70) {
    status = "Ready";
  } else if (score > 40) {
    status = "Almost Ready";
  }

  return {
    score,
    status
  };
}

module.exports = {
  calculateReadiness
};
