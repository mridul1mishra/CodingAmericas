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
  /** What the app might show, with made-up details. */
  slip: Slip;
  /** What goes wrong without this app. */
  problem: string;
  /** How it works, in order. */
  steps: string[];
  /** How it works with the other apps for the same industry. */
  support: string;
  features: string[];
  /** A small working example, shown instead of the picture. */
  demo?: { kind: 'shift-board' | 'booking'; heading: string };
  /** Fuller content, shown below the steps. */
  sections?: Section[];
  questions?: Question[];
  /** Pages one level deeper, in the order a customer needs them. */
  guides?: Guide[];
}

/** A page at /<industry>/<app>/<slug> that covers several use cases for that app. */
export interface Guide {
  slug: string;
  name: string;
  seo: Seo;
  summary: string;
  /** A file in the public folder for the reader to keep. */
  download?: { file: string; label: string; note: string };
  sections: Section[];
  questions: Question[];
  /** Where the reader should go next. The link is a path on this site. */
  next: { heading: string; text: string; link: string; label: string };
}

/** A made-up example of what an app holds. See components/slip. */
export interface Slip {
  title: string;
  rows: [string, string][];
  status: string;
  /** Shows the status in yellow, because someone needs to act. */
  attention?: boolean;
}

export interface Question {
  question: string;
  answer: string;
}

