const DAY=24*60*60*1000;
/** Start a 24-hour grace period at publication when known, otherwise detection. */
export function updateDeadline(version, publishedAt, previous, now=Date.now()){
  const parsed=publishedAt?Date.parse(publishedAt):NaN;
  const origin=Number.isFinite(parsed)&&parsed<=now?parsed:now;
  const candidate=origin+DAY;
  if(previous?.version===version&&Number.isFinite(previous.deadline))return Math.min(previous.deadline,candidate);
  return candidate;
}
