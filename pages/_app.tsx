import '@mantine/core/styles.css'
import '@/styles/sekai.css'
import type { AppProps } from 'next/app'
import { createTheme, MantineProvider } from '@mantine/core'
import NoSsr from '@/components/NoSsr'
import '@/util/i18n'

// 圆体 + 16px 默认圆角，与 SEKAI 令牌保持一致
const theme = createTheme({
  fontFamily: 'var(--sk-font-ui)',
  defaultRadius: 16,
  primaryColor: 'blue',
  colors: {
    blue: [
      '#eff7fe',
      '#dfeefa',
      '#c3e0f5',
      '#9dcfee',
      '#6cb8e9',
      '#4ea8e7',
      '#4ea8e7',
      '#5072c1',
      '#4455dd',
      '#3a3f9e',
    ],
  },
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <NoSsr>
      <MantineProvider defaultColorScheme="auto" theme={theme}>
        <div className="sekai">
          <Component {...pageProps} />
        </div>
      </MantineProvider>
    </NoSsr>
  )
}
