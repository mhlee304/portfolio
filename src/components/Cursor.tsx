import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import styles from './Cursor.module.css'

type CursorState = 'default' | 'hover' | 'project'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: -200, y: -200 })
  const pos = useRef({ x: -200, y: -200 })
  const rafId = useRef<number>(0)
  const state = useRef<CursorState>('default')
  const location = useLocation()

  // Reset cursor to default whenever the route changes
  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return
    state.current = 'default'
    cursor.className = styles.cursor
  }, [location.pathname])

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return

    const cursor = cursorRef.current
    if (!cursor) return

    const onMouseMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
    }

    const setState = (next: CursorState) => {
      if (!cursor) return
      state.current = next
      cursor.className = [
        styles.cursor,
        next === 'hover' ? styles.hovered : '',
        next === 'project' ? styles.project : '',
      ].filter(Boolean).join(' ')
    }

    const attachListeners = () => {
      // Interactive elements (links, buttons) — hover state
      document.querySelectorAll('a, button, [role="button"], input, textarea').forEach(el => {
        // Skip project cards — they get their own state
        if ((el as HTMLElement).closest('[data-cursor-project]')) return
        el.removeEventListener('mouseenter', onEnterInteractive)
        el.removeEventListener('mouseleave', onLeaveInteractive)
        el.addEventListener('mouseenter', onEnterInteractive)
        el.addEventListener('mouseleave', onLeaveInteractive)
      })

      // Project cards
      document.querySelectorAll('[data-cursor-project]').forEach(el => {
        el.removeEventListener('mouseenter', onEnterProject)
        el.removeEventListener('mouseleave', onLeaveProject)
        el.addEventListener('mouseenter', onEnterProject)
        el.addEventListener('mouseleave', onLeaveProject)
      })
    }

    const onEnterInteractive = () => setState('hover')
    const onLeaveInteractive = () => setState('default')
    const onEnterProject = () => setState('project')
    const onLeaveProject = () => setState('default')

    const animate = () => {
      const lerp = 0.14
      pos.current.x += (target.current.x - pos.current.x) * lerp
      pos.current.y += (target.current.y - pos.current.y) * lerp

      if (cursor) {
        if (state.current === 'project') {
          // Pill anchored at its left edge to the cursor, so it expands rightward
          cursor.style.transform = `translate(${target.current.x}px, ${target.current.y}px) translate(8px, -50%)`
        } else {
          // Dot centered on the pointer
          cursor.style.transform = `translate(${target.current.x}px, ${target.current.y}px) translate(-50%, -50%)`
        }
      }

      rafId.current = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouseMove)
    rafId.current = requestAnimationFrame(animate)
    attachListeners()

    const observer = new MutationObserver(attachListeners)
    observer.observe(document.body, { subtree: true, childList: true })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId.current)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={cursorRef} className={styles.cursor}>
      <span className={styles.label}>🔍 View Project Overview</span>
    </div>
  )
}
