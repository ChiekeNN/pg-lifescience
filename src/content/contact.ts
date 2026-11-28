export const contactContent = {
  hero: {
    eyebrow: "Contact",
    heading: "Speak to a Consultant",
    body: "Tell us what you are building, hiring or looking for. Every enquiry is reviewed by a partner — you will hear back from a person, not an inbox.",
  },
  form: {
    heading: "Speak to a Consultant",
    body: "Share a few details and we will come back to you within one working day.",
  },
  cards: [
    {
      label: "Call us",
      value: "(202) 677-7268",
      href: "tel:+12026777268",
      note: "Monday to Friday, 9:00–18:00 ET",
    },
    {
      label: "Email us",
      value: "info@pglifesciences.com",
      href: "mailto:info@pglifesciences.com",
      note: "We reply to every enquiry personally",
    },
    {
      label: "Visit us",
      value: "800 Maine Ave SW #200",
      href: "https://www.openstreetmap.org/?mlat=38.8996&mlon=-77.0199#map=16/38.8996/-77.0199",
      note: "Washington, DC 20024",
    },
  ],
  success: {
    heading: "Thank you — your enquiry has landed.",
    body: "A partner from our team will review your message and come back to you shortly. If you have shared a CV, it is attached to our review.",
  },
} as const;
