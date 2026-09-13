const SURVEY_BASELINE = {
  productivity: { mean: 3.10, sd: 0.52 },
  burnout: { mean: 2.98, sd: 0.43 },
  wlb: { mean: 3.00, sd: 0.48 }
};

const PROD_KEYS = ['prodQ1', 'prodQ2', 'prodQ3', 'prodQ4', 'prodQ5', 'prodQ6'];
const BURN_KEYS = ['burnQ1', 'burnQ2', 'burnQ3', 'burnQ4', 'burnQ5', 'burnQ6', 'burnQ7', 'burnQ8', 'burnQ9'];
const WLB_KEYS = ['wlbQ1', 'wlbQ2', 'wlbQ3', 'wlbQ4', 'wlbQ5', 'wlbQ6'];

function roundHalf(v) {
  return Math.round(v * 2) / 2;
}

function avgValid(arr) {
  const valid = arr.filter(v => v != null && v >= 1 && v <= 5);
  if (valid.length === 0) return null;
  return roundHalf(valid.reduce((a, b) => a + b, 0) / valid.length);
}

export function evaluateIndividualStatus(scores) {
  const productivityScore = avgValid(PROD_KEYS.map(k => scores[k])) ?? avgValid(['prodQ1', 'prodQ2'].map(k => scores[k]));
  const burnoutScore = avgValid(BURN_KEYS.map(k => scores[k])) ?? avgValid(['burnQ1', 'burnQ2'].map(k => scores[k]));
  const wlbScore = avgValid(WLB_KEYS.map(k => scores[k])) ?? avgValid(['wlbQ1', 'wlbQ2'].map(k => scores[k]));

  const zProd = (productivityScore - SURVEY_BASELINE.productivity.mean) / SURVEY_BASELINE.productivity.sd;
  const zBurn = (burnoutScore - SURVEY_BASELINE.burnout.mean) / SURVEY_BASELINE.burnout.sd;
  const zWlb = (wlbScore - SURVEY_BASELINE.wlb.mean) / SURVEY_BASELINE.wlb.sd;

  let productivityStatus = 'GREEN';
  if (zProd <= -1.0) productivityStatus = 'RED';
  else if (zProd <= -0.3) productivityStatus = 'AMBER';

  let burnoutStatus = 'GREEN';
  if (zBurn >= 1.2) burnoutStatus = 'RED';
  else if (zBurn >= 0.3) burnoutStatus = 'AMBER';

  let wlbStatus = 'GREEN';
  if (zWlb <= -1.0) wlbStatus = 'RED';
  else if (zWlb <= -0.3) wlbStatus = 'AMBER';

  return {
    productivityScore: parseFloat(productivityScore.toFixed(2)),
    burnoutScore: parseFloat(burnoutScore.toFixed(2)),
    wlbScore: parseFloat(wlbScore.toFixed(2)),
    productivityZ: parseFloat(zProd.toFixed(2)),
    burnoutZ: parseFloat(zBurn.toFixed(2)),
    wlbZ: parseFloat(zWlb.toFixed(2)),
    productivityStatus,
    burnoutStatus,
    wlbStatus,
    responseSummary: generateResponseSummary(productivityScore, burnoutScore, wlbScore, zProd, zBurn, zWlb)
  };
}

function generateResponseSummary(pScore, bScore, wScore, zProd, zBurn, zWlb) {
  const overall = ((pScore + (6 - bScore) + wScore) / 3).toFixed(2);
  const prodDesc = zProd > 0 ? 'above-average task efficiency' : zProd > -0.3 ? 'adequate task efficiency with room to improve' : 'below-average task efficiency requiring intervention';
  const burnDesc = zBurn < -0.3 ? 'low burnout strain' : zBurn < 0.3 ? 'moderate burnout strain' : 'elevated burnout strain';
  const wlbDesc = zWlb > 0 ? 'strong boundary management' : zWlb > -0.3 ? 'moderate boundary strength' : 'weak work-life boundaries';

  return {
    overallScore: overall,
    summary: `Your profile shows ${prodDesc}, ${burnDesc}, and ${wlbDesc} compared to survey benchmarks.`,
    productivityLabel: zProd > 0 ? 'Above benchmark' : zProd > -0.3 ? 'At benchmark' : 'Below benchmark',
    burnoutLabel: zBurn < -0.3 ? 'Low risk' : zBurn < 0.3 ? 'Moderate risk' : 'High risk',
    wlbLabel: zWlb > 0 ? 'Strong' : zWlb > -0.3 ? 'Moderate' : 'Weak'
  };
}

