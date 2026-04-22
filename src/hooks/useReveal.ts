import { useEffect, useRef } from 'react'

/**
 * Attach to a container element — all direct children with className "reveal"
 * will fade in (with stagger) when the container enters the viewport.
 *
 * Also works for the element itself if you pass the ref directly.
 */
export function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return ref
}

/**
 * Reveal multiple elements (e.g. a list of cards) with staggered delay.
 * Returns a container ref — when the container enters view, each child
 * with class "reveal" becomes visible with increasing delay.
 */
export function useRevealGroup(threshold = 0.08) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const container = ref.current
    if (!container) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const revealItems = container.querySelectorAll<HTMLElement>('.reveal')
          revealItems.forEach((el, i) => {
            // Stagger each item by 80ms
            setTimeout(() => {
              el.classList.add('visible')
            }, i * 80)
          })
          observer.unobserve(container)
        }
      },
      { threshold }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [threshold])

  return ref
}
