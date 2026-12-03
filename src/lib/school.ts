export const school = {
  name: "St. Joseph's National School, Rapogi",
  shortName: "St. Joseph's Rapogi",
  /** Name shown at the top of Google search results. */
  searchName: "St Joseph's Rapogi",
  motto: "Sharpening for the Future",
  /** Official mission and vision statements, as supplied by the school. */
  mission: "To produce self disciplined students with excellent academic performance.",
  vision: "To offer quality education.",
  pillars: ["Discipline", "Excellence", "Integrity"],
  location: "Sare, Uriri Sub-county, Migori County, Kenya",
  type: "Public Boys' Boarding National School",
  cluster: "C1",
  founded: 1961,
  chaplaincy: {
    founders: "the Utrich brothers, Roman Catholic missionaries from the Netherlands",
    choirName: "St. Joseph's School Rapogi Chaplaincy Choir",
    fraternity: "Young Christian Students (YCS)",
    channelUrl: "https://www.youtube.com/@stjosephrapogichaplaincy8165",
    musicCredits: "Luke Oketch and Mbegu Nyingine Production",
  },
  principal: "Mr. Erastus Nyagwa",
  deputyPrincipal: {
    name: "Mr Duncan Jumba",
    role: "Deputy Principal, Administration",
  },
  /**
   * The school documentary, hosted on YouTube. Paste any YouTube link (or just the
   * video ID) into `youtubeUrl` and the player appears on the site automatically.
   */
  video: {
    youtubeUrl: "https://youtu.be/1pTxGrx8JBU?si=10IjI24TPX2qSTyA",
    /** The film's own title on YouTube. */
    title: "St. Joseph's School, Rapogi — 2024 Documentary",
    description:
      "The 2024 documentary film about life at St. Joseph's Rapogi: our history, classrooms, sports and students.",
    /** YYYY-MM-DD from the YouTube upload date — Google needs it to show the film in results. */
    uploadDate: "2024-11-19",
  },
  meanScore: "9.1264",
  annualFees: "KSh 53,554",
  phones: ["+254 732 441252", "+254 709 841539"] as [string, ...string[]],
  email: "rapogihighschool@gmail.com",
  /** Admissions inquiries from the website are emailed here. */
  inquiryEmail: "stjosephsschoolrapogi@gmail.com",
  postal: "P.O. Box 2, Sare-Awendo, 40405, Kenya",
  /** Website of the studio that built and maintains this site. */
  builderUrl: "https://betacorporation.github.io",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export const navLinks = [
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/student-life", label: "Student Life" },
  { to: "/chaplaincy", label: "Chaplaincy" },
  { to: "/admissions", label: "Admissions" },
  { to: "/alumni", label: "Alumni" },
  { to: "/news", label: "News" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;
