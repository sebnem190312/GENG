import { MembershipType } from '../types';

export interface ScoreInput {
  membershipType: MembershipType;
  selectedDistrictId: string;
  mostTimeDistrictId: string;
  timeInSelected: number;
  timeInMostTime: number;
  timeInSecondMostTime?: number;
  secondMostTimeDistrictId?: string;
}

export interface ScoreOutput {
  score: number;
  intensityRatio: number;
  locationChanged: boolean;
  newPrimaryLocation?: string;
  newSecondaryLocation?: string;
  restrictions: ScoreRestriction[];
}

export type ScoreRestriction =
  | 'no_proposals'
  | 'social_economic_proposals_only'
  | 'no_political_proposals'
  | 'full_access';

export function calculateScore(input: ScoreInput): ScoreOutput {
  const {
    membershipType,
    selectedDistrictId,
    mostTimeDistrictId,
    timeInSelected,
    timeInMostTime,
    timeInSecondMostTime = 0,
    secondMostTimeDistrictId,
  } = input;

  const isLocationMatch = selectedDistrictId === mostTimeDistrictId;

  if (membershipType === 'standard') {
    return calculateStandardScore(
      isLocationMatch,
      selectedDistrictId,
      mostTimeDistrictId,
      timeInSelected,
      timeInMostTime,
    );
  } else {
    return calculatePremiumScore(
      isLocationMatch,
      selectedDistrictId,
      mostTimeDistrictId,
      secondMostTimeDistrictId,
      timeInSelected,
      timeInMostTime,
      timeInSecondMostTime,
    );
  }
}

function calculateStandardScore(
  isMatch: boolean,
  selectedId: string,
  mostTimeId: string,
  timeInSelected: number,
  timeInMostTime: number,
): ScoreOutput {
  let score: number;
  let intensityRatio: number;
  let locationChanged = false;
  let newPrimaryLocation: string | undefined;
  const restrictions: ScoreRestriction[] = [];

  const totalTime = timeInSelected + timeInMostTime;

  if (isMatch) {
    score = 100;
    intensityRatio = totalTime > 0 ? timeInSelected / totalTime : 0;
  } else {
    score = timeInMostTime > 0 ? (timeInSelected / timeInMostTime) * 100 : 0;
    intensityRatio = (timeInSelected + timeInMostTime) / 100;
  }

  if (score < 50) {
    locationChanged = true;
    newPrimaryLocation = mostTimeId;
    restrictions.push('full_access');
  } else if (score < 70) {
    restrictions.push('no_proposals');
  } else if (score < 90) {
    restrictions.push('social_economic_proposals_only');
  } else {
    restrictions.push('full_access');
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    intensityRatio,
    locationChanged,
    newPrimaryLocation,
    restrictions,
  };
}

function calculatePremiumScore(
  isMatch: boolean,
  selectedId: string,
  mostTimeId: string,
  secondMostTimeId: string | undefined,
  timeInSelected: number,
  timeInMostTime: number,
  timeInSecondMostTime: number,
): ScoreOutput {
  let score: number;
  let intensityRatio: number;
  let locationChanged = false;
  let newPrimaryLocation: string | undefined;
  let newSecondaryLocation: string | undefined;
  const restrictions: ScoreRestriction[] = ['full_access'];

  if (isMatch) {
    score = 100;
    intensityRatio = 1;
    newSecondaryLocation = secondMostTimeId;
  } else {
    score = timeInMostTime > 0 ? (timeInSelected / timeInMostTime) * 100 : 0;
    intensityRatio =
      (timeInSelected + timeInMostTime) / 100;

    if (intensityRatio < 50) {
      locationChanged = true;
      newPrimaryLocation = mostTimeId;
      newSecondaryLocation = secondMostTimeId;
    } else {
      newSecondaryLocation = mostTimeId;
    }
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    intensityRatio,
    locationChanged,
    newPrimaryLocation,
    newSecondaryLocation,
    restrictions,
  };
}

export function getScoreColor(score: number): string {
  if (score >= 90) return '#22C55E';
  if (score >= 70) return '#84CC16';
  if (score >= 50) return '#F59E0B';
  return '#EF4444';
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return 'Mükemmel';
  if (score >= 70) return 'İyi';
  if (score >= 50) return 'Orta';
  return 'Düşük';
}
