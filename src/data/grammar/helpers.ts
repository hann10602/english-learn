import type { GapFillQuestion } from '../../types/grammar';

export function q(
  id: string,
  promptBefore: string,
  promptAfter: string,
  acceptedAnswers: string[],
  hint?: string,
): GapFillQuestion {
  return hint !== undefined
    ? { id, promptBefore, promptAfter, hint, acceptedAnswers }
    : { id, promptBefore, promptAfter, acceptedAnswers };
}
