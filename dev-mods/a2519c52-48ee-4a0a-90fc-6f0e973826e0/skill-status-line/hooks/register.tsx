import type { Register } from 'claude-code'

export const register: Register = (on) => {
  // Show /skill-name in the status line whenever a skill is invoked
  on('skill.prompt', ($, e) => {
    $.ui.status(`/${e.skill}`)
  })

  // Clear the status line when a new prompt is submitted (no skill)
  on('prompt.submit', ($, e, next) => {
    $.ui.status(undefined)
    return next(e)
  }).catch(($, _e, next) => next.called ? next(_e) : undefined)
}
