export const FAMILY_TOKENS = {
  colors: {
    rose: "#F8C7D1",
    peach: "#FFD4A6",
    mango: "#FFB347",
    sage: "#A8C5A2",
    sageDeep: "#4E6E4A",
    cream: "#F5E6D8",
    creamLight: "#FAF4EE",
    coffee: "#8B5E3C",
    gray: "#B9B9B9",
    charcoal: "#2D2D2D",
    white: "#FFFFFF",
    danger: "#B91C1C",
  },
  iconSizes: {
    sm: 16,
    md: 20,
    lg: 24,
  },
} as const;

export const FAMILY_ASSETS = {
  familyHero: "/assets/family/family-hero.jpg",
  characters: {
    mariana: "/assets/characters/mariana/mariana.jpg",
    baby: "/assets/characters/baby/baby.jpg",
  },
  pets: {
    mara: "/assets/pets/mara/mara.jpg",
    arya: "/assets/pets/arya/arya.jpg",
    micaela: "/assets/pets/micaela/micaela.jpg",
  },
} as const;

export type CharacterKey =
  | "family"
  | "mariana"
  | "baby"
  | "mara"
  | "arya"
  | "micaela";

export interface CharacterMeta {
  key: CharacterKey;
  label: string;
  alt: string;
  src: string;
  accentBg: string;
  accentBorder: string;
}

export const FAMILY_CHARACTERS: Record<CharacterKey, CharacterMeta> = {
  family: {
    key: "family",
    label: "Nuestra Familia",
    alt: "Ilustración oficial de Family Hub: Mariana, Nuevo Bebé, Mara, Arya y Micaela",
    src: FAMILY_ASSETS.familyHero,
    accentBg: "bg-[var(--surface-soft)]",
    accentBorder: "border-[var(--border-warm)]",
  },
  mariana: {
    key: "mariana",
    label: "Mariana",
    alt: "Mariana — elefantita con moño rosado y mango en la cabeza",
    src: FAMILY_ASSETS.characters.mariana,
    accentBg: "bg-[var(--fh-rose-soft)]",
    accentBorder: "border-[var(--fh-rose)]",
  },
  baby: {
    key: "baby",
    label: "Nuevo Bebé",
    alt: "Nuevo Bebé — elefantito de género neutro con gorra verde y beige sosteniendo un mango",
    src: FAMILY_ASSETS.characters.baby,
    accentBg: "bg-[var(--fh-sage-soft)]",
    accentBorder: "border-[var(--fh-sage)]",
  },
  mara: {
    key: "mara",
    label: "Mara",
    alt: "Mara — perrita negra y blanca con orejas levantadas y arnés rosado",
    src: FAMILY_ASSETS.pets.mara,
    accentBg: "bg-[var(--fh-rose-soft)]",
    accentBorder: "border-[var(--fh-rose)]",
  },
  arya: {
    key: "arya",
    label: "Arya",
    alt: "Arya — perrita gris de pelaje largo ondulado con pañoleta amarilla",
    src: FAMILY_ASSETS.pets.arya,
    accentBg: "bg-[var(--fh-mango-soft)]",
    accentBorder: "border-[var(--fh-peach)]",
  },
  micaela: {
    key: "micaela",
    label: "Micaela",
    alt: "Micaela — gata tuxedo negra y blanca con marcas en el hocico y collar rosado",
    src: FAMILY_ASSETS.pets.micaela,
    accentBg: "bg-[var(--fh-coffee-soft)]",
    accentBorder: "border-[var(--fh-rose)]",
  },
};
