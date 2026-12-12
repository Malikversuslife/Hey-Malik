import type { CaseBlock } from '../../components/case/CaseStudy'

/** My role, taken from a case's recorded role and scope ("A · B · C"). */
export function roleFrom(role: string, scope: string, extra: Partial<CaseBlock> = {}): CaseBlock {
  return { statement: role.replace(/\s*[·+]\s*/g, ', ').replace(/, ([^,]*)$/, ' and $1') + '.', points: scope.split(/\s*·\s*/).filter(Boolean), ...extra }
}
