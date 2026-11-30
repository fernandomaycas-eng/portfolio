/**
 * Site-wide copy and contact details.
 * The repository is public: only add contact details you are happy to publish.
 */

export interface ContactLink {
  label: string
  /** `null` renders the label as "to be confirmed" text instead of a link. */
  href: string | null
}

export const site = {
  name: 'Fernando Maycas',
  role: 'Sports Broadcast Design & Motion',
  heroLines: ['Sports.', 'Motion.', 'Broadcast.'],
  intro:
    'Independent creative designing sports broadcast systems, social content and film.',
  /** Heading shown above the About copy. */
  aboutTitle: 'Junior Audiovisual Creative',
  about: [
    'I’m a Madrid-based audiovisual creative specializing in sports broadcast design, motion graphics and visual storytelling.',
    'With a background in Audiovisual Production, 3D Animation and VFX, I combine creative direction, motion design and emerging technologies to develop visual content for sports competitions, brands and digital platforms.',
    'I’m currently pursuing advanced Houdini FX training at Lightbox Academy in Madrid.',
    'My workflow combines Adobe After Effects, Photoshop, Houdini, Midjourney, ComfyUI and AI-assisted tools, allowing me to explore new creative possibilities and develop efficient audiovisual workflows.',
    'I’m particularly interested in the intersection of sports, data visualization, motion graphics and creative technology.',
  ],
  /** Availability note shown with a volt status dot in Contact. */
  availability: {
    status: 'Available for work & collaborations',
    lines: ['Based in Madrid, Spain.', 'Open to international opportunities.'],
  },
  email: 'fernandomaycas@gmail.com' as string | null,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fernando-maycas/' },
    { label: 'Instagram', href: 'https://www.instagram.com/fernandomaycas/' },
  ] satisfies ContactLink[],
  /**
   * Optional extras, hidden while `null`:
   * - `cv`: path to a PDF in `public/` (e.g. 'cv/fernando-maycas-cv.pdf') -> "Download CV" button.
   * - `motionInSports`: URL of the MIS — Motion in Sports channel -> extra contact link.
   */
  cv: null as string | null,
  motionInSports: null as string | null,
}

export const nav = [
  { label: 'Broadcast', href: '#broadcast' },
  { label: 'Social', href: '#social' },
  { label: 'Film', href: '#film' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
