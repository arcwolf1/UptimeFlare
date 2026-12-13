import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  TimeScale,
} from 'chart.js'
import 'chartjs-adapter-moment'
import { MonitorState, MonitorTarget } from '@/types/config'
import { codeToCountry } from '@/util/iata'
import { useTranslation } from 'react-i18next'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  ChartTooltip,
  Legend,
  TimeScale
)

// Chart.js 只吃真实颜色，从 SEKAI 令牌里取
function skVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback
  const el = document.querySelector('.sekai') ?? document.documentElement
  return getComputedStyle(el).getPropertyValue(name).trim() || fallback
}

export default function DetailChart({
  monitor,
  state,
}: {
  monitor: MonitorTarget
  state: MonitorState
}) {
  const { t } = useTranslation('common')
  const ink2 = skVar('--sk-ink-2', '#5e7186')
  const line = skVar('--sk-accent-2', '#5072c1')
  const lineFill = skVar('--sk-glow', 'rgba(78,168,231,.28)')
  const grid = skVar('--sk-line', '#e2ebf4')

  const latencyData = state.latency[monitor.id].map((point) => ({
    x: point.time * 1000,
    y: point.ping,
    loc: point.loc,
  }))
  // 本地数据可能只跨几分钟，HH:mm 会全一样；短窗口显示到秒
  const span = latencyData.length > 1
    ? latencyData[latencyData.length - 1].x - latencyData[0].x
    : 0
  const shortWindow = span > 0 && span < 3600000

  let data = {
    datasets: [
      {
        data: latencyData,
        borderColor: line,
        backgroundColor: lineFill,
        borderWidth: 2,
        radius: 0,
        cubicInterpolationMode: 'monotone' as const,
        tension: 0.4,
        fill: false,
      },
    ],
  }

  let options = {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { top: 2, right: 2 } },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    animation: {
      duration: 0,
    },
    plugins: {
      tooltip: {
        callbacks: {
          label: (item: any) => {
            if (item.parsed.y) {
              return `${item.parsed.y}ms (${codeToCountry(item.raw.loc)})`
            }
          },
        },
      },
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: t('Response times'),
        align: 'start' as const,
        color: ink2,
        font: {
          family: 'ZenMaruGothic-Medium, HarmonyOS Sans SC, Noto Sans SC, system-ui, sans-serif',
          size: 11,
          weight: 'bold',
        },
        padding: { top: 2, bottom: 10 },
      },
    },
    scales: {
      x: {
        type: 'time' as const,
        border: { display: false },
        grid: { color: grid, drawTicks: false },
        ticks: {
          source: 'auto' as const,
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: 4,
          color: ink2,
          font: { size: 10 },
          callback: (value: any) =>
            new Date(value).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              ...(shortWindow ? { second: '2-digit' } : {}),
            }),
        },
      },
      y: {
        border: { display: false },
        grid: { color: grid, drawTicks: false },
        ticks: {
          color: ink2,
          font: { size: 10 },
          maxTicksLimit: 3,
          precision: 0,
        },
      },
    },
  }

  return (
    <div className="sk-chart">
      <Line options={options} data={data} />
    </div>
  )
}
