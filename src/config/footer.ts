export interface FooterLink {
    key: string;
    href: string;
  }
  
  export interface FooterSection {
    key: "platform" | "explore" | "company" | "legal";
    links: readonly FooterLink[];
  }
  
  export const footerSections: readonly FooterSection[] = [
    {
      key: "platform",
      links: [
        {
          key: "solutions",
          href: "/solutions",
        },
        {
          key: "careerPaths",
          href: "/career-paths",
        },
        {
          key: "tools",
          href: "/tools",
        },
        {
          key: "consultation",
          href: "/consultation",
        },
      ],
    },
    {
      key: "explore",
      links: [
        {
          key: "resources",
          href: "/resources",
        },
        {
          key: "companies",
          href: "/companies",
        },
        {
          key: "universities",
          href: "/universities",
        },
        {
          key: "cities",
          href: "/cities",
        },
        {
          key: "industries",
          href: "/industries",
        },
      ],
    },
    {
      key: "company",
      links: [
        {
          key: "about",
          href: "/about",
        },
        {
          key: "contact",
          href: "/contact",
        },
        {
          key: "accessibility",
          href: "/accessibility",
        },
      ],
    },
    {
      key: "legal",
      links: [
        {
          key: "privacy",
          href: "/privacy",
        },
        {
          key: "terms",
          href: "/terms",
        },
      ],
    },
  ] as const;