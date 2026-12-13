/**
 * 状态配色：用单元色承担语义，避免正红横幅。
 * 返回 CSS 变量，深色模式自动跟着令牌走。
 */
function getColor(percent: number | string, darker: boolean): string {
  percent = Number(percent)
  if (Number.isNaN(percent)) {
    return darker ? 'var(--sk-ink-2)' : 'var(--sk-nodata)'
  }
  if (percent >= 99.9) {
    return darker ? 'var(--sk-ok-ink)' : 'var(--sk-ok)'
  } else if (percent >= 99) {
    return darker ? 'var(--sk-ok-ink)' : 'var(--sk-ok-soft)'
  } else if (percent >= 95) {
    return darker ? 'var(--sk-warn-ink)' : 'var(--sk-warn)'
  } else {
    return darker ? 'var(--sk-bad-ink)' : 'var(--sk-bad)'
  }
}

export { getColor }
