/**
 * Educational content about homeopathy, written in neutral language from
 * public health sources (NCCIH and NHS). This is information, not treatment claims.
 */
export const education = {
  eyebrow: "Health education",
  title: "Understanding homeopathy",
  description:
    "Homeopathy is a system of complementary medicine developed in Germany in the late 18th century. Here is a short, balanced overview based on public health sources.",
  principles: [
    {
      icon: "Sprout",
      title: "“Like cures like”",
      text: "Homeopathy is based on the idea that a substance which causes symptoms in a healthy person may, in very small amounts, be used for similar symptoms.",
    },
    {
      icon: "Droplets",
      title: "Highly diluted remedies",
      text: "Remedies are prepared through repeated dilution and shaking. Many are so diluted that little or none of the original substance remains.",
    },
    {
      icon: "UserRound",
      title: "An individual approach",
      text: "Homeopathic practitioners consider the whole person, asking about physical symptoms, lifestyle and general wellbeing during a detailed consultation.",
    },
  ],
  evidence: {
    title: "What the evidence says",
    text: "Major public health bodies, including the US National Center for Complementary and Integrative Health (NCCIH) and the NHS, state that there is little good-quality scientific evidence that homeopathy is effective for any specific health condition. We share this so you can make an informed choice.",
  },
  safety: {
    title: "Using homeopathy safely",
    points: [
      "Do not use homeopathy in place of proven conventional treatment, or to delay seeing a doctor about a health problem.",
      "Keep taking medicines prescribed by your doctor, and tell your doctor about any homeopathic products you use.",
      "Some products labelled as homeopathic may contain active ingredients or alcohol, so always check with a healthcare professional.",
      "Seek urgent medical help for severe, sudden or worsening symptoms.",
    ],
  },
  sources: [
    { label: "NCCIH: Homeopathy", href: "https://www.nccih.nih.gov/health/homeopathy" },
    {
      label: "NHS inform: Homeopathy",
      href: "https://www.nhsinform.scot/tests-and-treatments/medicines-and-medical-aids/complementary-medicine/homeopathy",
    },
  ],
  sourcesLabel: "Sources",
} as const;
