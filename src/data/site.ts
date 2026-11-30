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
    'Junior audiovisual creative with training in Audiovisual Production, 3D Animation and VFX, focused on content creation through generative AI, motion graphics and 3D.',
    'I work with Midjourney, ComfyUI and AI-based workflows to generate, transform and refine images and audiovisual content, integrating them into Photoshop, After Effects and 3D environments.',
    'I bring visual judgment, composition, lighting and storytelling skills, together with a solid technical foundation that allows me to iterate quickly, test new tools and adapt content to different digital formats.',
  ],
  email: 'fernandomaycas@gmail.com' as string | null,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fernando-maycas/' },
    { label: 'Instagram', href: 'https://www.instagram.com/fernandomaycas/' },
  ] satisfies ContactLink[],
}

export const nav = [
  { label: 'Broadcast', href: '#broadcast' },
  { label: 'Social', href: '#social' },
  { label: 'Film', href: '#film' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
