import SURVEY_BASELINE from './surveyBaseline.json';

const TECHNOLOGY_BASELINE = SURVEY_BASELINE;

const PRODUCTIVITY_KEYS = [
  'prodQ1',
  'prodQ2',
  'prodQ3',
  'prodMeetingInterruptions',
  'prodQ4',
  'prodQ5',
  'prodQ6',
  'prodMeetingDelays',
];
const BURNOUT_KEYS = ['burnQ3', 'burnQ4', 'burnQ5', 'burnQ6', 'burnQ7', 'burnQ8', 'burnQ9'];
const ADJUSTED_BURNOUT_KEYS = ['burnQ3', 'burnQ5', 'burnQ6', 'burnQ7', 'burnQ8', 'burnQ9'];
const WLB_KEYS = ['wlbQ1', 'wlbQ2', 'wlbQ3', 'wlbQ4', 'wlbQ5', 'wlbQ6'];
const REVERSE_SCORED_KEYS = ['prodMeetingInterruptions', 'prodMeetingDelays', 'wlbQ4'];

function roundTwo(value) {
  return Number.isFinite(value) ? Number(value.toFixed(2)) : null;
}

function validLikert(value) {
  if (value === '' || value == null) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 1 && number <= 5 ? number : null;
}

function numericValue(value) {
  if (value === '' || value == null) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function valuesFor(scores, keys) {
  return keys
    .map((key) => {
      const value = validLikert(scores[key]);
      if (value == null) return null;
      return REVERSE_SCORED_KEYS.includes(key) ? 6 - value : value;
    })
    .filter((value) => value != null);
}

function average(values) {
  const valid = values.filter(Number.isFinite);
  if (!valid.length) return null;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function composite(scores, keys) {
  return average(valuesFor(scores, keys));
}

function zScore(value, reference) {
  if (!Number.isFinite(value) || !reference || !Number.isFinite(reference.mean) || !Number.isFinite(reference.sd) || reference.sd <= 0) {
    return null;
  }
  return (value - reference.mean) / reference.sd;
}

function positiveStatus(z) {
  if (!Number.isFinite(z)) return 'UNAVAILABLE';
  if (z <= -1) return 'RED';
  if (z <= -0.3) return 'AMBER';
  return 'GREEN';
}

function concernStatus(z) {
  if (!Number.isFinite(z)) return 'UNAVAILABLE';
  if (z >= 1) return 'RED';
  if (z >= 0.3) return 'AMBER';
  return 'GREEN';
}

function calculateTechnologyUseMeasures(scores) {
  return {
    meetingFrequency: zScore(numericValue(scores.meetingFrequency), TECHNOLOGY_BASELINE.meetingFrequency),
    dailyTechnologyHours: zScore(numericValue(scores.dailyTechnologyHours), TECHNOLOGY_BASELINE.dailyTechnologyHours),
    afterHoursMessageFrequency: zScore(numericValue(scores.afterHoursMessageFrequency), TECHNOLOGY_BASELINE.afterHoursMessageFrequency),
    notificationOverload: zScore(validLikert(scores.burnQ4), TECHNOLOGY_BASELINE.notificationOverload),
  };
}

function statusLabel(status, favorable, attention, concern) {
  if (status === 'UNAVAILABLE') return 'Not available';
  if (status === 'RED') return concern;
  if (status === 'AMBER') return attention;
  return favorable;
}

export function evaluateIndividualStatus(scores) {
  const productivityScore = composite(scores, PRODUCTIVITY_KEYS);
  const burnoutScore = composite(scores, BURNOUT_KEYS);
  const adjustedBurnoutScore = composite(scores, ADJUSTED_BURNOUT_KEYS);
  const wlbScore = composite(scores, WLB_KEYS);
  const productivityZ = zScore(productivityScore, SURVEY_BASELINE.productivity);
  const burnoutZ = zScore(burnoutScore, SURVEY_BASELINE.burnout);
  const wlbZ = zScore(wlbScore, SURVEY_BASELINE.wlb);
  const technologyUseMeasures = calculateTechnologyUseMeasures(scores);
  const technologyPressureZ = Object.values(technologyUseMeasures).every(Number.isFinite)
    ? average(Object.values(technologyUseMeasures))
    : null;
  const technologyPressureComparisonZ = zScore(technologyPressureZ, TECHNOLOGY_BASELINE.pressureComposite);

  const productivityStatus = positiveStatus(productivityZ);
  const burnoutStatus = concernStatus(burnoutZ);
  const wlbStatus = positiveStatus(wlbZ);

  return {
    sampleSize: SURVEY_BASELINE.sampleSize,
    technologyPressureScore: roundTwo(technologyPressureZ),
    technologyPressureComparisonZ: roundTwo(technologyPressureComparisonZ),
    technologyPressureStatus: concernStatus(technologyPressureComparisonZ),
    productivityScore: roundTwo(productivityScore),
    burnoutScore: roundTwo(burnoutScore),
    adjustedBurnoutScore: roundTwo(adjustedBurnoutScore),
    wlbScore: roundTwo(wlbScore),
    productivityZ: roundTwo(productivityZ),
    burnoutZ: roundTwo(burnoutZ),
    wlbZ: roundTwo(wlbZ),
    productivityStatus,
    burnoutStatus,
    wlbStatus,
    notificationOverloadScore: validLikert(scores.burnQ4),
    meetingFrequency: numericValue(scores.meetingFrequency),
    dailyTechnologyHours: numericValue(scores.dailyTechnologyHours),
    afterHoursMessageFrequency: numericValue(scores.afterHoursMessageFrequency),
    afterHoursReplyExpectation: scores.afterHoursReplyExpectation || null,
    technologyUseMeasures: Object.fromEntries(
      Object.entries(technologyUseMeasures).map(([key, value]) => [key, roundTwo(value)])
    ),
    responseSummary: {
      technologyPressureLabel: technologyPressureZ == null
        ? 'Not available'
        : statusLabel(concernStatus(technologyPressureComparisonZ), 'Near or below sample reference', 'Above sample reference', 'Well above sample reference'),
      productivityLabel: statusLabel(productivityStatus, 'Near or above sample reference', 'Below sample reference', 'Well below sample reference'),
      burnoutLabel: statusLabel(burnoutStatus, 'Near or below sample reference', 'Above sample reference', 'Well above sample reference'),
      wlbLabel: statusLabel(wlbStatus, 'Near or above sample reference', 'Below sample reference', 'Well below sample reference'),
      summary: `Compared with descriptive references from the ${SURVEY_BASELINE.sampleSize}-response thesis sample, this profile shows productivity ${statusLabel(productivityStatus, 'near or above', 'below', 'well below')} the sample mean, burnout ${statusLabel(burnoutStatus, 'near or below', 'above', 'well above')} the sample mean, work-life balance ${statusLabel(wlbStatus, 'near or above', 'below', 'well below')} the sample mean, and technology pressure ${statusLabel(concernStatus(technologyPressureComparisonZ), 'near or below', 'above', 'well above')} the sample reference. These are discussion indicators, not validated cut-offs.`,
    },
  };
}

function isElevated(z, threshold = 0.3) {
  return Number.isFinite(z) && z >= threshold;
}

export function generatePersonalRecommendations(data, userSelection) {
  const recommendations = [];

  if (isElevated(data.technologyUseMeasures?.meetingFrequency)) {
    recommendations.push({
      id: 'REC_MEETING_LOAD',
      priority: 'DISCUSSION 1',
      type: 'Meeting Load and Focus',
      title: 'Protect Focus and Recovery Time',
      evidence: 'H1: meeting frequency was associated with burnout; participants described meeting fatigue and reduced uninterrupted work.',
      description: 'Review recurring meetings, attendance, agendas, and default durations. Protect focus blocks and use asynchronous updates where they fit the work.',
    });
  }

  if (isElevated(data.technologyUseMeasures?.dailyTechnologyHours)) {
    recommendations.push({
      id: 'REC_DIGITAL_WORKLOAD',
      priority: 'DISCUSSION 2',
      type: 'Daily Technology Use',
      title: 'Review the Shape of the Digital Workday',
      evidence: 'H2: daily technology-use hours were associated with burnout; qualitative responses described digital fatigue and task switching.',
      description: 'Look at screen-intensive work, meeting density, tool switching, and breaks together. The finding does not mean technology use should simply be reduced.',
    });
  }

  if (data.notificationOverloadScore >= 4) {
    recommendations.push({
      id: 'REC_NOTIFICATIONS',
      priority: 'DISCUSSION 3',
      type: 'Notification Overload and Productivity',
      title: 'Reduce Avoidable Interruptions',
      evidence: 'In the updated survey, notification overload was associated with lower self-reported productivity.',
      description: 'Route or mute non-critical alerts, consolidate channels, and agree which messages need an immediate response. Participant accounts linked interruptions with lost concentration and task switching.',
    });
  }

  if (isElevated(data.technologyUseMeasures?.afterHoursMessageFrequency) || ['often', 'always'].includes(data.afterHoursReplyExpectation)) {
    recommendations.push({
      id: 'REC_AFTER_HOURS',
      priority: 'DISCUSSION 5',
      type: 'After-Hours Communication',
      title: 'Clarify Urgency and Response Expectations',
      evidence: 'The thesis found varied after-hours experiences; urgency, role, on-call coverage, and response expectations affect how messages are experienced.',
      description: 'Separate urgent incidents from routine messages, define response-time expectations, and use clear on-call rotations and recovery arrangements where needed.',
    });
  }

  if (data.burnoutZ >= 0.3 && data.productivityZ <= -0.3) {
    recommendations.push({
      id: 'REC_BURNOUT_PRODUCTIVITY',
      priority: 'DISCUSSION 6',
      type: 'Burnout and Productivity',
      title: 'Review Work Conditions Before Output',
      evidence: 'H4: burnout was negatively associated with productivity; participants described slower work, extra checking, and mistakes when mentally tired.',
      description: 'Review workload, interruptions, meeting patterns, and recovery time before interpreting lower perceived productivity as an individual performance issue.',
    });
  }

  if (data.burnoutZ >= 0.3 && data.wlbZ <= -0.3) {
    recommendations.push({
      id: 'REC_BURNOUT_WLB',
      priority: 'DISCUSSION 7',
      type: 'Burnout and Work-Life Balance',
      title: 'Support Recovery and Boundaries',
      evidence: 'H5: burnout was negatively associated with work-life balance; participants described difficulty disconnecting and work intruding into personal time.',
      description: 'Review workload boundaries, recovery time, and after-hours expectations in light of the person’s role and responsibilities.',
    });
  }

  if (userSelection) {
    const preferenceAdvice = {
      'Fewer meetings': 'Audit recurring meetings and move routine status updates to asynchronous notes when practical.',
      'No-meeting blocks': 'Agree protected focus windows and review whether they help people complete concentrated work.',
      'Reduced after-hours messages': 'Set expectations for non-urgent messages and use scheduled send; document on-call exceptions.',
      'Better communication guidelines': 'Define channels for urgent, routine, and focus-time communication.',
      'Flexible work hours': 'Set core collaboration hours while allowing room for different focus schedules.',
      'Better mental health support': 'Combine manager check-ins with workload review, recovery breaks, and access to support resources.',
    };
    recommendations.push({
      id: 'REC_USER_PRIORITY',
      priority: 'YOUR PRIORITY',
      type: 'Selected Improvement Area',
      title: `Discuss: ${userSelection}`,
      evidence: 'This action reflects the respondent’s stated preference.',
      description: preferenceAdvice[userSelection] || 'Use the scorecard as a prompt for a practical discussion about digital work.',
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      id: 'REC_POSITIVE_PRACTICE',
      priority: 'STRENGTH',
      type: 'Digital Work Benefits',
      title: 'Keep Practices That Support Good Work',
      evidence: 'Participants also valued flexibility, reduced commuting, cloud access, automation, collaboration, and quiet focus time.',
      description: 'Identify which tools and team practices are helping people work well, and preserve those while discussing any pressure areas.',
    });
  }

  return recommendations;
}
