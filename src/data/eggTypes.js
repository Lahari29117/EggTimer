export const eggTypes = [
  {
    id: 'soft',
    name: 'Soft',
    label: 'Soft Boiled',
    duration: 6 * 60,
    displayDuration: '6:00',
    yolk: 'runny-yellow',
    descriptor: 'runny center',
  },
  {
    id: 'medium',
    name: 'Medium',
    label: 'Medium Boiled',
    duration: 8 * 60,
    displayDuration: '8:00',
    yolk: 'golden',
    descriptor: 'jammy center',
  },
  {
    id: 'hard',
    name: 'Hard',
    label: 'Hard Boiled',
    duration: 10 * 60,
    displayDuration: '10:00',
    yolk: 'orange',
    descriptor: 'firm center',
  },
  {
    id: 'extra-hard',
    name: 'Extra Hard',
    label: 'Extra Hard Boiled',
    duration: 12 * 60,
    displayDuration: '12:00',
    yolk: 'deep-orange',
    descriptor: 'fully cooked',
  },
]

export const formatTime = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
