/** Save text as a file from the browser. */
export function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown' }))
  Object.assign(document.createElement('a'), { href: url, download: name }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
/** Ask before replacing text the learner typed. */
export const mayReplace = (values: string[]) => !values.some((v) => v.trim()) || confirm('Replace what is in the boxes now?')
