const KEY = 'corkboard.import'

export const sampleCsv = `Task,Owner,Project
Write onboarding email,Theo,Customer onboarding
Record welcome video,Maya,Customer onboarding
Set up help center,,Customer onboarding`

export function readDraft() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? null
  } catch {
    return null
  }
}

export function writeDraft(draft) {
  sessionStorage.setItem(KEY, JSON.stringify(draft))
}

export function parseCsv(text) {
  const [header, ...rows] = text.trim().split(/\r?\n/).map((line) => line.split(',').map((cell) => cell.trim()))
  return { columns: header ?? [], rows }
}
