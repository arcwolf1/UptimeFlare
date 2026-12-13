/**
 * 五个单元色：给每个监控一个稳定的"身份色"，同一 id 永远同一色。
 * 只做识别，不做语义——状态色另外由 util/color.ts 负责。
 */
const UNIT_COLORS = [
  'var(--sk-u1)', // Leo/need
  'var(--sk-u2)', // MORE MORE JUMP!
  'var(--sk-u3)', // Vivid BAD SQUAD
  'var(--sk-u4)', // Wonderlands×Showtime
  'var(--sk-u5)', // 25 时
]

export function unitColor(id: string): string {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0
  }
  return UNIT_COLORS[hash % UNIT_COLORS.length]
}
