export type Testimonial = {
  id: string;
  name: string;
  initials: string;
  title: string;
  relation: string;
  date: string;
  linkedin: string;
  verified: boolean;
  highlight: string;
  quote: string[];
  tags: string[];
};

export const LINKEDIN_RECOMMENDATIONS_URL =
  "https://www.linkedin.com/in/ruslan-kolibabchuk/details/recommendations/";

export const testimonials: Testimonial[] = [
  {
    id: "alexander-galvez",
    name: "Alexander Galvez",
    initials: "AG",
    title: "Senior technology leader who bridges product, project delivery, business process transformation, and technical teams",
    relation: "Worked with Ruslan on the same team",
    date: "2023-12-19",
    linkedin: "https://www.linkedin.com/in/alexandergalvez/",
    verified: true,
    highlight:
      "His input and experience guided us to delivering a solution which was intuitive and had a solid user experience.",
    quote: [
      "Ruslan and I have worked together on several projects at Sphera. In all my interactions I have been very impressed at his ability to understand industry concepts and the application we support, his ability to deliver a solution, and his thoroughness in thinking through design decisions.",
      "Our business supports many industries , simple to complex, and, at times, requires some specialized knowledge, but he was able to get up to speed on every project that we worked on with ease. For one particular new build project, the feature would have impacted existing functionality which is core functionality of our application. His input and experience guided us to delivering a solution which was intuitive and had a solid user experience. He also made sure to incorporate capabilities without having to be told/reminded (i.e. language localization). This shows his expertise to think through designs from a wholistic perspective.",
      "I appreciated having him as a member of the team as he was an active member of the team and communicated very well with the backend developers to ensure quality and timely delivery of work.",
    ],
    tags: ["Domain knowledge", "Product thinking", "Communication"],
  },
  {
    id: "maxim-markin",
    name: "Maxim Markin",
    initials: "MM",
    title: "CEO Cookiedev | Co-Founder Mark Digital | Head of Delivery | Engineering manager | Sr. Project manager",
    relation: "Managed Ruslan directly",
    date: "2022-10-13",
    linkedin: "https://www.linkedin.com/in/maxim-markin/",
    verified: true,
    highlight: "An extremely professional engineer with great attitude to work!",
    quote: [
      "When taking about Ruslan the first thing which comes to mind is that he's an extremely professional engineer with great attitude to work!",
      "whenever he commited to deliver a sprint item on time he always did this!",
      "He always studied something new related to both programming and to regular life, such as English.",
      "He's grown from an engineer to an FE lead and always led by example,  he's been a great team member and player.",
      "Looking forward to working with you once again Russy🔥",
    ],
    tags: ["On-time delivery", "Leadership", "Growth"],
  },
  {
    id: "roman-kukin",
    name: "Roman Kukin",
    initials: "RK",
    title: "Lead Backend Tests Automation Engineer",
    relation: "Ruslan was senior to Roman on the team",
    date: "2022-10-13",
    linkedin: "https://www.linkedin.com/in/romankukin/",
    verified: false,
    highlight: "He is competent, high-performance developer, who really cares about quality of his work.",
    quote: [
      "It was real pleasure to work with Ruslan. He is competent, high-performance developer, who really cares about quality of his work. Always opened to learn something new during software development process, no matter is it a new technology, or new approach. His wonderful soft skills allow to organise really friendly atmosphere in a team.",
    ],
    tags: ["Code quality", "Learning", "Team culture"],
  },
];

export const formatTestimonialDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  });
