/** What search engines read. Each page targets its own phrase, listed first in the keywords. */
export interface Seo {
  /** Also the main heading on the page. Up to 43 characters, because the business name is added after it. */
  title: string;
  /** Between 110 and 155 characters. */
  description: string;
  keywords: string[];
}

/** A spoke: one kind of app we build. Its page at /<industry>/<slug> links back to its industry. */
export interface Project {
  slug: string;
  name: string;
  seo: Seo;
  summary: string;
  /** What goes wrong without this app. */
  problem: string;
  /** How it works, in order. */
  steps: string[];
  /** How it works with the other apps for the same industry. */
  support: string;
  features: string[];
}

/** An extra section on a hub page. */
export interface Section {
  heading: string;
  text: string;
  /** Shows the points as numbered steps instead of bullets. */
  numbered?: boolean;
  /** Each point can start with a bold lead, which can link to one of this hub's apps by slug. */
  points?: { lead?: string; app?: string; text: string }[];
}

/** A hub: an industry we serve. Its page at /<slug> links to all of its apps. */
export interface Service {
  slug: string;
  name: string;
  seo: Seo;
  /** Who the apps are for, used in section headings: "More for retailers". */
  audience: string;
  summary: string;
  /** Path inside the public folder. Use a 16:9 picture, such as 1280 x 720. */
  image: string;
  /** Set to true to list it under "Other" in the menu and on the home page. */
  other?: boolean;
  intro: string;
  /** How the apps for this industry work together. */
  together: string;
  /** Fuller content, shown between the apps and the questions. */
  sections?: Section[];
  questions: { question: string; answer: string }[];
  projects: Project[];
}

