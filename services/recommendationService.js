function getRecommendations(data) {
  const steps = [];

  if (!data.registered) {
    steps.push({
      title: "Register as a voter",
      priority: "HIGH",
      impact: "+25%",
      value: 25
    });
  }

  if (!data.voterId) {
    steps.push({
      title: "Apply for Voter ID",
      priority: "HIGH",
      impact: "+20%",
      value: 20
    });
  }

  if (!data.docs) {
    steps.push({
      title: "Prepare your identity documents",
      priority: "MEDIUM",
      impact: "+20%",
      value: 20
    });
  }

  if (!data.booth) {
    steps.push({
      title: "Locate your polling booth",
      priority: "LOW",
      impact: "+15%",
      value: 15
    });
  }

  // Add age constraint if needed, though they need to be 18 to vote
  if (data.age != null && data.age < 18) {
    steps.push({
      title: "Turn 18 to be eligible to vote",
      priority: "CRITICAL",
      impact: "+20%",
      value: 20
    });
  }

  // Sort by impact value descending
  steps.sort((a, b) => b.value - a.value);

  // Remove the numerical value before returning
  return steps.map(({ title, priority, impact }) => ({ title, priority, impact }));
}

module.exports = {
  getRecommendations
};
