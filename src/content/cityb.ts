import {
  RiHeartPulseLine,
  RiMicroscopeLine,
  RiShieldCheckLine,
  RiSparkling2Line
} from "@remixicon/react"
import type { ComponentType } from "react"

export type Treatment = {
  name: string
  description: string
}

export type TreatmentCategory = {
  slug: "injectables" | "skin" | "body"
  title: string
  eyebrow: string
  description: string
  heroImage: string
  treatments: Array<Treatment>
}

export type Doctor = {
  name: string
  title: string
  image: string
  bio: string
}

export type Testimonial = {
  quote: string
  name: string
}

export type ValuePoint = {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
}

export type BrandPillar = {
  title: string
  description: string
}

export const clinic = {
  name: "CityB Aesthetic Clinic",
  shortName: "CityB Aesthetic",
  tagline: "Where confidence is crafted with care.",
  brandLine:
    "Where visible results meet clinical safety in a truly luxurious experience.",
  location: "Port Harcourt, Nigeria",
  address: "No 7 Ameachi Drive, GRA Phase 3, Port Harcourt, Nigeria",
  phone: "+234 706 896 4712",
  phoneHref: "tel:+2347068964712",
  email: "hello@citybaesthetics",
  emailHref: "mailto:hello@citybaesthetics",
  website: "linktr.ee/CITYBROWSAESTHETIC",
  hours: [
    ["Monday - Friday", "10:00am - 5:30pm"],
    ["Saturday", "By appointment only"],
    ["Sunday", "Closed"]
  ]
}

export const treatmentCategories: Array<TreatmentCategory> = [
  {
    slug: "injectables",
    title: "Facial Aesthetics",
    eyebrow: "Facial refinement",
    description:
      "A precise treatment portfolio for softening lines, restoring harmony and shaping facial features with a natural finish.",
    heroImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=82",
    treatments: [
      {
        name: "Botox",
        description:
          "A focused anti-wrinkle treatment for expression lines and refined facial movement."
      },
      {
        name: "Dermal Fillers",
        description:
          "Volume restoration and contour support for lips, cheeks, jawline and facial balancing."
      },
      {
        name: "Kybella",
        description:
          "A targeted option for reducing the appearance of fullness beneath the chin."
      },
      {
        name: "PRP",
        description:
          "Regenerative support for glow, texture and skin quality using platelet-rich plasma."
      },
      {
        name: "Hand Fillers",
        description:
          "Subtle volume support for hands that show signs of ageing."
      },
      {
        name: "Frown Lines & Crow's Feet",
        description:
          "Careful smoothing around high-expression areas while preserving character."
      }
    ]
  },
  {
    slug: "skin",
    title: "Skin Health",
    eyebrow: "Medical skincare",
    description:
      "Medical-grade skincare for acne, pigmentation, texture, scarring, rosacea and long-term radiance.",
    heroImage:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=82",
    treatments: [
      {
        name: "Acne Treatment",
        description:
          "A dermatologist-guided approach to active acne and recurring breakouts."
      },
      {
        name: "Acne Scars",
        description:
          "Texture-focused therapies designed to improve the look of post-acne marks."
      },
      {
        name: "Pigmentation Treatment",
        description:
          "Targeted protocols for uneven tone, age spots and visible discoloration."
      },
      {
        name: "Microneedling",
        description:
          "Collagen-supporting treatment for texture, firmness and skin renewal."
      },
      {
        name: "Medical Grade Facials",
        description:
          "Purifying and replenishing facials using advanced actives and clinical technique."
      },
      {
        name: "Rosacea Care",
        description:
          "Gentle, measured support for redness-prone and reactive skin."
      }
    ]
  },
  {
    slug: "body",
    title: "Body Confidence",
    eyebrow: "Sculpting & confidence",
    description:
      "Minimally invasive and non-surgical options for fat reduction, contouring, tightening and restored confidence.",
    heroImage:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=82",
    treatments: [
      {
        name: "Body Contouring",
        description:
          "A non-surgical pathway for shaping areas such as abdomen, thighs, chin and flanks."
      },
      {
        name: "Skin Tightening",
        description:
          "Technology-led support for firmness and improved skin appearance."
      },
      {
        name: "Cellulite Reduction",
        description:
          "Texture-focused body treatments created for smoother-looking skin."
      },
      {
        name: "Laser Hair Removal",
        description:
          "A convenient option for long-term hair reduction and smoother skin."
      },
      {
        name: "Stretch Marks",
        description:
          "Treatment planning for visibly improving stretch marks and skin texture."
      },
      {
        name: "Skin Tags",
        description: "Careful removal and review in a calm medical environment."
      }
    ]
  }
]

export const values: Array<ValuePoint> = [
  {
    title: "Expert Knowledge",
    description:
      "Care is guided by clinical skill, education and robust domain knowledge across medical aesthetics.",
    icon: RiMicroscopeLine
  },
  {
    title: "Quality Care",
    description:
      "Every treatment plan begins with understanding your skin, goals, fears and journey.",
    icon: RiHeartPulseLine
  },
  {
    title: "Advanced Technology",
    description:
      "Medical-grade expertise and carefully selected technologies support safe, intentional transformation.",
    icon: RiSparkling2Line
  },
  {
    title: "Industry Safeguards",
    description:
      "Protocols are designed around clinical safety, transparent education and uncompromised standards of care.",
    icon: RiShieldCheckLine
  }
]

export const brandPillars: Array<BrandPillar> = [
  {
    title: "Vision",
    description:
      "To lead the aesthetic industry across Nigeria and beyond with world-class, science-driven treatments and exceptional standards of safety, care and luxury."
  },
  {
    title: "Mission",
    description:
      "To deliver personalised, high-quality aesthetic and skincare treatments that make every client feel confident, cared for and beautifully restored."
  },
  {
    title: "Identity",
    description:
      "Clinical precision, luxury comfort and visible results guide every visual detail, consultation and treatment experience."
  }
]

export const doctors: Array<Doctor> = [
  {
    name: "CityB Clinical Lead",
    title: "Medical Aesthetics Director",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=82",
    bio: "A medically guided aesthetic specialist shaping personalised treatment journeys around clinical precision, wellness comfort and visible results."
  },
  {
    name: "CityB Skincare Specialist",
    title: "Skin & Wellness Expert",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=82",
    bio: "A refined skincare professional focused on medical-grade skin renewal, patient education and warm, solution-focused care."
  }
]

export const testimonials: Array<Testimonial> = [
  {
    quote:
      "The experience felt calm, personal and highly professional from consultation to aftercare.",
    name: "CityB Client"
  },
  {
    quote:
      "I felt listened to before anything was recommended. The process was clear, safe and beautifully reassuring.",
    name: "Skincare Client"
  },
  {
    quote:
      "My skin journey finally felt intentional. CityB made the transformation feel natural and deeply personal.",
    name: "Wellness Client"
  },
  {
    quote:
      "The team blends luxury with clinical confidence. It feels like care, not pressure.",
    name: "Aesthetic Client"
  }
]