export const SERVICES: Service[] = [
  {
    slug: 'retail',
    name: 'Retail',
    seo: {
      title: 'Custom retail inventory management software',
      description:
        'Custom retail inventory management software for US stores. Keep stock, orders, and returns in sync across every location and your website.',
      keywords: [
        'custom retail inventory management software',
        'inventory management software for small business',
        'retail software development',
      ],
    },
    audience: 'retailers',
    image: 'images/retail.svg',
    summary: 'Keep stock, orders, and returns in step without retyping them between systems.',
    intro:
      'Many stores run on several systems that do not talk to each other: a till, a website, a warehouse sheet, and an inbox. Someone fills the gaps by copying numbers between them. We build apps that do that copying for you, so the stock count is right and orders go out on time.',
    together:
      'Each sale lowers the stock count, each return raises it again, and both show up against the original order. You can start with the one that costs you the most time and add the others later.',
    questions: [
      {
        question: 'Will it work with the store software I already use?',
        answer:
          'Usually, if that software has a way to connect to other tools. We check this before we quote.',
      },
      {
        question: 'Do I need all three apps?',
        answer:
          'No. Each one works by itself. Most of the benefit of adding a second comes from sharing the same stock and order data.',
      },
      {
        question: 'Can it cover both my shop and my website?',
        answer: 'Yes. Stock and orders from both can be kept in one place.',
      },
    ],
    projects: [
      {
        slug: 'inventory-tracking',
        name: 'Inventory tracking',
        seo: {
          title: 'Multi-store inventory tracking software',
          description:
            'One live stock count across your stores, warehouse, and website, with low-stock alerts and barcode scanning. Custom built for US retailers.',
          keywords: [
            'multi-store inventory tracking software',
            'retail inventory management software',
            'inventory sync for stores and website',
          ],
        },
        summary: 'See what is in stock at every location, and reorder before you run out.',
        problem:
          'A stock count that is updated by hand is out of date as soon as something sells. The result is orders you cannot fill and money tied up in items that are not moving.',
        steps: [
          'Connect your sales channels and count what you have now.',
          'Each sale, delivery, and return updates the count.',
          'You get an alert when an item needs reordering.',
        ],
        support:
          'Order automation uses these counts to confirm what can ship, and returns handling adds items back.',
        features: [
          'One stock count shared by your store, warehouse, and website',
          'Low-stock alerts at levels you choose',
          'Barcode scanning from a phone',
        ],
      },
      {
        slug: 'order-automation',
        name: 'Order automation',
        seo: {
          title: 'Multichannel order management software',
          description:
            'Bring orders from every sales channel into one list, with stock checks, shipping labels, and customer updates handled for you. Built for US retailers.',
          keywords: [
            'multichannel order management software',
            'order automation software',
            'retail order processing',
          ],
        },
        summary: 'Move each order from checkout to shipping without copying details by hand.',
        problem:
          'Copying an order from your website into a shipping tool takes a few minutes and invites mistakes. At busy times, those minutes become late deliveries.',
        steps: [
          'Orders from every channel arrive in one list.',
          'The app checks stock and prepares the packing slip and label.',
          'The customer gets an update when the order ships.',
        ],
        support:
          'It relies on inventory tracking for accurate stock, and passes order details to returns handling when something comes back.',
        features: [
          'Orders from every sales channel in one list',
          'Packing slips and shipping labels created for you',
          'Status updates sent to customers automatically',
        ],
      },
      {
        slug: 'returns-handling',
        name: 'Returns handling',
        seo: {
          title: 'Returns management software for retailers',
          description:
            'Let customers start returns online, apply your rules automatically, and put items back in stock on arrival. Custom built for US retailers.',
          keywords: [
            'returns management software',
            'online returns portal',
            'retail returns tracking',
          ],
        },
        summary:
          'Let customers start a return online and put the item back in stock when it arrives.',
        problem:
          'Returns that arrive by email are easy to lose. The customer waits, the refund is late, and the item sits in a corner when it could be sold again.',
        steps: [
          'The customer picks the item and reason on an online form.',
          'The app applies your rules and sends return instructions.',
          'Your team checks the item in, and the refund and stock count follow.',
        ],
        support:
          'Returned items go straight back into inventory tracking, and each return stays linked to its original order.',
        features: [
          'An online return form that applies your return rules',
          'A clear status for each return, from request to refund',
          'Stock counts updated when items are checked in',
        ],
      },
    ],
  },
  {
    slug: 'finance',
    name: 'Finance',
    seo: {
      title: 'Custom accounting workflow software',
      description:
        'Custom accounting workflow software for US firms. Onboard clients, collect documents, and track every job without chasing people by email.',
      keywords: [
        'custom accounting workflow software',
        'accounting practice management software',
        'client portal for accountants',
      ],
    },
    audience: 'accountants and advisors',
    image: 'images/finance.svg',
    summary: 'Collect documents and onboard clients without long email threads.',
    intro:
      'Accountants and advisors lose hours to chasing: a missing form, an unsigned page, a figure someone has to look up. We build apps that ask clients for what you need, show who is waiting on whom, and bring your numbers into one view.',
    together:
      'Onboarding tells the client what is needed, document collection gathers it, and dashboards show where every client stands. Information entered once is used by all three.',
    sections: [
      {
        heading: 'What custom accounting workflow software does',
        text: 'It follows your firm’s own process, from a new client’s first form to the finished job, and shows everyone what happens next.',
        points: [
          {
            lead: 'Client onboarding',
            app: 'client-onboarding',
            text: 'collects engagement details, forms, and approvals from one link.',
          },
          {
            lead: 'Document collection',
            app: 'document-collection',
            text: 'asks for what is missing and files it under the right client.',
          },
          {
            lead: 'Dashboards',
            app: 'reporting-dashboards',
            text: 'show which jobs are on track, late, or waiting on a client.',
          },
          {
            lead: 'Job tracking',
            text: 'gives each return, monthly close, or review an owner and a due date.',
          },
        ],
      },
      {
        heading: 'Ready-made or custom?',
        text: 'Many firms do well with a ready-made practice management tool. It costs less up front and you can start this week. Custom software is worth a look when:',
        points: [
          { text: 'You pay for several tools and staff still copy data between them.' },
          {
            text: 'Your process is part of what clients pay for, and a standard tool would force you to change it.',
          },
          {
            text: 'You need one step that no tool handles well, such as a special intake or review process.',
          },
          { text: 'You want to keep the tools you have and join them together.' },
        ],
      },
      {
        heading: 'Tools it can connect to',
        text: 'The aim is to stop typing the same thing twice. What is possible depends on what each product allows, so we check that first. Common requests include:',
        points: [
          { lead: 'Accounting:', text: 'QuickBooks Online and Xero.' },
          { lead: 'Files:', text: 'Google Drive, OneDrive, SharePoint, and Dropbox.' },
          { lead: 'Email and calendar:', text: 'Microsoft 365 and Google Workspace.' },
          { lead: 'Signatures and payments:', text: 'Docusign and Stripe.' },
        ],
      },
      {
        heading: 'Keeping client data safe',
        text: 'US tax and accounting firms handle Social Security numbers, bank details, and tax records. The FTC Safeguards Rule generally applies to tax preparers, and the IRS reminds them to keep a written information security plan. Software is one part of that plan. Points to settle before any work starts:',
        points: [
          { lead: 'Access:', text: 'who can see each client, and how they sign in.' },
          { lead: 'Storage:', text: 'where files are kept, and how they are encrypted.' },
          { lead: 'Records:', text: 'what is logged, and how long it is kept.' },
          { lead: 'Suppliers:', text: 'which outside services touch client data.' },
        ],
      },
      {
        heading: 'What affects the cost',
        text: 'Two firms can ask for the same app and need very different work. These make the biggest difference:',
        points: [
          {
            lead: 'Number of steps:',
            text: 'one intake form is far less work than a full process with reviews.',
          },
          { lead: 'Connections:', text: 'each outside tool adds setup and testing.' },
          {
            lead: 'Moving old data:',
            text: 'clean records are quick to bring in, and messy ones are not.',
          },
          {
            lead: 'Who uses it:',
            text: 'a tool for five staff is simpler than a portal for every client.',
          },
        ],
      },
      {
        heading: 'How a project works',
        numbered: true,
        text: 'Starting with one problem keeps the risk low and shows early whether custom software is right for you.',
        points: [
          {
            lead: 'Talk it through.',
            text: 'You show us how the work is done today and where it gets stuck.',
          },
          {
            lead: 'Agree the first version.',
            text: 'We write down what it will do, what it will not do, and what it will cost.',
          },
          {
            lead: 'Build and review.',
            text: 'You try working versions along the way and tell us what to change.',
          },
          {
            lead: 'Launch with a small group.',
            text: 'A few staff or clients use it before everyone else does.',
          },
          { lead: 'Improve.', text: 'Real use shows what to add next.' },
        ],
      },
    ],
    questions: [
      {
        question: 'What is accounting workflow software?',
        answer:
          'It is software that moves client work through set steps, such as intake, preparation, review, and delivery, and shows who is responsible for each one.',
      },
      {
        question: 'Do we have to replace the tools we use now?',
        answer:
          'No. A custom app can sit between your current tools and pass information from one to the next, if those tools allow it.',
      },
      {
        question: 'Is it worth it for a small firm?',
        answer:
          'Sometimes. If a ready-made tool covers most of what you need, start there. Custom work pays off when one repeated task costs your team hours every week.',
      },
      {
        question: 'How do you handle security and compliance?',
        answer:
          'We agree on access, storage, and record-keeping requirements with you before any work starts, and your compliance adviser should review them.',
      },
      {
        question: 'Can clients use it without training?',
        answer:
          'That is the aim. Clients see one step at a time and only what they still need to do.',
      },
      {
        question: 'Can it connect to the systems we have now?',
        answer: 'Usually, if they offer a way to connect. We confirm this before we quote.',
      },
    ],
    projects: [
      {
        slug: 'client-onboarding',
        name: 'Client onboarding',
        seo: {
          title: 'Client onboarding software for accountants',
          description:
            'Guide new clients through forms and checks from one link, and see what is done, late, or waiting. Custom built for US accountants and advisors.',
          keywords: [
            'client onboarding software for accountants',
            'client onboarding for financial advisors',
            'accounting client intake',
          ],
        },
        summary: 'Guide each new client through your forms and checks, step by step.',
        problem:
          'New clients form their first opinion of your firm while filling in your forms. Long emails and repeated requests slow them down and keep your team chasing.',
        steps: [
          'You choose the steps each type of client must complete.',
          'The client works through them from one link, at their own pace.',
          'Your team sees what is done, what is late, and what needs review.',
        ],
        support:
          'Files requested along the way land in document collection, and progress shows on your reporting dashboards.',
        features: [
          'One link where clients complete every step',
          'Progress tracking for clients and for your team',
          'Reminders when a step is waiting on someone',
        ],
      },
      {
        slug: 'document-collection',
        name: 'Document collection',
        seo: {
          title: 'Client document collection for accountants',
          description:
            'Send clients a checklist, collect files from any device, and send reminders until nothing is missing. Custom built for US accountants and advisors.',
          keywords: [
            'client document collection for accountants',
            'tax document collection software',
            'secure client file requests',
          ],
        },
        summary: 'Request, receive, and organize client documents in one place.',
        problem:
          'Client files arrive in emails, texts, and paper copies. Finding the latest version takes time, and it is hard to tell what is still missing.',
        steps: [
          'Send the client a checklist of what you need.',
          'They upload each file, and it is filed under the right name.',
          'Reminders go out until the checklist is complete.',
        ],
        support:
          'It supplies the files that client onboarding asks for, and shows gaps on your reporting dashboards.',
        features: [
          'A checklist of what each client still owes you',
          'Uploads from a phone or computer',
          'Files sorted by client and document type',
        ],
      },
      {
        slug: 'reporting-dashboards',
        name: 'Reporting dashboards',
        seo: {
          title: 'KPI dashboards for accounting firms',
          description:
            'See the numbers your firm runs on in one dashboard, drawn from the systems you already use. Custom built for US accountants and advisors.',
          keywords: [
            'KPI dashboards for accounting firms',
            'accounting firm reporting',
            'financial advisor dashboard',
          ],
        },
        summary: 'See the numbers your firm runs on without waiting for a manual report.',
        problem:
          'If a report takes a day to put together, it is already old when people read it. Different versions of the same number also lead to long meetings.',
        steps: [
          'We agree on the numbers that matter and where each one comes from.',
          'The app collects them on a schedule.',
          'Each person sees the view that fits their role.',
        ],
        support:
          'It brings together progress from client onboarding and document collection, so you can see where each client stands.',
        features: [
          'Figures brought together from your existing systems',
          'Views for partners, managers, and clients',
          'Exports for meetings and records',
        ],
      },
    ],
  },
  {
    slug: 'marketing',
    name: 'Marketing',
    seo: {
      title: 'Custom marketing agency software',
      description:
        'Custom marketing agency software for US teams. Track leads, send client reports, and get content approved in one place instead of five tools.',
      keywords: [
        'custom marketing agency software',
        'agency management software',
        'client portal for agencies',
      ],
    },
    audience: 'marketing agencies',
    image: 'images/marketing.svg',
    summary: 'Give your team one place to follow leads and report results to clients.',
    intro:
      'Agencies often do the work in one tool, track it in another, and report on it in a third. We build apps that join those steps, so your team spends its time on client work and not on copying data.',
    together:
      'Content brings in leads, lead tracking shows which ones became customers, and client reports show the result. With all three connected, you can see which piece of work led to which customer.',
    questions: [
      {
        question: 'Can it pull data from our ad and email tools?',
        answer:
          'Usually, if those tools offer a way to connect. We check each one before we quote.',
      },
      {
        question: 'Can reports carry our clients’ branding?',
        answer:
          'Yes. Reports can use your agency branding, or a separate template, logo, and colors for each client.',
      },
      {
        question: 'Is a custom app better than a ready-made tool?',
        answer:
          'Not always. If a ready-made tool covers what you need, it will cost less. Custom work pays off when you need to join several tools or follow a process of your own.',
      },
    ],
    projects: [
      {
        slug: 'lead-tracking',
        name: 'Lead tracking',
        seo: {
          title: 'Lead tracking software for agencies',
          description:
            'See where every lead came from, who owns it, and what happens next, with follow-up reminders. Custom built for US marketing agencies.',
          keywords: [
            'lead tracking software for agencies',
            'marketing lead source tracking',
            'agency lead management',
          ],
        },
        summary: 'Know where every lead came from, who owns it, and what happens next.',
        problem:
          'Leads arrive from forms, ads, calls, and email. When nobody owns a lead, nobody follows up, and you cannot tell which campaign paid off.',
        steps: [
          'New leads are added to one list with their source.',
          'Each lead gets an owner and a next step.',
          'You see which sources turn into customers.',
        ],
        support:
          'It shows which content brings in customers, and gives client reporting the results that matter most.',
        features: [
          'Leads from forms, ads, and email in one list',
          'Follow-up reminders for the person responsible',
          'A view of which sources bring in customers',
        ],
      },
      {
        slug: 'client-reporting',
        name: 'Client reporting',
        seo: {
          title: 'White label client reporting for agencies',
          description:
            'Turn campaign results into client reports with your own branding, sent on a schedule. Custom reporting software for US marketing agencies.',
          keywords: [
            'white label client reporting',
            'marketing agency reporting software',
            'automated client reports',
          ],
        },
        summary: 'Send clear campaign reports without rebuilding a spreadsheet every month.',
        problem:
          'Monthly reports often mean a day of exports, copied charts, and checked totals, repeated for every client.',
        steps: [
          'Connect the tools that hold your campaign results.',
          'Choose a template for each client.',
          'Review the finished report, then send it or schedule it.',
        ],
        support:
          'It uses results from lead tracking and shows clients which content was published and how it performed.',
        features: [
          'Results pulled in from the tools you already use',
          'Report templates with your branding or each client’s',
          'Reports sent on a schedule you set',
        ],
      },
      {
        slug: 'content-workflows',
        name: 'Content workflows',
        seo: {
          title: 'Content approval software for agencies',
          description:
            'Plan, review, and approve client content in one place, with every draft and comment kept together. Custom built for US marketing agencies.',
          keywords: [
            'content approval software for agencies',
            'client content approval',
            'agency content calendar',
          ],
        },
        summary:
          'Take content from idea to published without losing track of versions or approvals.',
        problem:
          'Drafts move between documents, chats, and inboxes. Feedback gets missed, and an old version goes live.',
        steps: [
          'Plan each piece on a shared calendar.',
          'Writers, editors, and clients comment on the same draft.',
          'Approved work is marked ready to publish, with its history kept.',
        ],
        support:
          'Published pieces can be linked to lead tracking, and included in client reporting.',
        features: [
          'A shared calendar of what is due and when',
          'Review and approval steps for your team and clients',
          'Every draft and comment kept with the piece',
        ],
      },
    ],
  },
  {
    slug: 'cleaning',
    name: 'Cleaning',
    seo: {
      title: 'Custom cleaning business software',
      description:
        'Custom cleaning business software for US companies: booking, crew scheduling, quotes, and invoices that follow each job through to payment.',
      keywords: [
        'custom cleaning business software',
        'maid service software',
        'janitorial software',
      ],
    },
    other: true,
    audience: 'cleaning companies',
    image: 'images/cleaning.svg',
    summary: 'Book jobs, schedule crews, and send invoices from one place.',
    intro:
      'A cleaning company runs on timing: the right crew, at the right address, with the right notes. When bookings, schedules, and invoices live in different places, details get lost. We build apps that carry each job from request to payment.',
    together:
      'A booking becomes a job on the schedule, and a finished job becomes an invoice. The address, price, and notes are entered once and follow the job all the way through.',
    questions: [
      {
        question: 'Is a custom app right for a small cleaning company?',
        answer:
          'Often not at first. Ready-made tools cost little and cover the basics. Custom work makes sense when you have several crews or sites, or need to connect tools you already use.',
      },
      {
        question: 'Can crews use it on their own phones?',
        answer: 'Yes. It can run in the phone browser, so there is nothing to install.',
      },
      {
        question: 'Can it handle commercial contracts?',
        answer:
          'Yes. It can be built around several sites, repeat visits, and one monthly invoice.',
      },
    ],
    projects: [
      {
        slug: 'online-booking',
        name: 'Online booking',
        seo: {
          title: 'Online booking for cleaning businesses',
          description:
            'Let customers see a price, pick an open time, and book a cleaning at any hour. Custom booking software for US cleaning businesses.',
          keywords: [
            'online booking for cleaning businesses',
            'house cleaning booking software',
            'instant cleaning quote calculator',
          ],
        },
        summary: 'Let customers choose a service and a time without calling the office.',
        problem:
          'Customers often look for a cleaner in the evening, when nobody is there to answer the phone. If they cannot book, they try the next company.',
        steps: [
          'The customer enters the property size, service, and address.',
          'They see a price and the times that are open.',
          'The booking is confirmed and added to your calendar.',
        ],
        support:
          'Each booking goes to crew scheduling, and its price carries through to quotes and invoices.',
        features: [
          'Prices based on home size, service type, and extras',
          'Open times that match when your crews are free',
          'One-time and repeat bookings',
        ],
      },
      {
        slug: 'crew-scheduling',
        name: 'Crew scheduling',
        seo: {
          title: 'Janitorial scheduling software',
          description:
            'Assign jobs, plan the day, and tell crews about changes right away, with notes and checklists on their phones. Custom built for US cleaning companies.',
          keywords: [
            'janitorial scheduling software',
            'cleaning crew scheduling',
            'commercial cleaning staff scheduling',
          ],
        },
        summary: 'Assign jobs, plan the day, and tell crews about changes right away.',
        problem:
          'One sick day or a late cancellation can upset the whole schedule. Sorting it out by text message leaves someone at the wrong address.',
        steps: [
          'Jobs appear on a calendar, ready to assign.',
          'Crews see their route, notes, and checklist on their phones.',
          'Changes reach the right people as soon as you make them.',
        ],
        support:
          'It takes jobs from online booking, and tells quotes and invoices when the work is done.',
        features: [
          'A calendar of jobs by crew and by day',
          'Addresses, notes, and checklists on each crew member’s phone',
          'Alerts when a job is moved or canceled',
        ],
      },
      {
        slug: 'quotes-and-invoices',
        name: 'Quotes and invoices',
        seo: {
          title: 'Cleaning quote and invoice software',
          description:
            'Send cleaning quotes from your own rates and turn finished jobs into invoices with online payment. Custom built for US cleaning companies.',
          keywords: [
            'cleaning quote software',
            'cleaning invoice software',
            'janitorial estimating software',
          ],
        },
        summary: 'Send a quote quickly, then turn the finished job into an invoice.',
        problem:
          'A slow quote can lose the job, and a forgotten invoice means working for free. Both are common when paperwork waits until the evening.',
        steps: [
          'Build a quote from your own rates and send it.',
          'The customer accepts online, and the job is created.',
          'When the job is done, the invoice goes out with a payment link.',
        ],
        support:
          'Accepted quotes become jobs in crew scheduling, and prices match what customers see in online booking.',
        features: [
          'Quote templates with your own rates',
          'Invoices created when a job is marked done',
          'Online payment and overdue reminders',
        ],
      },
    ],
  },
  {
    slug: 'clinics',
    name: 'Clinics',
    seo: {
      title: 'Custom patient scheduling software',
      description:
        'Custom patient scheduling software for US medical and dental clinics, with online intake forms and reminders that cut front-desk phone time.',
      keywords: [
        'custom patient scheduling software',
        'medical scheduling software',
        'dental scheduling software',
      ],
    },
    other: true,
    audience: 'medical and dental clinics',
    image: 'images/clinics.svg',
    summary: 'Cut front-desk phone time with booking and intake that patients complete online.',
    intro:
      'Front-desk staff spend much of the day on the phone: booking, rescheduling, and asking for the same details again. We build apps that let patients do those steps online, so staff can focus on the people in the room.',
    together:
      'A booking sends the right intake form, and reminders go out until the patient confirms. Staff see one list of who is coming, who has finished their forms, and who still needs a call.',
    questions: [
      {
        question: 'What about patient privacy?',
        answer:
          'In the US, apps that handle patient information for a clinic usually need to meet HIPAA rules. We agree on the requirements, hosting, and vendor agreements with you before any patient data is used.',
      },
      {
        question: 'Can it connect to our patient records system?',
        answer: 'It depends on the system. We check what it allows before we quote.',
      },
      {
        question: 'What about patients who prefer to call?',
        answer:
          'Staff can enter bookings and forms for them, so everyone ends up on the same list.',
      },
    ],
    projects: [
      {
        slug: 'patient-booking',
        name: 'Patient booking',
        seo: {
          title: 'Online appointment booking for clinics',
          description:
            'Let patients book, reschedule, or cancel online by provider, location, and visit type. Custom built for US medical and dental clinics.',
          keywords: [
            'online appointment booking for clinics',
            'patient self-scheduling',
            'book doctor appointments online',
          ],
        },
        summary: 'Let patients find and book an open appointment at any hour.',
        problem:
          'Phones are busiest when staff are busiest. Patients who cannot get through may put off the visit or go elsewhere.',
        steps: [
          'The patient picks a visit type, provider, and location.',
          'They choose from the times that are really open.',
          'The appointment is confirmed and staff see it at once.',
        ],
        support: 'A new booking sends the right intake forms and starts the appointment reminders.',
        features: [
          'Open times by provider, location, and visit type',
          'Rescheduling and canceling without a phone call',
          'A waitlist to help fill canceled slots',
        ],
      },
      {
        slug: 'intake-forms',
        name: 'Intake forms',
        seo: {
          title: 'Online patient intake forms for clinics',
          description:
            'Patients fill in their forms on a phone before the visit, and staff see what is missing. Custom intake forms for US medical and dental clinics.',
          keywords: [
            'online patient intake forms',
            'digital patient intake',
            'new patient forms online',
          ],
        },
        summary: 'Collect patient details before the visit instead of on a clipboard.',
        problem:
          'Paper forms mean patients arrive early, staff retype the answers, and unclear handwriting causes mistakes.',
        steps: [
          'The patient gets a link to the forms for their visit type.',
          'They fill them in at home, on a phone or computer.',
          'Staff review the answers and see anything that is missing.',
        ],
        support:
          'Forms are sent after a patient booking, and appointment reminders can nudge patients who have not finished.',
        features: [
          'Forms patients can finish on their phone',
          'Different questions for each visit type',
          'Missing answers flagged before the appointment',
        ],
      },
      {
        slug: 'appointment-reminders',
        name: 'Appointment reminders',
        seo: {
          title: 'Patient appointment reminder software',
          description:
            'Text and email reminders that patients can confirm, reschedule, or cancel in one tap. Custom built for US medical and dental clinics.',
          keywords: [
            'patient appointment reminder software',
            'appointment reminder texts for clinics',
            'reduce patient no-shows',
          ],
        },
        summary: 'Remind patients at the right time and let them confirm in one tap.',
        problem:
          'An empty slot cannot be sold later. Calling every patient to confirm takes time that the front desk does not have.',
        steps: [
          'You choose when reminders go out.',
          'The patient confirms, reschedules, or cancels from the message.',
          'Staff see who has not replied and can call only them.',
        ],
        support:
          'A canceled slot opens up again in patient booking, and reminders can include a link to unfinished intake forms.',
        features: [
          'Text and email reminders on a schedule you choose',
          'Confirm, reschedule, or cancel from the message',
          'A daily list of patients who have not confirmed',
        ],
      },
    ],
  },
];

export const MAIN_SERVICES = SERVICES.filter((service) => !service.other);
export const OTHER_SERVICES = SERVICES.filter((service) => service.other);
