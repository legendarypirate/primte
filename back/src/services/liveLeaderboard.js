const { Op } = require('sequelize');
const { findCompetitionByRef } = require('../domain/competitions');
const {
  Match,
  Competitor,
  Score,
  Stage,
  MatchResult,
  MatchDivision,
  MatchCategory,
  Squad,
  Registration,
  Member,
  Division,
} = require('../models');

function athleteName(competitor) {
  if (!competitor) return '—';
  return `${competitor.firstName || ''} ${competitor.lastName || ''}`.trim() || '—';
}

function competitorInclude() {
  return {
    model: Competitor,
    include: [{ model: MatchDivision }, { model: MatchCategory }],
  };
}

function competitorMeta(competitor) {
  return {
    name: athleteName(competitor),
    bibNumber: competitor?.bibNumber || '',
    division: competitor?.MatchDivision?.code || competitor?.MatchDivision?.name || '',
    category: competitor?.MatchCategory?.code || competitor?.MatchCategory?.name || '',
    status: competitor?.status || 'ACTIVE',
    dq: competitor?.status === 'DQ',
  };
}

function serializeHits(score) {
  return {
    alphaHits: Number(score.alphaHits || 0),
    charlieHits: Number(score.charlieHits || 0),
    deltaHits: Number(score.deltaHits || 0),
    missCount: Number(score.missCount || 0),
    noShootCount: Number(score.noShootCount || 0),
    proceduralCount: Number(score.proceduralCount || 0),
    hitPoints: Number(score.hitPoints || 0),
    penaltyPoints: Number(score.penaltyPoints || 0),
    effectivePoints: Number(score.effectivePoints || 0),
    hitFactor: Number(score.hitFactor || 0),
    timeSeconds: Number(score.timeSeconds || 0),
    status: score.status,
  };
}

async function getLeaderboardForMatch(matchId, competitionId) {
  const [official, scores, competitors] = await Promise.all([
    MatchResult.findAll({
      where: { matchId },
      include: [competitorInclude()],
      order: [['rank', 'ASC']],
    }),
    Score.findAll({
      where: { matchId, status: { [Op.in]: ['ENTERED', 'CONFIRMED', 'SIGNED'] } },
      include: [competitorInclude(), { model: Stage }],
      order: [['updatedAt', 'DESC']],
    }),
    Competitor.findAll({
      where: { matchId },
      include: [{ model: MatchDivision }, { model: MatchCategory }],
    }),
  ]);

  const byId = new Map();
  for (const competitor of competitors) {
    byId.set(competitor.id, {
      competitorId: competitor.id,
      ...competitorMeta(competitor),
      points: 0,
      percentage: 0,
      stages: 0,
    });
  }
  for (const score of scores) {
    const id = score.competitorId;
    if (!byId.has(id)) {
      byId.set(id, {
        competitorId: id,
        ...competitorMeta(score.Competitor),
        points: 0,
        percentage: 0,
        stages: 0,
      });
    }
    const row = byId.get(id);
    row.points += Number(score.hitFactor || 0);
    row.stages += 1;
  }
  for (const row of official) {
    const id = row.competitorId;
    if (!byId.has(id)) {
      byId.set(id, {
        competitorId: id,
        ...competitorMeta(row.Competitor),
        points: Number(row.matchPoints || 0),
        percentage: Number(row.matchPercentage || 0),
        stages: 0,
      });
      continue;
    }
    const existing = byId.get(id);
    existing.points = Number(row.matchPoints || existing.points || 0);
    existing.percentage = Number(row.matchPercentage || 0);
  }
  let results = [...byId.values()]
    .sort((a, b) => (b.percentage || b.points) - (a.percentage || a.points))
    .map((row, index) => ({
      ...row,
      rank: index + 1,
    }));

  const latest = scores.slice(0, 20).map((score) => ({
    competitorId: score.competitorId,
    name: athleteName(score.Competitor),
    stageName: score.Stage ? `${score.Stage.number || ''}. ${score.Stage.name || ''}`.trim() : 'Stage',
    at: score.updatedAt,
    ...serializeHits(score),
  }));

  const stagesByCompetitor = new Map();
  for (const score of [...scores].reverse()) {
    const id = score.competitorId;
    if (!stagesByCompetitor.has(id)) stagesByCompetitor.set(id, []);
    stagesByCompetitor.get(id).push({
      stageName: score.Stage ? `${score.Stage.number || ''}. ${score.Stage.name || ''}`.trim() : 'Stage',
      ...serializeHits(score),
    });
  }
  results = results.map((row) => {
    const stages = stagesByCompetitor.get(row.competitorId) || [];
    const totals = stages.reduce(
      (acc, stage) => {
        acc.alphaHits += stage.alphaHits;
        acc.charlieHits += stage.charlieHits;
        acc.deltaHits += stage.deltaHits;
        acc.missCount += stage.missCount;
        acc.noShootCount += stage.noShootCount;
        acc.proceduralCount += stage.proceduralCount;
        acc.hitPoints += stage.hitPoints;
        acc.penaltyPoints += stage.penaltyPoints;
        acc.timeSeconds += stage.timeSeconds;
        return acc;
      },
      { alphaHits: 0, charlieHits: 0, deltaHits: 0, missCount: 0, noShootCount: 0, proceduralCount: 0, hitPoints: 0, penaltyPoints: 0, timeSeconds: 0 }
    );
    return {
      ...row,
      ...totals,
      stageCount: stages.length,
      stages,
    };
  });

  return {
    matchId,
    competitionId: competitionId || null,
    results,
    latest,
    updatedAt: new Date().toISOString(),
  };
}

