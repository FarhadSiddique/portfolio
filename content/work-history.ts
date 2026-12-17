export type Role = {
  title: string;
  period: string;
  bullets: string[];
};

export type Job = {
  company: string;
  period: string;
  location: string;
  roles: Role[];
};

export const workHistory: Job[] = [
  {
    company: "Capital One",
    period: "May 2022 – Present",
    location: "Toronto, ON · Hybrid",
    roles: [
      {
        title: "Senior Product Manager, Mobile Adoption & Engagement Lead",
        period: "Feb 2026 – Present",
        bullets: [
          "Replaced vanity engagement metrics with an outcome-connected framework that quantified the true revenue impact of mobile engagement, securing senior leadership alignment on a multi-year strategy targeting 3x platform value growth.",
          "Delivered an in-house tracking technology management solution to bring all customer-facing digital platforms into compliance with emerging privacy regulations.",
          "Leveraged Claude Code (Slack, Snowflake, Jira, Confluence, Figma) to accelerate the full product lifecycle; pioneered company-wide AI adoption through team training and custom tools, more than doubling actionable output year over year.",
          "Currently building an in-house mobile app feedback feature to capture real-time insights and shorten discovery cycles, projected to reduce product iteration time by ~30%.",
        ],
      },
      {
        title: "Senior Product Manager - Payment Plans & Payment Infrastructure",
        period: "Jan 2024 – Feb 2026",
        bullets: [
          "Owned end-to-end roadmap for Payment Plans product and launched mobile feature with proactive marketing campaign, supporting customers in financial hardship and increasing reach by 37% and enrollments by 20%.",
          "Led two payment infrastructure integrations - Interac Real-Time Payment enabling +2% customer spend, and Pre-Authorized Debit Payments integrated with Payment Plans expected to reduce credit losses by $2M.",
          "Built in-house SMS system, optimizing the contact funnel to deliver $400K in annual savings and 22% improvement in reach.",
          "Launched AI QA agent workflow to screen customer calls and validate intent impacts, reducing QA validation time by 90%+.",
          "Presented multi-quarter roadmap and investment trade-offs to senior leadership, securing alignment on infrastructure priorities across engineering, risk, and finance stakeholders.",
        ],
      },
      {
        title: "Process/Product Manager - Customer Decisioning & Digital Channels",
        period: "May 2022 – Dec 2023",
        bullets: [
          "Owned customer segmentation system for Capital One Canada's Collections and Recoveries team, driving targeting strategies across all interaction channels and customer journey touchpoints.",
          "Redesigned segmentation logic for vendor optimization, delivering $1.7M in cost savings.",
          "Launched and scaled digital communications portfolio (Email, SMS, Push), increasing penetration by 21% and driving a 4% increase in payments.",
          "Maintained regulatory compliance standards for segmentation systems, delivering a Satisfactory audit outcome in 2023.",
        ],
      },
    ],
  },
  {
    company: "Cirkle",
    period: "Jan 2021 – Oct 2021",
    location: "Toronto, ON",
    roles: [
      {
        title: "Co-Founder & Product/Design Lead",
        period: "Jan 2021 – Oct 2021",
        bullets: [
          "Co-founded mobile app startup; built full-stack app (React JS + AWS) published on the Google Play Store.",
          "Researched root causes of student dropout in higher education; performed 200+ user studies using HCI principles to refine the app interface.",
          "Worked with software developers setting timelines and feature goals in tandem with investor satisfaction.",
          "Designed front-end and contributed to backend development with React JS and AWS cloud integration.",
        ],
      },
    ],
  },
  {
    company: "Adyct",
    period: "Apr 2018 – Sep 2018",
    location: "Toronto, ON",
    roles: [
      {
        title: "Co-Founder",
        period: "Apr 2018 – Sep 2018",
        bullets: [
          "Co-founded retail advertising startup in the UofT Entrepreneurship Hatchery with a team of four.",
          "Designed an online marketplace and IoT device enabling retail stores to display cross-promotional ads on each other's screens.",
          "Conducted field research with 60+ downtown Toronto stores to validate market demand and business model with investors and mentors.",
        ],
      },
    ],
  },
  {
    company: "University of Toronto – University College",
    period: "Aug 2019 – Apr 2022",
    location: "Toronto, ON",
    roles: [
      {
        title: "Head Residence Don",
        period: "Sep 2021 – Apr 2022",
        bullets: [
          "Led a team of 6 Residence Advisors across planning, team meetings, and crisis management in residence.",
          "Planned and executed training sessions and coordinated monthly on-call shifts for a team of 23.",
          "Provided guidance to Residence Advisors on student support, event planning, and conflict resolution.",
        ],
      },
      {
        title: "Residence Don",
        period: "May 2020 – Aug 2021",
        bullets: [
          "Served as para-counselor and first point of support for students in residence.",
          "Facilitated monthly meetings and ran educational programs for social, academic, and leadership development.",
        ],
      },
      {
        title: "Program Don",
        period: "Aug 2019 – May 2020",
        bullets: [
          "Planned and executed a daylong student leadership conference with 100+ participants.",
          "Organized events with 200+ student participation during orientation.",
          "Created year-round educational events for 700+ students to foster an inclusive residential community.",
        ],
      },
    ],
  },
];