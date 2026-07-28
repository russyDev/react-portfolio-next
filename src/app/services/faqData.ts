export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "What technologies do you work with?",
    answer:
      "My daily stack is React, Next.js, TypeScript and TailwindCSS on the frontend, with Node.js, GraphQL and REST APIs on the backend. I also work with PHP, Laravel and WordPress — both classic and headless — and cover testing with Cypress and Jest. If your project needs something adjacent, I am comfortable picking it up.",
  },
  {
    question: "How do you estimate a project?",
    answer:
      "We start with a call to understand your goals, users and constraints. After that I come back with a clear scope, an honest timeline and a written estimate, so there are no surprises later. Estimates are free and there is no obligation to continue.",
  },
  {
    question: "How does the work process look?",
    answer:
      "Four steps: we talk it through, I plan and estimate, then we build in short iterations with regular demos so you see progress weekly. After launch the project is tested, deployed and documented — and I stay available for support.",
  },
  {
    question: "Do you work with existing codebases and legacy projects?",
    answer:
      "Yes. A large part of my 12+ years has been spent joining running products — auditing the current code, fixing bugs, improving performance and gradually modernizing the architecture without stopping delivery.",
  },
  {
    question: "Are you available for long-term or part-time contracts?",
    answer:
      "Yes. I take on both one-off projects and ongoing collaborations, full-time or part-time, depending on what your team needs. I am currently open to new freelance projects.",
  },
  {
    question: "Do you work with clients in other time zones?",
    answer:
      "I am based in Ukraine and work remotely with clients worldwide, including teams in Europe and North America. I keep overlapping hours for calls and usually reply to messages within a day.",
  },
];