export function generatePersonalRecommendations(evaluatedData, userSelection) {
  const recommendations = [];

  if (evaluatedData.burnoutZ >= 0.5) {
    recommendations.push({
      id: "IND_REC_01",
      priority: "SUGGESTION 1",
      type: "Burnout Strain",
      title: "Protect High-Focus Cognitive Blocks",
      description: "Survey data confirms notification fatigue and back-to-back meetings as top burnout drivers (32% of respondents). Turn off real-time alerts (Slack, Teams, Email) for two 90-minute intervals daily."
    });
  }

  if (evaluatedData.burnoutZ >= 0.3) {
    recommendations.push({
      id: "IND_REC_01b",
      priority: "SUGGESTION 2",
      type: "Communication Load",
      title: "Reduce After-Hours Communication",
      description: "Respondents with lower after-hours message frequency (ratings 1-2) showed 8% higher productivity and 7% lower burnout. Snooze notifications after logout and use scheduled send."
    });
  }

  if (evaluatedData.wlbZ <= -0.5) {
    recommendations.push({
      id: "IND_REC_03",
      priority: "SUGGESTION 3",
      type: "Work-Life Balance",
      title: "Establish a Digital Sunset",
      description: "45% of survey respondents cited disconnecting after hours as their primary challenge. Configure communication tools to snooze notifications after business hours."
    });
  }

  if (evaluatedData.productivityZ <= -0.5) {
    recommendations.push({
      id: "IND_REC_04",
      priority: "SUGGESTION 4",
      type: "Task Performance",
      title: "Consolidate App Context Switching",
      description: "'I complete tasks on time' scored lowest across all productivity items (avg 2.85/5). Use async update protocols (written end-of-day logs) instead of back-to-back status syncs."
    });
  }

  if (evaluatedData.productivityZ <= -0.3 && evaluatedData.burnoutZ >= 0) {
    recommendations.push({
      id: "IND_REC_05",
      priority: "SUGGESTION 5",
      type: "Meeting Load",
      title: "Audit Meeting Density",
      description: "Hybrid workers reported highest productivity (3.14) and lowest burnout (2.87). If attending 5+ meetings daily, propose converting status updates to async threads."
    });
  }

  if (userSelection) {
    const preferenceAdvice = {
      "Fewer meetings": "Propose moving daily standups to async text and auditing meeting invites for essential attendance only.",
      "No-meeting blocks": "Advocate for protected morning blocks (e.g., 9am-12pm) for deep work.",
      "Reduced after-hours messages": "Request a team charter prohibiting non-urgent messages after 6pm with scheduled send defaults.",
      "Better communication guidelines": "Push for a documented protocol specifying which channel to use for each type of update.",
      "Flexible work hours": "Propose core collaboration hours (11am-3pm) with flexible start/end times around peak focus windows.",
      "Better mental health support": "Advocate for mental health days, counseling benefits, and manager training on burnout signals."
    };
    recommendations.push({
      id: "IND_USER_WISH",
      priority: "YOUR CHOICE",
      type: "Stated Improvement Area",
      title: `Action Path: ${userSelection}`,
      description: `You indicated '${userSelection}' would improve your workflow. ${preferenceAdvice[userSelection] || "Share these scores with your manager to design healthier boundaries."}`
    });
  }

  return recommendations;
}