function registrationName(registration) {
  const member = registration?.Member;
  if (!member) return '—';
  const full = `${member.firstName || ''} ${member.lastName || ''}`.trim();
  return full || member.name || '—';
}

function registrationParticipantMeta(registration, competitor) {
  const member = registration?.Member;
  const division = registration?.Division;
  return {
    memberCode: member?.memberCode || competitor?.bibNumber || '',
    memberClass: member?.classification || '',
    division: division?.abbreviation || division?.name || '',
    category: registration?.category || '',
    team: registration?.squadLabel || competitor?.Squad?.name || '',
  };
}

function emptyScoreTotals() {
  return {
    points: 0,
    percentage: 0,
    dq: false,
    alphaHits: 0,
    charlieHits: 0,
    deltaHits: 0,
    missCount: 0,
    noShootCount: 0,
    proceduralCount: 0,
    hitPoints: 0,
    penaltyPoints: 0,
    timeSeconds: 0,
    stageCount: 0,
    stages: [],
  };
}

async function getLeaderboardForCompetition(competitionId) {
  const competition = await findCompetitionByRef(competitionId);
  if (!competition) {
    return {
      matchId: null,
      competitionId: competitionId || null,
      started: false,
      results: [],
      latest: [],
      updatedAt: new Date().toISOString(),
    };
  }
  const id = competition.id;
  const [match, registrations] = await Promise.all([
    Match.findOne({ where: { competitionId: id } }),
    Registration.findAll({
      where: { competitionId: id, status: { [Op.ne]: 'cancelled' } },
      include: [Member, Division],
      order: [['createdAt', 'ASC']],
    }),
  ]);

  let scored = { results: [], latest: [] };
  let competitors = [];
  if (match) {
    [scored, competitors] = await Promise.all([
      getLeaderboardForMatch(match.id, id),
      Competitor.findAll({
        where: { matchId: match.id },
        include: [{ model: MatchDivision }, { model: MatchCategory }, { model: Squad }],
      }),
    ]);
  }

  const scoredByCompetitorId = new Map((scored.results || []).map((row) => [row.competitorId, row]));
  const usedCompetitorIds = new Set();
  const results = [];

  for (const registration of registrations) {
    const competitor = competitors.find((row) => (
      row.registrationId === registration.id || row.memberId === registration.memberId
    ));
    const scoredRow = competitor ? scoredByCompetitorId.get(competitor.id) : null;
    if (competitor) usedCompetitorIds.add(competitor.id);
    const participant = registrationParticipantMeta(registration, competitor);
    results.push({
      competitorId: competitor?.id || null,
      registrationId: registration.id,
      name: scoredRow?.name || registrationName(registration),
      bibNumber: scoredRow?.bibNumber || competitor?.bibNumber || registration.paymentReference || participant.memberCode || '',
      memberCode: scoredRow?.memberCode || participant.memberCode,
      memberClass: scoredRow?.memberClass || participant.memberClass,
      division: scoredRow?.division || participant.division,
      category: scoredRow?.category || participant.category,
      team: scoredRow?.team || participant.team,
      squadLabel: participant.team,
      status: registration.status,
      ...(scoredRow ? {
        points: scoredRow.points,
        percentage: scoredRow.percentage,
        dq: scoredRow.dq,
        alphaHits: scoredRow.alphaHits,
        charlieHits: scoredRow.charlieHits,
        deltaHits: scoredRow.deltaHits,
        missCount: scoredRow.missCount,
        noShootCount: scoredRow.noShootCount,
        proceduralCount: scoredRow.proceduralCount,
        hitPoints: scoredRow.hitPoints,
        penaltyPoints: scoredRow.penaltyPoints,
        timeSeconds: scoredRow.timeSeconds,
        stageCount: scoredRow.stageCount,
        stages: scoredRow.stages || [],
      } : emptyScoreTotals()),
    });
  }

  for (const competitor of competitors) {
    if (usedCompetitorIds.has(competitor.id)) continue;
    const scoredRow = scoredByCompetitorId.get(competitor.id);
    usedCompetitorIds.add(competitor.id);
    results.push({
      competitorId: competitor.id,
      registrationId: competitor.registrationId || null,
      ...competitorMeta(competitor),
      memberCode: competitor.bibNumber || '',
      memberClass: '',
      team: competitor.Squad?.name || '',
      squadLabel: competitor.Squad?.name || '',
      status: competitor.status || 'ACTIVE',
      ...(scoredRow ? {
        points: scoredRow.points,
        percentage: scoredRow.percentage,
        dq: scoredRow.dq,
        alphaHits: scoredRow.alphaHits,
        charlieHits: scoredRow.charlieHits,
        deltaHits: scoredRow.deltaHits,
        missCount: scoredRow.missCount,
        noShootCount: scoredRow.noShootCount,
        proceduralCount: scoredRow.proceduralCount,
        hitPoints: scoredRow.hitPoints,
        penaltyPoints: scoredRow.penaltyPoints,
        timeSeconds: scoredRow.timeSeconds,
        stageCount: scoredRow.stageCount,
        stages: scoredRow.stages || [],
      } : emptyScoreTotals()),
    });
  }

  const started = results.some((row) => (
    Number(row.stageCount || 0) > 0 || Number(row.points || 0) > 0 || Number(row.percentage || 0) > 0
  ));
  if (started) {
    results.sort((a, b) => {
      if (Boolean(a.dq) !== Boolean(b.dq)) return a.dq ? 1 : -1;
      return (Number(b.percentage) || Number(b.points) || 0) - (Number(a.percentage) || Number(a.points) || 0);
    });
  } else {
    results.sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'en'));
  }

  return {
    matchId: match?.id || null,
    competitionId: id,
    started,
    results: results.map((row, index) => ({ ...row, rank: index + 1 })),
    latest: scored.latest || [],
    updatedAt: new Date().toISOString(),
  };
}

module.exports = { getLeaderboardForMatch, getLeaderboardForCompetition };
