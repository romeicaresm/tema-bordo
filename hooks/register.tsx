import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Bordô: fundo vinho profundo, texto creme, sempre no modo escuro.
const { theme, problems } = makeColors({
  label: 'Bordô',
  only: 'dark',
  roles: { accent: '#c9a45c', danger: '#e0564f', success: '#6fa86b', warning: '#d99a3a', pro: '#8fa8d6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#3a0d18',
        'surface-1': '#45111e',
        'surface-2': '#4f1523',
        'surface-3': '#561827',
        'text-primary': '#f7eee3',
        'text-secondary': '#e3d3c6',
        'text-muted': '#c9b3a8',
      },
    },
  },
})

const BASE: ThemeSetArgs = { colors: theme }

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 26 },
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', color: 'text-accent' },
    UserMessage: { backgroundColor: '#6e1c2e', color: '#f7eee3', borderColor: '#c9a45c', borderWidth: 1, radius: 4, padding: 14 },
    AssistantMessage: { radius: 0, paddingX: 4 },
    ToolUse: { fontFamily: ['mono'], radius: 4 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  // "Romeica Resende" em dourado, acima da caixa de mensagem.
  on('ui.render', { component: 'AbovePrompt' }, ($, e, next) => {
    if (e.props.hasSurvey) {
      return next(e)
    }
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text bold color="#c9a45c">Romeica Resende</Text>
      </Box>
    )
  })
}
