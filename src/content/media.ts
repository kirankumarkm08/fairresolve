export type MediaEntry = { src?: string; poster?: string; alt: string };

export const media = {
  hero: {
    src: "/media/hero_people_talking_laptop.mp4",
    poster: "/media/hero_people_talking_poster.webp",
    alt: "Two people talking through an issue over a laptop",
  } satisfies MediaEntry,
  enterprise: {
    src: "/media/enterprise_call_centre.webp",
    alt: "A support team working together at their desks",
  } satisfies MediaEntry,
  handshake: {
    src: "/media/handshake_agreement.webp",
    alt: "Two people shaking hands across a table",
  } satisfies MediaEntry,
  mediation: {
    src: "/media/mediation_meeting.webp",
    alt: "A facilitator meeting with two parties at a table",
  } satisfies MediaEntry,
  shopkeeper: {
    src: "/media/shopkeeper_grocery.webp",
    alt: "A shopkeeper in his grocery store",
  } satisfies MediaEntry,
  signing: {
    src: "/media/signing_document.webp",
    alt: "A person signing a written agreement",
  } satisfies MediaEntry,
  videoCall: {
    src: "/media/video_call_laptop.webp",
    alt: "A woman on a video call from her laptop at home",
  } satisfies MediaEntry,
  letter: {
    src: "/media/woman_reading_letter.webp",
    alt: "A woman reading a letter at home",
  } satisfies MediaEntry,
};
