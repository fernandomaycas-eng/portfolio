import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

gsap.defaults({ ease: 'power3.out', duration: 0.9 })

/** Media query used to gate every non-essential animation. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Play a scroll-triggered animation once, keeping the trigger alive.
 *
 * Do not use `once: true`: when the page loads already scrolled down (scroll
 * restoration on reload, or a #hash link), every trigger above the viewport fires
 * during ScrollTrigger's first refresh and `once` kills it mid-loop. That mutates
 * ScrollTrigger's internal list while it is iterating, which throws
 * ("Cannot read properties of undefined (reading 'end')") and blanks the page.
 */
export const PLAY_ONCE = { toggleActions: 'play none none none' } as const

export { gsap, ScrollTrigger, useGSAP }