/** An extra section on a hub or app page. */
export interface Section {
  heading: string;
  /** Guides only: lists this section on the app page under this short name, and links to it. */
  useCase?: { id: string; name: string };
  text: string;
  /** Lets the reader tick the points, and answers depending on whether any are ticked. */
  checklist?: { none: string; some: string };
  /** Shows the points as numbered steps instead of bullets. */
  numbered?: boolean;
  /** The first column names each row. */
  table?: { caption: string; columns: string[]; rows: string[][] };
  /** Each point can start with a bold lead, which can link to a page under this hub by its slug. */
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
  /** A small working example, shown below the intro. */
  demo?: { kind: 'price-list'; heading: string; text: string };
  /** How the apps for this industry work together. */
  together: string;
  /** Fuller content, shown between the apps and the questions. */
  sections?: Section[];
  questions: Question[];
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
      'Many stores run on several systems that do not talk to each other: a register, a website, a warehouse sheet, and an inbox. Someone fills the gaps by copying numbers between them. We build apps that do that copying for you, so the stock count is right and orders go out on time.',
    demo: {
      kind: 'price-list',
      heading: 'Your supplier just sent a new price list',
      text: 'Every supplier uses its own names, and one missed increase can cost you money for months. Here the list is already matched to your products, and only the prices that need a decision are left. Try it:',
    },
    together:
      'Each sale lowers the stock count, each return raises it again, and both show up against the original order. You can start with the one that costs you the most time and add the others later.',
    sections: [
      {
        heading: 'Where ready-made retail systems stop',
        text: 'Selling, taking payment, and counting simple stock are solved problems. You do not need custom software for them. These are the jobs that often still end up in a spreadsheet:',
        points: [
          {
            lead: 'Supplier price lists:',
            text: 'every supplier sends a different file, with its own names and codes, and someone has to match them by hand.',
          },
          {
            lead: 'Cases and single items:',
            text: 'you buy by the case, sell one at a time, and need the count to be right for both.',
          },
          {
            lead: 'Kits and gift sets:',
            text: 'selling one set should take every item inside it out of stock.',
          },
          {
            lead: 'Selling in several places:',
            text: 'the last one sells in the store and on the website within the same minute.',
          },
          {
            lead: 'Special orders:',
            text: 'a deposit, a supplier order, and a customer waiting for a call, kept in three different places.',
          },
          {
            lead: 'Moving stock between stores:',
            text: 'boxes that have left one store but not reached the next are easy to lose.',
          },
        ],
      },
      {
        heading: 'One store or several? The problems change',
        text: 'A system that suits one store can become extra work with three. This is what usually changes as you grow:',
        table: {
          caption: 'How retail work changes from one store to several',
          columns: ['', 'One store', 'Several stores and a website'],
          rows: [
            [
              'Stock count',
              'One number, and you can check the shelf',
              'A number for each place, plus stock on the way',
            ],
            [
              'Reordering',
              'Order when it looks low',
              'Move stock between stores before buying more',
            ],
            ['Prices', 'Change one label', 'Change registers, labels, and the website together'],
            ['Returns', 'Back on the same shelf', 'Bought online, returned in a store'],
            ['Reports', 'You know how the day went', 'You need the same figures from every store'],
          ],
        },
      },
      {
        heading: 'Ready-made or custom?',
        text: 'Most stores should start with a ready-made system, and many never need more. Custom software is for the work your staff do around it.',
        checklist: {
          none: 'Nothing checked? Your ready-made system is probably enough, and it will cost you less.',
          some: 'Your staff may be filling gaps that software could fill. Custom software is worth a conversation.',
        },
        points: [
          { text: 'Someone copies supplier prices or orders into your system by hand.' },
          { text: 'The stock number on screen is often wrong, so staff walk over to check.' },
          { text: 'You sell in more than one place and have sold something you did not have.' },
          {
            text: 'An important part of the business runs on a spreadsheet only one person understands.',
          },
        ],
      },
      {
        heading: 'How to start without stopping the store',
        text: 'You do not need to replace your register. A first project can sit beside what you already use:',
        numbered: true,
        points: [
          {
            lead: 'Pick one painful job.',
            text: 'Choose the one that takes the most hours or causes the most mistakes.',
          },
          {
            lead: 'Test it with real files.',
            text: 'Use last month’s price lists or orders, and compare the results with what staff did by hand.',
          },
          {
            lead: 'Run both for a short time.',
            text: 'Keep the old way going until the new numbers match.',
          },
          {
            lead: 'Then connect more.',
            text: 'Add the next supplier, store, or job once the first one works.',
          },
        ],
      },
      {
        heading: 'What affects the cost',
        text: 'These make the biggest difference to a retail project:',
        points: [
          {
            lead: 'Your current system:',
            text: 'some store systems share data easily, and others do not. We check this first.',
          },
          { lead: 'Number of suppliers:', text: 'each file layout needs its own matching rules.' },
          {
            lead: 'How fast stock must update:',
            text: 'once a night is much simpler than within seconds.',
          },
          {
            lead: 'Your product list:',
            text: 'missing barcodes and duplicate products have to be cleaned up before anything else.',
          },
        ],
      },
    ],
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
        question: 'We use Shopify, Square, or another store system. Why would we need this?',
        answer:
          'You may not. Keep the system you have for selling. Custom software makes sense beside it, for a job it cannot do, such as reading supplier price lists or tracking stock in cases and single items.',
      },
      {
        question: 'What happens to the stock numbers we have now?',
        answer:
          'They can usually be loaded from your current system or a spreadsheet. Plan a stock count at the same time, so you start with numbers you trust.',
      },
      {
        question: 'Can it cover both my store and my website?',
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
        slip: {
          title: 'Blue mug, 12 oz',
          rows: [
            ['Main Street', '3 left'],
            ['Warehouse', '60'],
            ['Website', '63 to sell'],
          ],
          status: 'Low at Main Street: move 12',
          attention: true,
        },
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
        slip: {
          title: 'Order 2081',
          rows: [
            ['Items', '2 blue mugs'],
            ['Paid', '$38'],
            ['Ships from', 'Warehouse'],
          ],
          status: 'Label printed, customer told',
        },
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
        slip: {
          title: 'Return for order 2081',
          rows: [
            ['Item', '1 blue mug'],
            ['Reason', 'Wrong color'],
            ['Refund', '$19'],
          ],
          status: 'Refund sent, back in stock',
        },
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
        slip: {
          title: 'New client: Lee Bakery',
          rows: [
            ['Service', 'Bookkeeping'],
            ['Engagement letter', 'Signed'],
            ['Bank details', 'Missing'],
          ],
          status: 'Waiting on the client',
          attention: true,
        },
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
        slip: {
          title: 'Lee Bakery, tax documents',
          rows: [
            ['Bank statements', '12 of 12'],
            ['Payroll reports', '4 of 4'],
            ['Receipts', 'Not received'],
          ],
          status: 'Reminder goes out Friday',
        },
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
        slip: {
          title: 'All clients, this week',
          rows: [
            ['On track', '41'],
            ['Waiting on client', '6'],
            ['Late', '3'],
          ],
          status: '3 need attention',
          attention: true,
        },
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
        slip: {
          title: 'New lead: Harbor Gym',
          rows: [
            ['Came from', 'Spring guide'],
            ['Owner', 'Maya'],
            ['Next step', 'Call on Tuesday'],
          ],
          status: 'Follow up due today',
          attention: true,
        },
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
        slip: {
          title: 'Monthly report: Harbor Gym',
          rows: [
            ['Leads', '38'],
            ['Customers', '11'],
            ['Best source', 'Spring guide'],
          ],
          status: 'Ready to send',
        },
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
        slip: {
          title: 'Spring guide',
          rows: [
            ['Draft', 'Version 3'],
            ['Editor', 'Approved'],
            ['Client', 'Not yet'],
          ],
          status: 'Waiting for client approval',
          attention: true,
        },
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
    sections: [
      {
        heading: 'Homes or offices? The work is different',
        text: 'Most cleaning software is made for one or the other. If you do both, this is where it usually stops fitting:',
        table: {
          caption: 'How house cleaning and commercial cleaning differ',
          columns: ['', 'House cleaning', 'Commercial cleaning'],
          rows: [
            [
              'Booking',
              'The customer sees a price and books online',
              'A site visit, then a written quote',
            ],
            [
              'Schedule',
              'Several homes a day, with frequent changes',
              'The same buildings every week, often at night',
            ],
            [
              'Instructions',
              'Keys, pets, and products to avoid',
              'Alarm steps, badges, and a checklist for each area',
            ],
            ['Invoice', 'Paid after each visit', 'One invoice a month for each contract'],
            [
              'Proof',
              'Photos when something was already broken',
              'Check-ins and inspection reports',
            ],
          ],
        },
      },
      {
        heading: 'Ready-made or custom?',
        text: 'Plenty of good ready-made tools exist for cleaning companies, and most small teams should start with one. Custom software is for the parts they do not cover.',
        checklist: {
          none: 'Nothing checked? A ready-made tool is probably enough, and it will cost you less.',
          some: 'You may have outgrown ready-made tools. Custom software is worth a conversation.',
        },
        points: [
          { text: 'You book, schedule, and invoice in three separate tools.' },
          { text: 'You clean homes and commercial buildings, and no single tool suits both.' },
          {
            text: 'Your prices follow your own rules, such as by room, by building, or by contract.',
          },
          { text: 'You pay for a large tool but use only a small part of it.' },
        ],
      },
      {
        heading: 'Start with one app, not three',
        text: 'You do not have to replace everything at once. Starting small costs less and shows early whether custom software is right for you.',
        numbered: true,
        points: [
          {
            lead: 'Pick the biggest headache.',
            text: 'Missed bookings, last-minute schedule changes, or late invoices.',
          },
          {
            lead: 'Try it with one crew.',
            text: 'The others carry on as they do now, so nothing stops if it needs changes.',
          },
          {
            lead: 'Connect the next step.',
            text: 'Once it works, link it to the tools you already have, or build the next app.',
          },
        ],
      },
    ],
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
          title: 'Cleaning business booking software',
          description:
            'Custom cleaning business booking software for US companies. Customers see a price, pick an open time, and book at any hour, without a phone call.',
          keywords: [
            'cleaning business booking software',
            'house cleaning booking software',
            'maid service booking software',
            'cleaning booking system',
          ],
        },
        summary: 'Let customers choose a service and a time without calling the office.',
        slip: {
          title: 'Thursday, 7 PM',
          rows: [
            ['Job', 'Office, 4,000 sq ft'],
            ['Address', '12 Example Street'],
            ['Price', '$180'],
          ],
          status: 'Booked online at 9:42 PM',
        },
        demo: { kind: 'booking', heading: 'It is 9:42 PM, and nobody answers the phone' },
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
        sections: [
          {
            heading: 'Ready-made or custom?',
            text: 'If your prices are simple, start with a ready-made booking tool. Many are made for home services, and you can have one running this week. Custom software is worth a look when booking has to follow your own rules.',
            checklist: {
              none: 'Nothing checked? A ready-made booking tool is probably enough, and it will cost you less.',
              some: 'A ready-made form may send you bookings you still have to fix by hand. Custom software is worth a conversation.',
            },
            points: [
              { text: 'Your price depends on things a standard form does not ask about.' },
              { text: 'You can only offer a time if the right crew is free and close enough.' },
              { text: 'Homes and offices need different questions, and sometimes a visit first.' },
              { text: 'Someone copies each online booking into another calendar or tool.' },
            ],
          },
          {
            heading: 'What affects the cost',
            text: 'These make the biggest difference to a booking project:',
            points: [
              {
                lead: 'Price rules:',
                text: 'a price for each home size is simple, and a price for each room, extra, and area is not.',
              },
              {
                lead: 'Open times:',
                text: 'fixed time slots are simple. Checking crews, job length, and travel takes more work.',
              },
              {
                lead: 'Payments:',
                text: 'deposits, saved cards, and refunds each need their own rules.',
              },
              {
                lead: 'Connections:',
                text: 'every calendar, payment, or accounting tool adds setup and testing.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'What is cleaning business booking software?',
            answer:
              'It is software that lets customers describe the job, see a price, and choose an open time by themselves. The booking then appears on your calendar with the details your crew needs.',
          },
          {
            question: 'Can we add it to the website we already have?',
            answer:
              'Usually, yes. Booking can open from a button on your current site, so you do not need a new website.',
          },
          {
            question: 'Do customers have to create an account?',
            answer:
              'No. A first booking should need only their details. An account is useful later, for repeat customers who want to see or change visits.',
          },
          {
            question: 'Can it take a deposit?',
            answer:
              'Yes, through a payment provider such as Stripe or Square. The provider holds the card details, so your business does not store them.',
          },
        ],
        guides: [
          {
            slug: 'how-to-price-house-cleaning',
            name: 'Before the booking: set your prices',
            seo: {
              title: 'How to price house cleaning services',
              description:
                'How to price house cleaning for your business: hourly, flat rate, or by size, with a worked example, repeat visits, and showing prices online.',
              keywords: [
                'how to price house cleaning',
                'house cleaning pricing chart',
                'cleaning quote calculator',
                'cleaning estimate calculator',
              ],
            },
            summary:
              'Work out prices that cover your costs, then show them to customers without a phone call.',
            sections: [
              {
                heading: 'Three ways to charge',
                useCase: { id: 'ways-to-charge', name: 'Hourly, flat rate, or by size' },
                text: 'There is no single right way. Many owners start by the hour and move to flat rates once they know how long jobs take.',
                table: {
                  caption: 'Ways to price house cleaning, compared',
                  columns: ['Method', 'Works well when', 'Watch out for'],
                  rows: [
                    [
                      'By the hour',
                      'The job is hard to predict, such as a first visit',
                      'Customers worry about slow work, and fast crews earn you less',
                    ],
                    [
                      'Flat rate',
                      'You know how long that kind of home takes',
                      'A cluttered home can wipe out the profit',
                    ],
                    [
                      'By size or room',
                      'Customers book online and want a price at once',
                      'Two homes of the same size can need very different work',
                    ],
                  ],
                },
              },
              {
                heading: 'Work out your own price',
                useCase: { id: 'worked-example', name: 'A worked example' },
                numbered: true,
                text: 'Prices differ a lot between areas, so start from your own costs and not from a competitor. These numbers are only an example:',
                points: [
                  {
                    lead: 'Estimate the work.',
                    text: 'Say a home takes 3 staff hours. That is one person for three hours, or three people for one.',
                  },
                  {
                    lead: 'Add what the work costs you.',
                    text: 'If an hour costs $25 with wages, payroll taxes, and insurance, that is $75.',
                  },
                  {
                    lead: 'Add supplies and travel.',
                    text: 'With $15 for this visit, the total is $90.',
                  },
                  {
                    lead: 'Leave room for everything else.',
                    text: 'To keep 40% for office costs and profit, divide $90 by 0.6. The price is $150.',
                  },
                ],
              },
              {
                heading: 'What should change the price',
                useCase: {
                  id: 'what-changes-the-price',
                  name: 'Extras, pets, and other things that change the price',
                },
                text: 'Ask about these before you give a number. They are also the questions your booking form needs:',
                points: [
                  {
                    lead: 'Bathrooms and kitchens:',
                    text: 'they take longer than bedrooms, so count them separately.',
                  },
                  {
                    lead: 'Condition:',
                    text: 'ask when the home was last cleaned by a professional.',
                  },
                  {
                    lead: 'Extras:',
                    text: 'ovens, refrigerators, inside windows, and laundry each need a price.',
                  },
                  { lead: 'Pets:', text: 'hair adds time, and some staff may have allergies.' },
                  {
                    lead: 'Distance:',
                    text: 'a far address costs you travel time, even for a small job.',
                  },
                  {
                    lead: 'Stairs and parking:',
                    text: 'carrying equipment up three floors is part of the job.',
                  },
                ],
              },
              {
                heading: 'First visits and deep cleans',
                useCase: { id: 'first-visits', name: 'First visits, deep cleans, and move-outs' },
                text: 'A first visit nearly always takes longer, because you are catching up on months of dirt. Charge more for it, or make a deep clean the required first visit. Say why on the booking page. Customers accept a higher first price more easily when they can see the regular price beside it.',
              },
              {
                heading: 'Discounts for repeat visits',
                useCase: {
                  id: 'repeat-discounts',
                  name: 'Discounts for weekly and monthly customers',
                },
                text: 'Weekly homes are quicker to clean and easier to plan, so a lower price can still earn more. Two things to decide first:',
                points: [
                  {
                    lead: 'How much you save.',
                    text: 'Compare how long the home takes weekly and monthly. Your discount should be smaller than the difference.',
                  },
                  {
                    lead: 'What happens if they stop.',
                    text: 'Some customers book weekly for the price, then cancel after one visit. Decide whether the first visit is charged at the full rate.',
                  },
                ],
              },
              {
                heading: 'Should you show prices online?',
                useCase: { id: 'prices-online', name: 'Showing a price on your website' },
                text: 'For standard homes, usually yes. People who see a price can decide at night, when your phone is off. Choose how exact to be:',
                points: [
                  {
                    lead: 'An exact price',
                    text: 'suits apartments and regular homes, where jobs are similar.',
                  },
                  {
                    lead: 'A range',
                    text: 'suits deep cleans and large homes. Confirm the final price before the visit.',
                  },
                  {
                    lead: 'No price',
                    text: 'suits offices and cleanup after construction. Offer a visit instead.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Is it better to charge by the hour or a flat rate?',
                answer:
                  'A flat rate is easier for customers to accept and rewards a fast crew. By the hour is safer when you cannot tell how long a job will take. Many businesses use both.',
              },
              {
                question: 'How often should I check my prices?',
                answer:
                  'At least once a year, and whenever wages, insurance, or fuel go up. Compare the time you planned with the time jobs really took.',
              },
              {
                question: 'Can software work out the price for me?',
                answer:
                  'Yes, once you have set the rules. It can ask the questions, add the extras, and show the same price your office would give.',
              },
            ],
            next: {
              heading: 'Next: what happens after they book',
              text: 'A booking only counts if the visit goes ahead. See what to ask, when to remind people, and a cancellation policy you can copy.',
              link: '/cleaning/online-booking/cancellation-policy-and-reminders',
              label: 'See what to do after the booking',
            },
          },
          {
            slug: 'cancellation-policy-and-reminders',
            name: 'After the booking: keep the visit',
            seo: {
              title: 'Cleaning cancellation policy and reminders',
              description:
                'A cleaning service cancellation policy you can copy, plus what to ask new clients, when to send reminders, and how to handle deposits and lockouts.',
              keywords: [
                'cleaning service cancellation policy',
                'house cleaning cancellation policy',
                'cleaning client intake form',
                'cleaning appointment reminder',
              ],
            },
            summary:
              'Get the right details, cut last-minute cancellations, and turn a first visit into a regular one.',
            sections: [
              {
                heading: 'What to ask when someone books',
                useCase: { id: 'what-to-ask', name: 'What to ask a new client' },
                text: 'Ask only what the crew needs. Every extra question loses a few customers, so leave the rest for later:',
                points: [
                  { lead: 'Getting in:', text: 'who will be home, or how the crew gets a key.' },
                  { lead: 'The home:', text: 'bedrooms, bathrooms, pets, and parking.' },
                  { lead: 'Priorities:', text: 'what matters most if time runs short.' },
                  {
                    lead: 'Things to avoid:',
                    text: 'allergies, delicate surfaces, and rooms to leave alone.',
                  },
                  {
                    lead: 'Contact:',
                    text: 'a mobile number for the day, and whether you may send texts.',
                  },
                  {
                    lead: 'Not on the form:',
                    text: 'alarm codes. Collect them separately, and limit who can see them.',
                  },
                ],
              },
              {
                heading: 'When to send reminders',
                useCase: { id: 'reminders', name: 'Confirmations and reminders' },
                numbered: true,
                text: 'Most missed visits are forgotten, not canceled. Four short messages are usually enough:',
                points: [
                  {
                    lead: 'Right away.',
                    text: 'Confirm the date, price, and address, with a link to change it.',
                  },
                  {
                    lead: 'Two days before.',
                    text: 'Early enough to fill the gap if they need to move the visit.',
                  },
                  { lead: 'On the day.', text: 'Say when the crew will arrive and who is coming.' },
                  { lead: 'Afterward.', text: 'Ask how it went, and offer the next visit.' },
                ],
              },
              {
                heading: 'A cancellation policy you can copy',
                useCase: { id: 'cancellation-policy', name: 'A cancellation policy you can copy' },
                text: 'Change the words in brackets to suit your business. Keep it short, show it before people book, and have a lawyer check it if you plan to charge fees.',
                points: [
                  {
                    lead: 'Changing a visit',
                    text: '“You can move or cancel your visit free of charge until [24 hours] before it starts.”',
                  },
                  {
                    lead: 'Late cancellation',
                    text: '“If you cancel later than that, we charge [$50], because the crew’s time was kept for you.”',
                  },
                  {
                    lead: 'If we cannot get in',
                    text: '“If nobody lets us in within [15 minutes] and we cannot reach you, we treat the visit as a late cancellation.”',
                  },
                  {
                    lead: 'If we cancel',
                    text: '“If we have to cancel, we offer you the next open time or a full refund.”',
                  },
                ],
              },
              {
                heading: 'Deposits and saved cards',
                useCase: { id: 'deposits', name: 'Deposits and cards on file' },
                text: 'A policy only works if you can collect the fee. A saved card does that without an awkward phone call. Some ground rules:',
                points: [
                  {
                    lead: 'Say it first.',
                    text: 'Show what you will charge and when, before the customer enters a card.',
                  },
                  {
                    lead: 'Never store card numbers.',
                    text: 'Let a payment provider, such as Stripe or Square, hold them.',
                  },
                  {
                    lead: 'Ask for deposits where the risk is high.',
                    text: 'Move-outs and deep cleans take a crew’s whole day.',
                  },
                  {
                    lead: 'Be fair.',
                    text: 'Waive the first late fee for a good customer. Keeping them is worth more.',
                  },
                ],
              },
              {
                heading: 'Let customers change visits themselves',
                useCase: { id: 'changes', name: 'Letting customers reschedule' },
                text: 'People who find it hard to move a visit often just cancel it. A link in each reminder lets them choose another open time. Set a cutoff, such as 24 hours before, after which they have to call. The crew’s schedule should update at the same moment, so nobody drives to an empty house.',
              },
              {
                heading: 'Turning one visit into many',
                useCase: { id: 'repeat-customers', name: 'Turning first visits into regular ones' },
                text: 'The best time to offer regular visits is the day after a good clean. Send the price for weekly, every two weeks, and monthly, and let them choose a day with one tap. Keep the same cleaner where you can, because trust is a big reason people stay.',
              },
            ],
            questions: [
              {
                question: 'How much should a late cancellation fee be?',
                answer:
                  'There is no standard amount. Some businesses charge a fixed fee, and others part of the visit price. It should cover the crew’s lost time without feeling like a punishment.',
              },
              {
                question: 'Do I need permission to text customers?',
                answer:
                  'For automated texts in the US, generally yes. Ask when they book, and include a way to stop. Check the rules with a lawyer if you also send offers by text.',
              },
              {
                question: 'Do I need a written service agreement?',
                answer:
                  'It helps for regular customers. Cover the work, price, access, damage, cancellations, and how either side can end it. Have a lawyer in your state check it.',
              },
            ],
            next: {
              heading: 'Next step: tell us how customers book today',
              text: 'Send us how you price jobs and how many bookings you take in a week. We will tell you if a ready-made tool would do the job.',
              link: '/contact',
              label: 'Tell us about your project',
            },
          },
        ],
      },
      {
        slug: 'crew-scheduling',
        name: 'Crew scheduling',
        seo: {
          title: 'Janitorial scheduling software',
          description:
            'Custom janitorial scheduling software for US cleaning companies. Plan crews across sites, cover sick calls, and send job notes to every phone.',
          keywords: [
            'janitorial scheduling software',
            'commercial cleaning scheduling software',
            'cleaning business scheduling software',
          ],
        },
        summary: 'Assign jobs, plan the day, and tell crews about changes right away.',
        demo: { kind: 'shift-board', heading: 'One sick call, and the night falls apart' },
        slip: {
          title: 'Thursday, 7 PM',
          rows: [
            ['Crew', 'Rosa and Ken'],
            ['Address', '12 Example Street'],
            ['Notes', 'Use the side door'],
          ],
          status: 'Crew has it on their phones',
        },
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
        sections: [
          {
            heading: 'Ready-made or custom?',
            text: 'Start with a ready-made tool if you run a few crews with simple, repeating jobs. It costs little and you can try it this week. Custom software is worth a look when a ready-made tool no longer fits how you work.',
            checklist: {
              none: 'Nothing checked? A ready-made tool is probably enough, and it will cost you less.',
              some: 'A ready-made tool may leave you with extra work. Custom software is worth a conversation.',
            },
            points: [
              {
                text: 'You manage many sites, and each contract has its own rules, hours, or reports.',
              },
              {
                text: 'Your office copies hours from the schedule into payroll or invoices by hand.',
              },
              {
                text: 'Clients ask for proof of service in a format your current tool cannot produce.',
              },
              { text: 'You like the tools you have and need them to share information.' },
            ],
          },
          {
            heading: 'What affects the cost',
            text: 'These make the biggest difference to a scheduling project:',
            points: [
              {
                lead: 'Scheduling rules:',
                text: 'a shared calendar is simple, and automatic shift matching is not.',
              },
              {
                lead: 'Time tracking:',
                text: 'checking in by phone or location adds work and needs clear rules for staff privacy.',
              },
              {
                lead: 'Connections:',
                text: 'each payroll or accounting link adds setup and testing.',
              },
              {
                lead: 'Languages:',
                text: 'crews may need the app in Spanish or other languages as well as English.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'What is janitorial scheduling software?',
            answer:
              'It is software that plans which cleaners work at which buildings and when. It usually covers repeat visits, shift changes, site instructions, and a record of the work done.',
          },
          {
            question: 'Can cleaners use it without installing an app?',
            answer: 'Yes. It can run in a phone browser, so cleaners open a link and sign in.',
          },
          {
            question: 'Can it connect to the tools we already use?',
            answer:
              'Often, yes. Common requests include QuickBooks, Gusto, and Google Calendar. We check what each one allows before we quote.',
          },
          {
            question: 'Can we move over from a spreadsheet?',
            answer:
              'Yes. Your sites, staff, and repeat visits can usually be loaded from the spreadsheet, so nobody types them in again.',
          },
        ],
        guides: [
          {
            slug: 'planning-cleaning-schedules',
            name: 'Planning work across buildings',
            seo: {
              title: 'Janitorial cleaning schedules and planning',
              description:
                'Plan janitorial cleaning schedules across many buildings: repeat visits, one-time jobs, daytime cleaners, and staff hours. Free template included.',
              keywords: [
                'janitorial cleaning schedule',
                'janitorial schedule template',
                'commercial cleaning schedule template',
                'office cleaning schedule template',
              ],
            },
            summary:
              'Decide what gets cleaned, how often, and who does it, for one building or fifty.',
            download: {
              file: 'janitorial-schedule-template.csv',
              label: 'Download the schedule template',
              note: 'Free, with no sign-up. It opens in Excel and Google Sheets.',
            },
            sections: [
              {
                heading: 'Repeat visits',
                useCase: {
                  id: 'repeat-visits',
                  name: 'Repeat nightly, weekly, and monthly visits',
                },
                text: 'Most janitorial work repeats, but not all at the same pace. Set how often each task is done, so weekly and monthly jobs are not forgotten. This example is for an office building. Your contract decides the final list.',
                table: {
                  caption: 'Janitorial tasks by area and how often to do them',
                  columns: ['Area', 'Every visit', 'Weekly', 'Monthly'],
                  rows: [
                    [
                      'Restrooms',
                      'Clean and disinfect toilets, sinks, and handles; refill supplies; mop',
                      'Wipe partitions and walls',
                      'Descale fixtures; clean vents',
                    ],
                    [
                      'Entrance and lobby',
                      'Vacuum mats; clean door glass; mop',
                      'Dust furniture and ledges',
                      'Clean light fixtures',
                    ],
                    [
                      'Offices',
                      'Empty trash; vacuum walkways',
                      'Dust desks and sills; vacuum fully',
                      'Clean blinds and baseboards',
                    ],
                    [
                      'Break room',
                      'Wipe counters and tables; clean sink; mop',
                      'Clean inside the microwave',
                      'Clean inside the refrigerator',
                    ],
                    [
                      'Halls and stairs',
                      'Spot clean spills; remove trash',
                      'Vacuum or mop fully; wipe rails',
                      'Dust high areas',
                    ],
                  ],
                },
              },
              {
                heading: 'Many buildings in one plan',
                useCase: { id: 'many-buildings', name: 'Many buildings and several crews' },
                text: 'A schedule for each building hides problems between them. Looking at every building together shows:',
                points: [
                  { lead: 'Clashes:', text: 'one cleaner booked in two places at once.' },
                  {
                    lead: 'Travel:',
                    text: 'buildings that are close together, so one crew can cover them in one trip.',
                  },
                  {
                    lead: 'Gaps:',
                    text: 'a visit with nobody assigned, while there is still time to fix it.',
                  },
                  {
                    lead: 'Holidays:',
                    text: 'which clients are closed, and which still expect a visit.',
                  },
                ],
              },
              {
                heading: 'One-time and seasonal jobs',
                useCase: {
                  id: 'one-time-jobs',
                  name: 'One-time jobs, such as floors, carpets, and windows',
                },
                text: 'Floor waxing, carpet cleaning, and windows do not fit the nightly routine. They need their own place in the plan:',
                points: [
                  {
                    lead: 'Time:',
                    text: 'more hours than a normal visit, and often a weekend so floors can dry.',
                  },
                  {
                    lead: 'Equipment:',
                    text: 'a floor machine or lift that only one crew can use at a time.',
                  },
                  {
                    lead: 'Price:',
                    text: 'work outside the contract should reach the invoice as an extra.',
                  },
                  {
                    lead: 'Reminders:',
                    text: 'a job due every six months is easy to miss, and easy to sell again.',
                  },
                ],
              },
              {
                heading: 'The right people for each building',
                useCase: {
                  id: 'right-people',
                  name: 'Matching trained or cleared staff to a building',
                },
                text: 'Some buildings cannot take just anyone who is free. Record what each site requires, and what each cleaner has:',
                points: [
                  {
                    lead: 'Clearance:',
                    text: 'background checks or badges for schools, banks, and secure offices.',
                  },
                  { lead: 'Training:', text: 'medical areas, chemicals, or floor machines.' },
                  {
                    lead: 'Expiration dates:',
                    text: 'a warning before a badge or certificate runs out.',
                  },
                  {
                    lead: 'Client requests:',
                    text: 'the cleaner they like, and anyone they asked you not to send.',
                  },
                ],
              },
              {
                heading: 'Daytime cleaners',
                useCase: {
                  id: 'daytime-cleaners',
                  name: 'Daytime cleaners, also called day porters',
                },
                text: 'Day porters work while the building is open, so their day is a loop, not a list. Plan rounds of the restrooms, lobby, and break rooms at set times. Leave free time between rounds for spills and requests, and plan who covers lunch.',
              },
              {
                heading: 'How many staff hours does a building need?',
                useCase: { id: 'staff-hours', name: 'Working out staff hours' },
                text: 'Divide the cleaning area by how much one person can clean in an hour. This is sometimes called workloading. For example, if a building has 20,000 square feet and a cleaner covers 4,000 square feet an hour, a visit takes 5 staff hours. Two cleaners would need about two and a half hours.',
                points: [
                  {
                    lead: 'Use your own rate.',
                    text: 'The 4,000 here is only an example. Restrooms are much slower than open offices.',
                  },
                  {
                    lead: 'Add travel and setup.',
                    text: 'Parking, alarms, and filling carts take time on every visit.',
                  },
                  {
                    lead: 'Check it after two weeks.',
                    text: 'Compare the plan with the real hours, and fix the difference.',
                  },
                ],
              },
              {
                heading: 'Moving on from a spreadsheet',
                useCase: { id: 'from-a-spreadsheet', name: 'Moving on from Excel or paper' },
                text: 'A spreadsheet is fine for a few buildings and a steady team. You have probably outgrown it when:',
                points: [
                  { text: 'Cleaners work from an old copy, or ask which version is right.' },
                  { text: 'Two people are sent to one building, and nobody to another.' },
                  { text: 'Someone types the same hours again for payroll.' },
                ],
              },
            ],
            questions: [
              {
                question: 'What should a janitorial schedule include?',
                answer:
                  'The building, each area, the tasks, how often they are done, the expected time, the cleaner, and a backup. Keep access times and alarm instructions somewhere safer than a shared sheet.',
              },
              {
                question: 'How often should an office be cleaned?',
                answer:
                  'It depends on how many people use it. Restrooms and break rooms usually need attention every working day, while a quiet office may need only a few visits a week.',
              },
              {
                question: 'Is a schedule the same as a checklist?',
                answer:
                  'No. The schedule says who goes where and when. The checklist says what to do there. You need both, and each visit should link to its checklist.',
              },
            ],
            next: {
              heading: 'Next: what happens when the plan changes',
              text: 'A good plan still meets sick calls, no-shows, and last-minute requests. See how to handle them and show clients that the work was done.',
              link: '/cleaning/crew-scheduling/shift-coverage-and-time-tracking',
              label: 'See running shifts and proof of work',
            },
          },
          {
            slug: 'shift-coverage-and-time-tracking',
            name: 'Running shifts and proof of work',
            seo: {
              title: 'Janitorial shift coverage and time tracking',
              description:
                'Cover sick calls and no-shows, manage night shifts and overtime, track janitorial hours, inspect buildings, and give clients proof of the work.',
              keywords: [
                'janitorial time tracking',
                'janitorial time and attendance software',
                'janitorial inspection software',
                'cleaning shift coverage',
              ],
            },
            summary:
              'Keep every building covered when plans change, then show clients that the work was done.',
            sections: [
              {
                heading: 'When someone calls in sick',
                useCase: { id: 'sick-calls', name: 'Covering sick calls' },
                numbered: true,
                text: 'This is where a spreadsheet or group text breaks down. A good system turns it into a few quick steps:',
                points: [
                  {
                    lead: 'Mark the person as out.',
                    text: 'Every shift they were due to work is flagged at once.',
                  },
                  {
                    lead: 'See who can cover.',
                    text: 'The list shows who is free, trained for the site, and not close to overtime.',
                  },
                  {
                    lead: 'Send the offer.',
                    text: 'The first person to accept gets the shift, and the others are told it is filled.',
                  },
                  {
                    lead: 'Update the site.',
                    text: 'The new cleaner gets the address, access details, and checklist right away.',
                  },
                ],
              },
              {
                heading: 'When nobody shows up',
                useCase: { id: 'no-shows', name: 'Catching no-shows before the client does' },
                text: 'A no-show is worse than a sick call, because nobody tells you. The aim is to find out within minutes, not the next morning:',
                points: [
                  {
                    lead: 'Late alert:',
                    text: 'the supervisor gets a message if nobody has checked in, such as 15 minutes after the start.',
                  },
                  {
                    lead: 'Backup first:',
                    text: 'the alert shows the backup for that building and how to reach them.',
                  },
                  {
                    lead: 'A clear policy:',
                    text: 'write down how staff report an absence and what happens if they do not. Apply it the same way to everyone.',
                  },
                  {
                    lead: 'A record:',
                    text: 'dates and reasons in one place, so talks with staff are based on facts.',
                  },
                ],
              },
              {
                heading: 'Night shifts and overtime',
                useCase: { id: 'nights-and-overtime', name: 'Night shifts and overtime' },
                text: 'A shift from 10 p.m. to 6 a.m. belongs to two dates, and that is where simple tools make mistakes. Check that yours can handle:',
                points: [
                  {
                    lead: 'Shifts past midnight:',
                    text: 'one shift with one total, even at the end of a pay week.',
                  },
                  {
                    lead: 'Hours across buildings:',
                    text: 'three short jobs in one night still add up for the same person.',
                  },
                  {
                    lead: 'Early warnings:',
                    text: 'a flag before you assign the shift that causes overtime, not after payday.',
                  },
                  {
                    lead: 'State rules:',
                    text: 'some states, including California, also count overtime by the day. Confirm the rules with your payroll provider.',
                  },
                ],
              },
              {
                heading: 'Last-minute client requests',
                useCase: { id: 'client-requests', name: 'Last-minute client requests' },
                text: 'A client calls about a spill, or an event tomorrow. If the request stays in a text message, it can be missed or never billed. Put it on the schedule with a cleaner, a time, and a price if it is extra work. Then tell the client when it is done.',
              },
              {
                heading: 'Four ways to check in',
                useCase: { id: 'check-in', name: 'Knowing who is on site' },
                text: 'Cleaners often work alone and after hours, so the office needs a simple way to know that they arrived. Each method has a weak point:',
                table: {
                  caption: 'Ways for cleaners to check in, compared',
                  columns: ['Method', 'Works well when', 'Watch out for'],
                  rows: [
                    [
                      'Phone call from the site',
                      'The building has a landline and phone signal is poor',
                      'Fewer buildings have landlines now',
                    ],
                    [
                      'Code on the wall',
                      'You want proof without tracking location',
                      'A photo of the code can be shared, unless the code changes',
                    ],
                    [
                      'Phone location',
                      'Cleaners visit many buildings',
                      'Weak signal indoors, and privacy concerns',
                    ],
                    [
                      'Shared tablet or time clock',
                      'A crew works in one large building',
                      'It costs money for each site and can break',
                    ],
                  ],
                },
              },
              {
                heading: 'Tracking staff fairly',
                text: 'Time tracking works best when cleaners trust it. Before you start:',
                points: [
                  {
                    lead: 'Explain it.',
                    text: 'Tell staff what is recorded, when, and who can see it.',
                  },
                  {
                    lead: 'Record less.',
                    text: 'Check location at the start and end of a shift, not all night.',
                  },
                  {
                    lead: 'Be careful with fingerprints and face scans.',
                    text: 'Some states, including Illinois, have strict rules about them. Ask an employment lawyer first.',
                  },
                  {
                    lead: 'Allow corrections.',
                    text: 'Phones run out of battery. Let a supervisor fix a missed check-in and record the reason.',
                  },
                ],
              },
              {
                heading: 'Inspections that lead to a fix',
                useCase: { id: 'inspections', name: 'Inspections and quality checks' },
                numbered: true,
                text: 'An inspection is only useful if someone acts on it. A simple routine looks like this:',
                points: [
                  {
                    lead: 'Score each area.',
                    text: 'Use the same short list every time, so results can be compared.',
                  },
                  {
                    lead: 'Add a photo.',
                    text: 'A picture settles most disagreements about quality.',
                  },
                  {
                    lead: 'Send the problem to a person.',
                    text: 'Each issue gets an owner and a date, and goes on the next visit.',
                  },
                  {
                    lead: 'Look for patterns.',
                    text: 'One building that keeps slipping may need more hours, not a warning.',
                  },
                ],
              },
              {
                heading: 'From hours to payroll and invoices',
                useCase: {
                  id: 'payroll-and-reports',
                  name: 'Payroll, invoices, and client reports',
                },
                text: 'Once hours are recorded against each building, the office does not have to type them twice:',
                points: [
                  {
                    lead: 'Payroll:',
                    text: 'planned and actual hours side by side, so differences are checked before payday.',
                  },
                  {
                    lead: 'Job costs:',
                    text: 'labor hours for each contract, so you can see which ones lose money.',
                  },
                  {
                    lead: 'Client reports:',
                    text: 'visits, inspection scores, and fixes for the month, ready before the contract review.',
                  },
                  {
                    lead: 'Quotes and invoices',
                    app: 'quotes-and-invoices',
                    text: 'start from finished work, including any extra jobs the client asked for.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Can cleaners check in without a smartphone?',
                answer:
                  'Yes. They can call from a phone at the building, use a shared tablet, or have a supervisor check them in.',
              },
              {
                question: 'What if there is no signal inside the building?',
                answer:
                  'An app can be built to save the check-in on the phone and send it when the signal returns. Ask about this early, because it affects the design.',
              },
              {
                question: 'Can clients see inspections?',
                answer:
                  'If you want them to. A client view can show finished visits, scores, and fixes for their own buildings only.',
              },
              {
                question: 'Will it warn us about overtime?',
                answer:
                  'It can flag a shift that would take someone over a limit you set. Your payroll provider or adviser should confirm the rules that apply to your staff.',
              },
            ],

            next: {
              heading: 'Next step: tell us how you work today',
              text: 'Send us the number of buildings and cleaners you have, and the tools you use now. We will tell you if a ready-made tool would do the job.',
              link: '/contact',
              label: 'Tell us about your project',
            },
          },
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
        slip: {
          title: 'Invoice 1042',
          rows: [
            ['Job', 'Office, 4,000 sq ft'],
            ['Finished', 'Thursday, 9:10 PM'],
            ['Total', '$180'],
          ],
          status: 'Paid online',
        },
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
        slip: {
          title: 'Tuesday, 10:30 AM',
          rows: [
            ['Visit', 'Checkup, 30 minutes'],
            ['With', 'Dr. Patel'],
            ['Booked', 'Online, 8:15 PM'],
          ],
          status: 'Intake form sent',
        },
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
        slip: {
          title: 'Forms for Tuesday, 10:30 AM',
          rows: [
            ['Medical history', 'Done'],
            ['Insurance card', 'Photo received'],
            ['Consent', 'Signed'],
          ],
          status: 'Ready before arrival',
        },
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
        slip: {
          title: 'Reminder for Tuesday',
          rows: [
            ['First text', 'No reply'],
            ['Second text', 'No reply'],
            ['Visit', '10:30 AM'],
          ],
          status: 'Staff should call',
          attention: true,
        },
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
