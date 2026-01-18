export function animateCounter(
  element: HTMLElement,
  target: number,
  duration: number = 2000,
  suffix: string = ''
) {
  const start = 0
  const increment = target / (duration / 16)
  let current = start

  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent = `${target}${suffix}`
      clearInterval(timer)
    } else {
      element.textContent = `${Math.floor(current)}${suffix}`
    }
  }, 16)

  return () => clearInterval(timer)
}
