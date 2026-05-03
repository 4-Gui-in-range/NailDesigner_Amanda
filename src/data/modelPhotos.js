const base = import.meta.env.BASE_URL;

export const MODEL_HERO_IMAGES = [
	`${base}WhatsApp Image 2026-05-02 at 21.41.29.jpeg`,
	`${base}WhatsApp Image 2026-05-02 at 18.16.34.jpeg`,
	`${base}WhatsApp Image 2026-05-02 at 18.16.33 (4).jpeg`,
	`${base}WhatsApp Image 2026-05-02 at 18.16.33 (3).jpeg`,
	`${base}WhatsApp Image 2026-05-02 at 18.16.33 (2).jpeg`,
	`${base}WhatsApp Image 2026-05-02 at 18.16.33 (1).jpeg`
];

export const MODEL_HERO_IMAGE = MODEL_HERO_IMAGES[0];

export const MODEL_BACKDROP_SLIDES = [
	{ src: MODEL_HERO_IMAGES[1], alt: 'Trabalho de nail design', objectPosition: '50% 18%' },
	{ src: MODEL_HERO_IMAGES[0], alt: '', objectPosition: '28% center' },
	{ src: MODEL_HERO_IMAGES[5], alt: '', objectPosition: '72% 30%' },
	{ src: MODEL_HERO_IMAGES[3], alt: '', objectPosition: '72% 30%' },
	{ src: MODEL_HERO_IMAGES[4], alt: '', objectPosition: '72% 30%' },
	{ src: MODEL_HERO_IMAGES[2], alt: '', objectPosition: '72% 30%' }
];

export const PROCEDURE_HERO_SIDES_SLIDES = [
	{ src: MODEL_HERO_IMAGES[0], alt: '', objectPosition: 'center' },
	{ src: MODEL_HERO_IMAGES[5], alt: '', objectPosition: 'center' },
	{ src: MODEL_HERO_IMAGES[1], alt: '', objectPosition: '50% 35%' },
	{ src: MODEL_HERO_IMAGES[3], alt: '', objectPosition: '40% center' },
	{ src: MODEL_HERO_IMAGES[1], alt: '', objectPosition: '50% 35%' },
	{ src: MODEL_HERO_IMAGES[4], alt: '', objectPosition: '40% center' },
	{ src: MODEL_HERO_IMAGES[1], alt: '', objectPosition: '50% 35%' },
	{ src: MODEL_HERO_IMAGES[2], alt: '', objectPosition: '40% center' }
];
