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
  demo?: { kind: 'shift-board' | 'booking' | 'queue' | 'app-chooser'; heading: string };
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
  /** Set to true to list it under "Service businesses" on the home page. */
  other?: boolean;
  /** True for the technology hub, which is not an industry. */
  technology?: boolean;
  /** Replaces the headings written for industries. "offer" completes "… is one of the". */
  headings?: { intro: string; projects: string; offer: string; together: string };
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
          'Customers often look for a cleaner in the evening, when nobody is there to answer the phone. If they cannot book, they try the next company. Try it here instead:',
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
          'One sick day or a late cancellation can upset the whole schedule. Sorting it out by text message leaves someone at the wrong address. Try it here instead:',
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
  {
    slug: 'technology',
    name: 'Technology',
    seo: {
      title: 'Custom web application development',
      description:
        'Custom web application development for US businesses with .NET, Angular, React, and SQL, connected to your ERP or Salesforce and hosted in your cloud.',
      keywords: [
        'custom web application development',
        'azure development company',
        'aws application development',
      ],
    },
    technology: true,
    audience: 'technical teams',
    image: 'images/technology.svg',
    summary:
      'What we build with, how we choose it, and how it connects to the systems you already have.',
    headings: {
      intro: 'Why the technology matters',
      projects: 'What you can hire us for',
      offer: 'services we offer',
      together: 'Often combined with',
    },
    intro:
      'You should not have to care which language your software is written in. But you will live with the choice for years. It decides who can maintain the software, what it costs to run, and how easily it connects to everything else.',
    together:
      'Many projects combine several of these. For example, an old system is moved to modern .NET one piece at a time, while it stays connected to the ERP and Salesforce.',
    sections: [
      {
        heading: 'What we build with',
        text: 'These are the tools our team uses, and when each one makes sense:',
        table: {
          caption: 'The technology we use and when we choose it',
          columns: ['Part', 'What we use', 'When it makes sense'],
          rows: [
            [
              'Screens in a browser',
              'Angular or React',
              'Business apps with many screens, users, and roles',
            ],
            [
              'Phone apps',
              'Flutter, React Native, or native iOS and Android',
              'Work away from a desk, with a camera, or without a signal',
            ],
            ['Business rules', '.NET with C#', 'Software the company depends on every day'],
            ['Data', 'SQL databases', 'Orders, customers, money, and anything you report on'],
            [
              'Hosting',
              'AWS, Microsoft Azure, or Google Cloud',
              'Usually the one your company already pays for',
            ],
            [
              'Running at scale',
              'Containers on Azure Kubernetes Service (AKS)',
              'Systems with many parts, or sudden busy periods',
            ],
            [
              'Passing messages',
              'Message queues and Kafka',
              'Systems that must not lose data when one of them stops',
            ],
            [
              'Business systems',
              'Salesforce and ERP systems',
              'Sales, stock, and finance that have to agree',
            ],
          ],
        },
      },
      {
        heading: 'How we choose',
        text: 'The newest tool is rarely the right answer. We look at these first:',
        points: [
          {
            lead: 'What your team knows.',
            text: 'If you have developers, they should be able to take over the code.',
          },
          {
            lead: 'What you already pay for.',
            text: 'Adding to an existing cloud account is usually cheaper than starting a second one.',
          },
          {
            lead: 'What it has to connect to.',
            text: 'Your ERP or Salesforce often settles the question.',
          },
          {
            lead: 'The simplest thing that works.',
            text: 'Kafka and Kubernetes are powerful, and most small apps need neither.',
          },
        ],
      },
      {
        heading: 'Questions to ask any software company',
        text: 'Ask us these, and ask everyone else you are talking to:',
        points: [
          {
            lead: 'Who owns the code?',
            text: 'It should be in the contract, along with when it becomes yours.',
          },
          {
            lead: 'Where will it run?',
            text: 'An account in your company’s name is easier to keep if you change vendors.',
          },
          {
            lead: 'Who can see our data?',
            text: 'Ask for names or roles, which country they work in, and how access is removed.',
          },
          {
            lead: 'How is it tested?',
            text: 'Ask what happens before a change reaches your staff, and who checks it.',
          },
          {
            lead: 'What happens if it breaks at night?',
            text: 'Agree on support hours and response times before launch.',
          },
          {
            lead: 'How would another team take over?',
            text: 'A good answer mentions documents, access, and a handoff period.',
          },
        ],
      },
    ],
    questions: [
      {
        question: 'Do we have to choose the technology ourselves?',
        answer:
          'No. Tell us what you use today and what you want to change. We will recommend something and explain why in plain language.',
      },
      {
        question: 'Can you work with our own developers?',
        answer:
          'Yes. We can build one part while your team builds another, or take on work they do not have time for. We agree on who owns which part at the start.',
      },
      {
        question: 'Can you take over software that someone else built?',
        answer:
          'Often, yes. We look at the code, the database, and how it is released first. Then we tell you what we found before you commit to anything larger.',
      },
      {
        question: 'Do we need Kubernetes or Kafka?',
        answer:
          'Probably not for a single app with a few hundred users. They earn their cost when many systems or many teams depend on each other.',
      },
    ],
    projects: [
      {
        slug: 'angular-react-development',
        name: 'Web app development',
        seo: {
          title: 'Angular and React development services',
          description:
            'Angular and React development services for US businesses: customer portals, dashboards, and staff apps that are fast, clear, and work on any screen.',
          keywords: [
            'angular development company',
            'react development company',
            'angular development services',
            'react development services',
          ],
        },
        summary:
          'Portals, dashboards, and staff apps that run in any browser, with nothing to install.',
        slip: {
          title: 'Customer portal',
          rows: [
            ['Open orders', '4'],
            ['Unpaid invoices', '1, due Friday'],
            ['Last message', 'Answered'],
          ],
          status: 'Works on phone, tablet, and desktop',
        },
        problem:
          'Staff can put up with a slow, confusing screen, but they pay for it every day in extra clicks and mistakes. Customers do not put up with it. They call you instead, or leave.',
        steps: [
          'We watch how people do the job now, and sketch the main screens.',
          'You try a working version early, with your own examples.',
          'We finish the details: speed, small screens, and keyboard use.',
        ],
        support:
          'The screens usually sit on top of a .NET service, and the same service can feed a phone app.',
        features: [
          'Customer portals, dashboards, and staff tools',
          'Screens that fit phones, tablets, and desktops',
          'Different views for each kind of user',
        ],
        guides: [
          {
            slug: 'web-portal-development',
            name: 'Customer, partner, and staff portals',
            seo: {
              title: 'Web portal development services',
              description:
                'Web portal development for US businesses: customer, supplier, and staff portals. See what to put in the first version and how to keep data private.',
              keywords: [
                'web portal development services',
                'customer portal development',
                'client portal development',
                'b2b customer portal',
              ],
            },
            summary:
              'A private place to sign in, check things, and get things done without calling you.',
            sections: [
              {
                heading: 'A portal for customers',
                useCase: {
                  id: 'customers',
                  name: 'Customers who call to ask about orders and invoices',
                },
                text: 'Look at what people call and email about in a normal week. The first version should answer the top three or four:',
                points: [
                  {
                    lead: 'Where is my order?',
                    text: 'The same status your staff see, in words a customer understands.',
                  },
                  {
                    lead: 'Can you resend the invoice?',
                    text: 'Every invoice and payment, ready to download.',
                  },
                  {
                    lead: 'Can I order that again?',
                    text: 'Past orders with their own agreed prices, repeated in a few clicks.',
                  },
                  {
                    lead: 'Did you get my request?',
                    text: 'One place to ask, with a reply and a history, not a shared inbox.',
                  },
                ],
              },
              {
                heading: 'A portal for suppliers and partners',
                useCase: {
                  id: 'partners',
                  name: 'Suppliers, dealers, or contractors who send you files',
                },
                text: 'Partners often send the same information by email, in many formats. A portal lets them enter it once, in the form you need:',
                points: [
                  {
                    lead: 'Documents that expire:',
                    text: 'insurance, licenses, and tax forms, with a reminder before they run out.',
                  },
                  {
                    lead: 'Orders and confirmations:',
                    text: 'the partner accepts, changes a date, or asks a question in one place.',
                  },
                  {
                    lead: 'Prices and stock:',
                    text: 'dealers see what applies to them, and nothing else.',
                  },
                  {
                    lead: 'Payment status:',
                    text: 'fewer calls that ask when an invoice will be paid.',
                  },
                ],
              },
              {
                heading: 'A portal for your own staff',
                useCase: {
                  id: 'staff',
                  name: 'Staff who open five systems to answer one question',
                },
                text: 'A staff portal does not replace your other systems. It shows the useful parts of each on one screen:',
                points: [
                  {
                    lead: 'One search:',
                    text: 'type a customer name, and see orders, messages, and unpaid invoices together.',
                  },
                  {
                    lead: 'Requests and approvals:',
                    text: 'time off, purchases, and discounts, with a record of who agreed.',
                  },
                  {
                    lead: 'Lists that need action:',
                    text: 'what is late or stuck, not a page of charts.',
                  },
                ],
              },
              {
                heading: 'Who can see what',
                useCase: { id: 'access', name: 'Keeping each customer’s data private' },
                text: 'This is the part that must be right on the first day. Settle it before anyone designs a screen:',
                table: {
                  caption: 'Questions about access to settle before building a portal',
                  columns: ['Decide', 'Why it matters', 'A good starting point'],
                  rows: [
                    [
                      'Who invites people',
                      'Staff leave, and their access has to end',
                      'One contact at each customer manages their own people',
                    ],
                    [
                      'How they sign in',
                      'Passwords are shared and reused',
                      'A second step, such as a code from an app',
                    ],
                    [
                      'What each person sees',
                      'A buyer may not need to see every invoice',
                      'Two or three simple roles',
                    ],
                    [
                      'Where the check is made',
                      'Hiding a button does not protect the data behind it',
                      'The server checks every request',
                    ],
                    [
                      'What is recorded',
                      'You may need to show who opened a file',
                      'A log of sign-ins, downloads, and changes',
                    ],
                  ],
                },
              },
              {
                heading: 'Buy a portal, or build one?',
                useCase: {
                  id: 'buy-or-build',
                  name: 'Deciding between a ready-made portal and your own',
                },
                text: 'Your accounting, support, or sales system may already include a customer portal. Try that first. Then check what is true for you:',
                checklist: {
                  none: 'Nothing checked? Turn on the portal you already have, and see if people use it.',
                  some: 'These are good reasons to look at your own portal.',
                },
                points: [
                  { text: 'Customers need information from two or more of our systems.' },
                  { text: 'Our prices or approval rules differ for each customer.' },
                  { text: 'The ready-made portal charges for every user, and we have many.' },
                  { text: 'We tried a portal, and customers went back to calling.' },
                ],
              },
            ],
            questions: [
              {
                question: 'How do we get customers to use it?',
                answer:
                  'Put a link to the portal in the emails they already open, such as an invoice or an order update. Start with a few friendly customers, and fix what confuses them before you invite everyone.',
              },
              {
                question: 'Does it need to connect to our ERP?',
                answer:
                  'Usually, because that is where orders and invoices live. The portal can read from the ERP first, and send changes back in a later version.',
              },
              {
                question: 'Can it look like our website?',
                answer:
                  'Yes. It can use your logo, colors, and web address, so customers know they are in the right place.',
              },
            ],
            next: {
              heading: 'Next: connect it to the systems you have',
              text: 'A portal is only as good as the information in it. See how orders, stock, and invoices can be kept in step.',
              link: '/technology/erp-salesforce-integration',
              label: 'See ERP and Salesforce integration',
            },
          },
          {
            slug: 'angularjs-migration',
            name: 'Moving off AngularJS',
            seo: {
              title: 'AngularJS migration services',
              description:
                'Move an old AngularJS app to modern Angular or React one screen at a time. See how to check your version, compare the routes, and plan the work.',
              keywords: [
                'angularjs migration',
                'angularjs to angular migration',
                'angularjs to react migration',
                'angular migration services',
              ],
            },
            summary:
              'How to find out what you have, choose a route, and move without stopping the business.',
            sections: [
              {
                heading: 'Is it AngularJS or Angular?',
                useCase: { id: 'which-version', name: 'Finding out which version you have' },
                text: 'The names are nearly the same, but the products are not. Ask your developer for the version number:',
                table: {
                  caption: 'How to tell AngularJS from Angular by version number',
                  columns: ['Version', 'Name', 'What it means'],
                  rows: [
                    [
                      '1.x',
                      'AngularJS',
                      'Official support ended on December 31, 2021. Plan a move',
                    ],
                    [
                      '2 or later, but old',
                      'Angular',
                      'Upgrade one version at a time. This is not a rebuild',
                    ],
                    ['A current version', 'Angular', 'Keep up with the regular updates'],
                  ],
                },
              },
              {
                heading: 'What happens if you leave it',
                useCase: { id: 'risk', name: 'Deciding how urgent it is' },
                text: 'The app will not stop on a certain day. The risk grows slowly, and it depends on how the app is used:',
                points: [
                  {
                    lead: 'Security:',
                    text: 'new problems found in AngularJS do not get an official fix.',
                  },
                  {
                    lead: 'Audits:',
                    text: 'customers and insurers may ask about unsupported software, and want a plan.',
                  },
                  { lead: 'People:', text: 'fewer developers want to work on it every year.' },
                  {
                    lead: 'Most urgent:',
                    text: 'apps that anyone can reach on the internet, or that hold personal or payment data.',
                  },
                ],
              },
              {
                heading: 'Four routes, compared',
                useCase: { id: 'routes', name: 'Choosing between Angular, React, and a rewrite' },
                text: 'There is no single best route. It depends on the size of the app and the people who will look after it:',
                table: {
                  caption: 'Ways to move off AngularJS',
                  columns: ['Route', 'Good when', 'Watch out for'],
                  rows: [
                    [
                      'Angular, screen by screen',
                      'The app is large and in daily use',
                      'Both versions load together for a while, so pages are heavier',
                    ],
                    [
                      'React, screen by screen',
                      'Your developers already use React',
                      'You have to choose and connect more of the parts yourself',
                    ],
                    [
                      'A new app, switched on at once',
                      'The app is small, or much of it is unused',
                      'Nobody sees a benefit until the end',
                    ],
                    [
                      'Paid support for the old one',
                      'You need time, or the app will be retired soon',
                      'It is a yearly cost, and you still have to move one day',
                    ],
                  ],
                },
              },
              {
                heading: 'Moving while people keep working',
                numbered: true,
                useCase: { id: 'plan', name: 'Planning a move with no downtime' },
                text: 'Angular has an official tool that runs old and new code in the same app. A careful move looks like this:',
                points: [
                  {
                    lead: 'Write down what it does.',
                    text: 'Cover the important tasks with automatic tests, so you can prove nothing was lost.',
                  },
                  {
                    lead: 'Move one small screen.',
                    text: 'It shows the real speed of the work before you promise a date.',
                  },
                  {
                    lead: 'Move the busy screens.',
                    text: 'Release each one when it is ready. People keep one sign-in and one menu.',
                  },
                  {
                    lead: 'Remove the old code.',
                    text: 'The job is done only when AngularJS no longer loads.',
                  },
                ],
              },
              {
                heading: 'What makes it bigger or smaller',
                useCase: { id: 'size', name: 'Estimating the size of the job' },
                text: 'Collect these before you ask anyone for a price, and the answers will be easier to compare:',
                points: [
                  { lead: 'Screens:', text: 'how many there are, and how many people really use.' },
                  {
                    lead: 'Add-ons:',
                    text: 'grids, charts, and date pickers made for AngularJS each need a replacement.',
                  },
                  {
                    lead: 'Rules inside screens:',
                    text: 'prices or checks worked out in the browser may belong on the server.',
                  },
                  {
                    lead: 'Tests:',
                    text: 'an app without any needs more time for checking by hand.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Can you convert the code automatically?',
                answer:
                  'Only partly. Tools can help with simple, repeated changes. Screens still need to be rebuilt and checked by a person, because the two versions work in different ways.',
              },
              {
                question: 'Should we redesign it at the same time?',
                answer:
                  'Change a little, not everything. Fix the screens people complain about, and leave the rest familiar. A full redesign makes it harder to tell whether a difference is a mistake.',
              },
              {
                question: 'Does the server code have to change?',
                answer:
                  'Often not. If the screens already get their data from a service, the new screens can use the same one.',
              },
            ],
            next: {
              heading: 'Is the rest of the system old too?',
              text: 'If the server or database is also out of date, plan them together. See how to replace an old system one piece at a time.',
              link: '/technology/legacy-application-modernization',
              label: 'See legacy modernization',
            },
          },
        ],
        sections: [
          {
            heading: 'Angular or React?',
            text: 'Both are free, widely used, and good for business apps. The best choice usually depends on the people who will look after it:',
            table: {
              caption: 'Angular and React compared for business apps',
              columns: ['', 'Angular', 'React'],
              rows: [
                [
                  'What you get',
                  'A complete kit, with forms, pages, and testing included',
                  'The part that draws screens. You choose the rest',
                ],
                [
                  'Suits',
                  'Large staff apps with many forms and several developers',
                  'Customer-facing sites, and apps that change often',
                ],
                [
                  'Code style',
                  'One standard way, so new developers settle in quickly',
                  'Flexible, so the team must agree on its own rules',
                ],
                [
                  'Phone apps',
                  'Shares ideas and some code with a phone app',
                  'Shares skills and some code with React Native',
                ],
                [
                  'Choose it if',
                  'Your developers already know it',
                  'Your developers already know it',
                ],
              ],
            },
          },
          {
            heading: 'What makes a business screen good',
            text: 'Looks matter, but these decide whether people are still happy after a month:',
            points: [
              {
                lead: 'The common job is quick.',
                text: 'The task people do fifty times a day should take the fewest clicks.',
              },
              {
                lead: 'Errors help.',
                text: 'A message should say what is wrong and how to fix it, next to the right box.',
              },
              {
                lead: 'It works by keyboard.',
                text: 'Fast staff avoid the mouse, and some people cannot use one.',
              },
              {
                lead: 'It opens quickly.',
                text: 'Large tables load in parts, so nobody waits for ten thousand rows.',
              },
            ],
          },
          {
            heading: 'What affects the cost',
            text: 'These make the biggest difference to a web app:',
            points: [
              {
                lead: 'Number of different screens:',
                text: 'ten similar lists cost far less than ten unusual ones.',
              },
              { lead: 'Kinds of user:', text: 'each role needs its own view and its own testing.' },
              {
                lead: 'Design:',
                text: 'starting from a standard set of parts is cheaper than a design made from nothing.',
              },
              {
                lead: 'The data behind it:',
                text: 'a clean service to connect to saves more time than anything else.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Can we see something you built with Angular?',
            answer:
              'You are looking at it. This website is built with Angular, including the examples you can try, such as the night shift schedule and the booking form on our cleaning pages.',
          },
          {
            question: 'Can you join our existing Angular or React project?',
            answer:
              'Yes. We start by reading the code and fixing something small, so both sides can see how we work before taking on more.',
          },
          {
            question: 'Will it work on old browsers?',
            answer:
              'We support current versions of Chrome, Edge, Safari, and Firefox. If your staff must use something older, tell us first, because it affects the choice of tools.',
          },
        ],
      },
      {
        slug: 'mobile-app-development',
        name: 'Mobile app development',
        seo: {
          title: 'React Native and iOS app development',
          description:
            'Business phone apps for US companies: React Native, Flutter, and native iOS and Android. See which one you need, or if a web app is enough.',
          keywords: [
            'react native development company',
            'flutter app development company',
            'ios app development company',
            'business mobile app development',
          ],
        },
        summary: 'Apps for iPhone and Android, for people who work away from a desk.',
        slip: {
          title: 'Delivery 318',
          rows: [
            ['Photo', 'Taken, 2:14 PM'],
            ['Signature', 'J. Alvarez'],
            ['Signal', 'None'],
          ],
          status: 'Saved on the phone, sends later',
          attention: true,
        },
        demo: { kind: 'app-chooser', heading: 'Do you even need a phone app?' },
        problem:
          'Many companies ask for an app when a good web page would do. Others start with a web page and run into its limits. Check what you need, and see where we would start:',
        steps: [
          'We agree on who will use it, where, and on which phones.',
          'You test it on your own phone every few weeks.',
          'We publish it, or install it on your staff’s phones privately.',
        ],
        support:
          'A phone app nearly always needs a service behind it, usually in .NET, and often shares it with a web app.',
        features: [
          'One app for iPhone and Android, or a native app for each',
          'Photos, signatures, barcodes, and location',
          'Work that is saved without a signal and sent later',
        ],
        guides: [
          {
            slug: 'field-service-mobile-app',
            name: 'Apps for staff in the field',
            seo: {
              title: 'Field service mobile app development',
              description:
                'Plan a field service mobile app: job lists, photos, signatures, scanning, and work without a signal. See what to build first and what to test.',
              keywords: [
                'field service mobile app',
                'field service app development',
                'offline mobile app',
                'barcode scanner app development',
              ],
            },
            summary: 'For technicians, drivers, and inspectors who work where the signal does not.',
            sections: [
              {
                heading: 'Repairs, installations, and inspections',
                useCase: { id: 'jobs', name: 'Technicians and inspectors with a list of jobs' },
                text: 'The app should answer one question when it opens: what do I do next? Each job then holds everything for that visit:',
                points: [
                  {
                    lead: 'Before:',
                    text: 'address, gate code, contact, and what was done last time.',
                  },
                  {
                    lead: 'During:',
                    text: 'a checklist for that type of job, with photos and parts used.',
                  },
                  {
                    lead: 'After:',
                    text: 'a signature, and a report the customer receives the same day.',
                  },
                  {
                    lead: 'If it cannot be finished:',
                    text: 'a reason from a short list, so the office can book the next visit.',
                  },
                ],
              },
              {
                heading: 'Deliveries and pickups',
                useCase: { id: 'deliveries', name: 'Drivers who need proof of delivery' },
                text: 'A driver has one hand free and a truck blocking the road. Keep it to a few large buttons:',
                points: [
                  {
                    lead: 'Stops in order:',
                    text: 'with a link to the maps app the driver already likes.',
                  },
                  { lead: 'Proof:', text: 'a photo, a name, and the time, saved with the order.' },
                  { lead: 'Problems:', text: 'damaged, refused, or nobody home, with a photo.' },
                  {
                    lead: 'Updates:',
                    text: 'customers see that the order is on its way, and call less often.',
                  },
                ],
              },
              {
                heading: 'Scanning and counting',
                useCase: { id: 'scanning', name: 'Scanning stock, equipment, or parts' },
                text: 'Choose the scanner before you choose how to build the app, because it can decide the rest:',
                table: {
                  caption: 'Ways to scan barcodes with a mobile app',
                  columns: ['Scanner', 'Good for', 'Watch out for'],
                  rows: [
                    [
                      'Phone camera',
                      'A few scans a day',
                      'Slow in poor light, and for hundreds of scans',
                    ],
                    [
                      'Bluetooth scanner',
                      'Many scans, with phones you already own',
                      'Charging and pairing one more device',
                    ],
                    [
                      'Rugged handheld',
                      'Warehouses, and all-day scanning',
                      'The price of each device, and most of them run Android',
                    ],
                  ],
                },
              },
              {
                heading: 'Working without a signal',
                useCase: {
                  id: 'offline',
                  name: 'Basements, rural sites, and other places with no signal',
                },
                text: 'The app saves work on the phone first and sends it when it can. The hard part is deciding what happens when two people change the same thing:',
                points: [
                  {
                    lead: 'Show what is waiting:',
                    text: 'people need to see that their work is safe but not sent yet.',
                  },
                  {
                    lead: 'Give each fact one owner:',
                    text: 'the technician decides what was done, and the office decides when the next visit is.',
                  },
                  {
                    lead: 'Keep both versions:',
                    text: 'if two people edited the same note, ask a person. Do not delete one quietly.',
                  },
                  {
                    lead: 'Load only what is needed:',
                    text: 'today’s jobs, not every customer since 2009.',
                  },
                ],
              },
              {
                heading: 'Testing it for real',
                numbered: true,
                useCase: { id: 'trial', name: 'Trying it with a few people first' },
                text: 'An app that works at a desk can fail on a roof. Before everyone gets it:',
                points: [
                  {
                    lead: 'Choose three people.',
                    text: 'Include one who does not like new technology.',
                  },
                  {
                    lead: 'Use real jobs.',
                    text: 'With gloves, sunlight, old phones, and no signal.',
                  },
                  {
                    lead: 'Keep the paper for two weeks.',
                    text: 'Compare the two, and look for what is missing.',
                  },
                  {
                    lead: 'Fix, then add a team.',
                    text: 'Add people one team at a time, so help is easy to give.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Should we use a ready-made field service app?',
                answer:
                  'Often, yes. Many good ones exist, and they cost less to start. Your own app makes sense when your checklists, prices, or connections to other systems do not fit any of them.',
              },
              {
                question: 'Can staff use their own phones?',
                answer:
                  'Yes, but agree on the rules first: who pays, what you can see, and how work data is removed when someone leaves. Rules about repaying staff for phone use vary by state, so ask your HR adviser.',
              },
              {
                question: 'Will it track where people are?',
                answer:
                  'Only if you want it to. Many companies record the location only when a job starts and ends. Tell staff what is recorded and why.',
              },
            ],
            next: {
              heading: 'Next: what it will cost',
              text: 'Working without a signal and connecting a scanner both add to the budget. See what else does, and how to start smaller.',
              link: '/technology/mobile-app-development/mobile-app-cost',
              label: 'See what a mobile app costs',
            },
          },
          {
            slug: 'mobile-app-cost',
            name: 'Budgeting for an app',
            seo: {
              title: 'Mobile app development cost',
              description:
                'What decides mobile app development cost: what to build first, yearly costs people forget, and how to compare quotes from software companies.',
              keywords: [
                'mobile app development cost',
                'enterprise mobile app development',
                'app maintenance services',
              ],
            },
            summary: 'What you pay for, what you pay every year, and how to compare quotes fairly.',
            sections: [
              {
                heading: 'Why quotes are so different',
                useCase: { id: 'quotes', name: 'Understanding why prices vary so much' },
                text: 'Two companies can give very different prices for the same one-page idea, because each one imagined a different app. These choices change the price most:',
                table: {
                  caption: 'Choices that change the cost of a mobile app',
                  columns: ['Choice', 'Costs less', 'Costs more'],
                  rows: [
                    ['Phones', 'One shared app for iPhone and Android', 'A native app for each'],
                    ['Signal', 'Needs a connection', 'Works for hours without one'],
                    [
                      'Data',
                      'Your system already has an API',
                      'Someone has to build the connection first',
                    ],
                    [
                      'Users',
                      'One kind of user',
                      'Customers, staff, and managers, each with their own screens',
                    ],
                    [
                      'Design',
                      'The phone’s standard buttons and lists',
                      'Custom screens and animation',
                    ],
                    ['Devices', 'The phone only', 'Scanners, printers, or sensors'],
                  ],
                },
              },
              {
                heading: 'Costs that come back every year',
                useCase: { id: 'yearly', name: 'Planning for costs after launch' },
                text: 'Building the app is a one-time cost. Keeping it working is not:',
                points: [
                  {
                    lead: 'Store accounts:',
                    text: 'Apple charges $99 a year. Google charges $25 once.',
                  },
                  {
                    lead: 'Hosting:',
                    text: 'the server and database behind the app, paid monthly.',
                  },
                  {
                    lead: 'Updates:',
                    text: 'new versions of iOS and Android can break small things, even if you change nothing.',
                  },
                  {
                    lead: 'Outside services:',
                    text: 'maps, text messages, and payments usually charge by use.',
                  },
                  { lead: 'Support:', text: 'someone has to answer when a person cannot sign in.' },
                  {
                    lead: 'Store fees:',
                    text: 'the stores can take a share of digital items sold in the app. Physical goods and real-world services are normally not included.',
                  },
                ],
              },
              {
                heading: 'Start with a smaller version',
                numbered: true,
                useCase: { id: 'first-version', name: 'Starting with a small budget' },
                text: 'The cheapest feature is the one you do not build. To find your first version:',
                points: [
                  {
                    lead: 'Name one person and one job.',
                    text: 'For example, a driver who records a delivery.',
                  },
                  {
                    lead: 'List the steps of that job.',
                    text: 'Anything that is not a step can wait.',
                  },
                  {
                    lead: 'Test a drawing of the screens.',
                    text: 'Changing a drawing takes minutes. Changing an app takes days.',
                  },
                  {
                    lead: 'Build it and measure.',
                    text: 'Let what people do decide what you pay for next.',
                  },
                ],
              },
              {
                heading: 'How to compare quotes',
                useCase: { id: 'compare', name: 'Comparing quotes from several companies' },
                text: 'Send every company the same page of information, then ask each one these questions:',
                points: [
                  {
                    lead: 'What is not included?',
                    text: 'Look for testing, store setup, the server, and moving your data.',
                  },
                  {
                    lead: 'How are changes priced?',
                    text: 'You will have new ideas. Agree on how they are handled.',
                  },
                  {
                    lead: 'What do we get at each stage?',
                    text: 'You should be able to use something, not just read a report.',
                  },
                  {
                    lead: 'Who owns the code and accounts?',
                    text: 'Both should be yours, in writing.',
                  },
                ],
              },
              {
                heading: 'Is it worth it?',
                useCase: { id: 'worth-it', name: 'Checking that the app will pay for itself' },
                text: 'Work out what the problem costs you now. This example uses made-up numbers, so put in your own:',
                table: {
                  caption: 'An example of what a paper process costs in a year',
                  columns: ['Step', 'Example'],
                  rows: [
                    ['Time lost to paper, per person', '30 minutes a day'],
                    ['People', '12'],
                    ['Working days in a year', '250'],
                    ['Hours lost in a year', '1,500'],
                    ['Cost of an hour, with taxes and benefits', '$35'],
                    ['Cost of the problem in a year', '$52,500'],
                  ],
                },
              },
            ],
            questions: [
              {
                question: 'Why is there no price on this page?',
                answer:
                  'Because a number without the details would mislead you. Tell us who will use the app and what it must do, and we will say what it depends on and where you could save.',
              },
              {
                question: 'Is a web app cheaper?',
                answer:
                  'Usually. There is one version to build, and no app store. If people will be online and do not need special phone features, start there.',
              },
              {
                question: 'Is it cheaper to build for one kind of phone first?',
                answer:
                  'It can be, if your staff all use the same kind. With React Native or Flutter the saving is smaller, because most of the code is shared.',
              },
            ],
            next: {
              heading: 'Next step: tell us about the one job',
              text: 'Send us who will use the app, what they do today, and roughly how many of them there are. That is enough to start.',
              link: '/contact',
              label: 'Tell us about your project',
            },
          },
        ],
        sections: [
          {
            heading: 'Three ways to put your app on a phone',
            text: 'The right one depends on what the app must do, not on which is newest:',
            table: {
              caption: 'Ways to build for phones, compared',
              columns: ['', 'Web app', 'React Native or Flutter', 'Native iOS and Android'],
              rows: [
                ['Cost', 'Lowest', 'In the middle', 'Usually highest: two apps'],
                ['App stores', 'Not needed', 'Yes', 'Yes'],
                ['Without a signal', 'Limited', 'Good', 'Best'],
                [
                  'Phone features',
                  'Camera and location',
                  'Nearly all',
                  'All, as soon as they are released',
                ],
                [
                  'Updates',
                  'Instant',
                  'Often quick, sometimes through the store',
                  'Through the store',
                ],
              ],
            },
          },
          {
            heading: 'React Native or Flutter?',
            text: 'Both build one app for iPhone and Android from mostly the same code. These usually settle it:',
            points: [
              {
                lead: 'You already use React:',
                text: 'React Native lets the same developers work on the website and the app.',
              },
              {
                lead: 'The design is unusual:',
                text: 'Flutter draws every pixel itself, so custom screens look the same on both phones.',
              },
              {
                lead: 'You need a special device:',
                text: 'check that it has a good library for one or the other before you choose.',
              },
              {
                lead: 'You are replacing one app first:',
                text: 'either can be added to an existing native app, one screen at a time.',
              },
            ],
          },
          {
            heading: 'What to plan for besides the code',
            text: 'These surprise people who are launching their first app:',
            points: [
              {
                lead: 'Store accounts:',
                text: 'Apple charges a yearly fee and Google a one-time fee. Open both in your company’s name.',
              },
              {
                lead: 'Review:',
                text: 'both stores check your app before it goes live, and can ask for changes.',
              },
              {
                lead: 'Private apps:',
                text: 'an app for staff does not have to be public, but it still needs setting up.',
              },
              {
                lead: 'Yearly updates:',
                text: 'new phones and new versions of iOS and Android mean an app is never completely finished.',
              },
              {
                lead: 'Lost phones:',
                text: 'decide what is stored on the phone, and how to remove it from a distance.',
              },
              {
                lead: 'Permission:',
                text: 'ask for the camera or location only when the person needs it, and say why.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Should we start with iPhone or Android?',
            answer:
              'For staff, start with the phones they have. For customers, look at which phones visit your website now. With React Native or Flutter you usually build for both at once.',
          },
          {
            question: 'Can you update an app someone else built?',
            answer:
              'Often, yes. We need the code, the store accounts, and the signing keys. If some are missing, we tell you what can be recovered before you spend more.',
          },
          {
            question: 'Can our web app become a phone app later?',
            answer:
              'The service behind it can be used again, which is a large part of the work. The screens usually need to be built again for a phone.',
          },
        ],
      },
      {
        slug: 'net-development-services',
        name: 'Business software development',
        seo: {
          title: '.NET development services',
          description:
            '.NET development services for US businesses: web apps, APIs, and scheduled jobs in C#, new or taken over from another team, connected to your data.',
          keywords: [
            '.net development services',
            '.net development company',
            'custom .net development',
            'asp.net development company',
          ],
        },
        summary:
          'Web apps, APIs, and scheduled jobs in C#, for software your business runs on every day.',
        slip: {
          title: 'Nightly price update',
          rows: [
            ['Started', '1:00 AM'],
            ['Products checked', '12,480'],
            ['Prices changed', '214'],
          ],
          status: 'Finished, no errors',
        },
        problem:
          'Business software often starts small, and then everyone depends on it. If it was built in a hurry, each change takes longer than the last, and nobody wants to touch it.',
        steps: [
          'We learn what the software must do, and look at any code you already have.',
          'We build in short stages, and you try each one.',
          'We release it to your cloud, and agree on who looks after it.',
        ],
        support:
          'It is the usual base for system integration, and the usual destination when an old system is modernized.',
        features: [
          'Web apps with Angular or React screens',
          'APIs that your other systems can use',
          'Scheduled jobs, reports, and SQL databases',
        ],
        guides: [
          {
            slug: 'api-development-services',
            name: 'APIs for apps and partners',
            seo: {
              title: 'API development services',
              description:
                'API development for US businesses: connect your website, phone app, and partners to one system. What to decide, how to keep it safe, and what to ask.',
              keywords: [
                'api development services',
                'custom api development',
                'asp.net api development',
                'partner api development',
              ],
            },
            summary:
              'An API is a door to your system that other software can use, with rules about who gets in.',
            sections: [
              {
                heading: 'One API for your website and phone app',
                useCase: {
                  id: 'website-and-app',
                  name: 'A website and a phone app that need the same data',
                },
                text: 'Without an API, the same rule gets written twice, and the two slowly disagree. With one, prices, stock, and permissions live in a single place:',
                points: [
                  {
                    lead: 'One set of rules:',
                    text: 'a discount works the same way on every screen.',
                  },
                  {
                    lead: 'New screens cost less:',
                    text: 'the next app uses what is already there.',
                  },
                  {
                    lead: 'Old phones keep working:',
                    text: 'people do not all update an app on the same day, so old versions need support for a while.',
                  },
                ],
              },
              {
                heading: 'An API for partners and customers',
                useCase: {
                  id: 'partners',
                  name: 'Partners or customers who want to connect to you',
                },
                text: 'Large customers may ask to send orders straight from their own system. Once they depend on your API, it is a promise, so treat it like a product:',
                points: [
                  {
                    lead: 'Clear documents:',
                    text: 'their developer should manage a first test without calling you.',
                  },
                  {
                    lead: 'A practice copy:',
                    text: 'a place to send test orders that never reach the warehouse.',
                  },
                  {
                    lead: 'Notice before changes:',
                    text: 'new versions run beside the old one until everyone has moved.',
                  },
                  { lead: 'Limits:', text: 'one partner’s mistake should not slow everyone down.' },
                ],
              },
              {
                heading: 'Opening up a system that has no API',
                useCase: { id: 'no-api', name: 'An older system that has no API' },
                text: 'Many older systems can still be connected. Start at the top of this list, because each step down is harder to look after:',
                table: {
                  caption: 'Ways to connect to a system that has no API',
                  columns: ['Way in', 'Good when', 'Watch out for'],
                  rows: [
                    [
                      'A new API in front of its database',
                      'You own the database and understand it',
                      'Reading is fairly safe. Writing can skip the system’s own checks',
                    ],
                    [
                      'Files in and out',
                      'The system can import and export',
                      'Data is only as fresh as the last file',
                    ],
                    [
                      'Software that clicks the screens',
                      'Nothing else is possible',
                      'It breaks when a screen changes',
                    ],
                  ],
                },
              },
              {
                heading: 'Keeping it safe',
                useCase: { id: 'security', name: 'Making sure the wrong people cannot get in' },
                text: 'An API can be tested by strangers all day long. These should be in the first version, not added later:',
                points: [
                  {
                    lead: 'Each caller has its own key:',
                    text: 'so you can turn one off without stopping the rest.',
                  },
                  {
                    lead: 'Every request is checked:',
                    text: 'being signed in is not enough. May this customer see this order?',
                  },
                  {
                    lead: 'Small answers:',
                    text: 'send only the fields that are needed, never the whole customer record.',
                  },
                  {
                    lead: 'A log:',
                    text: 'who asked for what, and when, kept long enough to look into a problem.',
                  },
                ],
              },
              {
                heading: 'What to prepare before you ask for a quote',
                numbered: true,
                useCase: { id: 'prepare', name: 'Getting ready to ask for a price' },
                text: 'You do not need technical documents. These four things help most:',
                points: [
                  { lead: 'Who will use it.', text: 'Your own apps, a few partners, or anyone.' },
                  {
                    lead: 'What they need to do.',
                    text: 'For example: check stock, place an order, get an invoice.',
                  },
                  {
                    lead: 'How often.',
                    text: 'Ten times a day and ten times a second are different projects.',
                  },
                  {
                    lead: 'What happens if it stops.',
                    text: 'This decides how much to spend on backups and support.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'REST or GraphQL?',
                answer:
                  'REST is the usual choice, and the one most partners expect. GraphQL helps when many different screens each need a different mix of data. If you are not sure, REST is the safer start.',
              },
              {
                question: 'Can we charge partners for using it?',
                answer:
                  'Yes. Each partner has its own key, so use can be counted and billed. Count it from the first day, even if you do not charge yet.',
              },
              {
                question: 'Do we need a separate API product to manage it?',
                answer:
                  'Not at first. Cloud services can add keys, limits, and reports in front of an API later, when you have enough partners to need them.',
              },
            ],
            next: {
              heading: 'Next: connect it to your ERP or Salesforce',
              text: 'Most APIs end up passing orders and customers between bigger systems. See how to do that without losing any.',
              link: '/technology/erp-salesforce-integration',
              label: 'See ERP and Salesforce integration',
            },
          },
          {
            slug: 'net-migration-services',
            name: 'Upgrading an older version',
            seo: {
              title: '.NET migration services',
              description:
                'Support for .NET 8 and 9 ended in November 2026. See which version you have, what an upgrade involves, and how to move Web Forms or VB6 safely.',
              keywords: [
                '.net migration services',
                '.net framework to .net core migration',
                'vb6 to .net migration',
                'vb6 migration',
              ],
            },
            summary:
              'Microsoft stopped supporting .NET 8 and .NET 9 in November 2026. Here is what that means for you.',
            sections: [
              {
                heading: 'Which version do you have?',
                useCase: {
                  id: 'which-version',
                  name: 'Finding out if your version still gets security fixes',
                },
                text: 'Ask your developer, or the company that hosts the software, for the version number. Then find it here:',
                table: {
                  caption: '.NET versions and whether Microsoft supports them, as of January 2027',
                  columns: ['You have', 'Security fixes from Microsoft', 'What to do'],
                  rows: [
                    [
                      '.NET 10 or 11',
                      'Yes, until November 14, 2028',
                      'Plan the next upgrade during 2028',
                    ],
                    [
                      '.NET 8 or 9',
                      'Ended on November 10, 2026',
                      'Upgrade soon. It is usually a small job',
                    ],
                    [
                      '.NET 5, 6, or 7, or .NET Core',
                      'Ended in 2024 or earlier',
                      'Upgrade now, and check the add-ons too',
                    ],
                    [
                      '.NET Framework 4.8',
                      'Yes, along with Windows',
                      'Not urgent. Move when you need something new',
                    ],
                    [
                      'Visual Basic 6',
                      'Only the files that run it on Windows',
                      'Plan a replacement. The tools to change it lost support in 2008',
                    ],
                  ],
                },
              },
              {
                heading: 'From .NET 8 to .NET 10 or 11',
                useCase: { id: 'recent', name: 'Moving up from .NET 6, 8, or 9' },
                text: 'These versions are close relatives, so most of the code stays as it is. The time goes into what surrounds it:',
                points: [
                  {
                    lead: 'Add-ons:',
                    text: 'parts made by other companies need versions that support the new .NET.',
                  },
                  {
                    lead: 'The server:',
                    text: 'the new version has to be available where the software runs.',
                  },
                  {
                    lead: 'Testing:',
                    text: 'small changes in dates, text, or sign-in are easy to miss.',
                  },
                  {
                    lead: 'A way back:',
                    text: 'keep the old version ready to switch on again for a few days.',
                  },
                ],
              },
              {
                heading: 'From .NET Framework to modern .NET',
                useCase: { id: 'framework', name: 'Leaving .NET Framework and Web Forms' },
                text: 'This is a bigger step, because some parts were left behind. What the software is built with decides how much has to change:',
                table: {
                  caption: 'How much work it takes to move each part of .NET Framework',
                  columns: ['Built with', 'Effort', 'Why'],
                  rows: [
                    ['Business rules in plain C#', 'Low', 'Most of it moves with few changes'],
                    [
                      'ASP.NET MVC or Web API',
                      'Medium',
                      'The ideas are the same, and the setup is different',
                    ],
                    ['WCF services', 'Medium', 'A separate project, CoreWCF, covers many cases'],
                    [
                      'Web Forms screens',
                      'High',
                      'They do not exist in modern .NET, so screens are rebuilt',
                    ],
                    [
                      'Windows Workflow or .NET Remoting',
                      'High',
                      'Microsoft does not offer these in modern .NET',
                    ],
                  ],
                },
              },
              {
                heading: 'From Visual Basic 6',
                useCase: { id: 'vb6', name: 'Replacing a Visual Basic 6 program' },
                text: 'A VB6 program can keep running on Windows 11, so there is time to do this properly. A few things to know:',
                points: [
                  {
                    lead: 'It is a rebuild:',
                    text: 'converters exist, but the result is often hard to read and to change.',
                  },
                  {
                    lead: 'The rules are the treasure:',
                    text: 'years of small decisions are hidden in the code. Write them down first.',
                  },
                  {
                    lead: 'Old add-ons are the risk:',
                    text: 'grids and report tools from companies that no longer exist.',
                  },
                  {
                    lead: 'Save the code now:',
                    text: 'make sure you have all of it, and that it still builds. Many companies do not.',
                  },
                ],
              },
              {
                heading: 'How an upgrade goes',
                numbered: true,
                useCase: { id: 'plan', name: 'Planning an upgrade around a busy season' },
                text: 'The steps are the same for a small upgrade and a large one. Only the time changes:',
                points: [
                  {
                    lead: 'Make a list.',
                    text: 'Every program, its version, its add-ons, and who uses it.',
                  },
                  {
                    lead: 'Start with the riskiest.',
                    text: 'Software that faces the internet comes before an office tool.',
                  },
                  {
                    lead: 'Upgrade a copy.',
                    text: 'Run the old and the new with the same data, and compare.',
                  },
                  {
                    lead: 'Switch at a quiet time.',
                    text: 'Not at the end of the month, and not in your busy season.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Will our software stop working because support ended?',
                answer:
                  'No. It keeps running as before. The change is that Microsoft no longer fixes security problems found in that version, so the risk grows over time.',
              },
              {
                question: 'Should we choose .NET 10 or .NET 11?',
                answer:
                  'Microsoft supports both until the same day, November 14, 2028. Choose .NET 11 if your add-ons are ready for it, and .NET 10 if they are not.',
              },
              {
                question: 'How often will we have to do this?',
                answer:
                  'Each version gets two or three years of support. A small upgrade every year or two is cheaper and safer than a large one every six years.',
              },
            ],
            next: {
              heading: 'Is the whole system due for replacement?',
              text: 'Sometimes the version is not the real problem. See how to decide what to keep, move, or replace.',
              link: '/technology/legacy-application-modernization',
              label: 'See legacy modernization',
            },
          },
        ],
        sections: [
          {
            heading: 'Where .NET fits well',
            text: 'It is a common choice for business software in US companies, for good reasons:',
            points: [
              {
                lead: 'Complicated rules:',
                text: 'pricing, approvals, and contracts stay readable as they grow.',
              },
              {
                lead: 'Long life:',
                text: 'Microsoft supports it, and it is not hard to find developers who know it.',
              },
              {
                lead: 'Microsoft companies:',
                text: 'it works closely with Azure, SQL Server, and staff sign-in.',
              },
              {
                lead: 'Speed:',
                text: 'it handles large files and many users without special tricks.',
              },
            ],
          },
          {
            heading: '.NET Framework or modern .NET?',
            text: 'The names are confusing, and the difference matters if you have older software:',
            table: {
              caption: 'The older .NET Framework compared with modern .NET',
              columns: ['', '.NET Framework', 'Modern .NET'],
              rows: [
                ['Runs on', 'Windows only', 'Windows, Linux, and containers'],
                ['New features', 'None: version 4.8.1 is the last', 'A new version every year'],
                [
                  'Security fixes',
                  'Yes, along with Windows',
                  'Yes, while that version is supported',
                ],
                [
                  'Good choice for',
                  'Older software that works and rarely changes',
                  'Anything new, or anything that still changes',
                ],
                [
                  'Plan for',
                  'A move, if you need cloud hosting or new features',
                  'A small upgrade every year or two',
                ],
              ],
            },
          },
          {
            heading: 'Taking over an existing .NET system',
            numbered: true,
            text: 'You may have lost the people who built it. A careful handoff looks like this:',
            points: [
              {
                lead: 'Get it running.',
                text: 'Collect the code, the database, and every password and key, and build a working copy.',
              },
              {
                lead: 'List the risks.',
                text: 'Old components, missing backups, and settings that only one person knows.',
              },
              {
                lead: 'Fix what cannot wait.',
                text: 'Security and backups come before new features.',
              },
              {
                lead: 'Plan the rest.',
                text: 'Decide which parts to keep, improve, or replace, with a cost for each.',
              },
            ],
          },
          {
            heading: 'What affects the cost',
            text: 'These make the biggest difference to a .NET project:',
            points: [
              {
                lead: 'Number of connections:',
                text: 'every outside system adds setup, testing, and ways to fail.',
              },
              {
                lead: 'State of the old code:',
                text: 'code with tests is faster to change than code without them.',
              },
              {
                lead: 'Roles and permissions:',
                text: 'the more kinds of users, the more rules to build and check.',
              },
              {
                lead: 'Downtime:',
                text: 'a system that can stop overnight is simpler to release than one that never stops.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Is .NET only for Windows?',
            answer:
              'Not any more. Modern .NET also runs on Linux and in containers. Only the older .NET Framework needs Windows.',
          },
          {
            question: 'Should we use Angular or React with it?',
            answer:
              'Both work well with .NET. If your developers know one of them, use that one. If not, we suggest one based on the kind of screens you need.',
          },
          {
            question: 'Can you add to our system without rebuilding it?',
            answer:
              'Often, yes. A new part can sit beside the old system and share its data, which is usually quicker and safer than starting again.',
          },
        ],
      },
      {
        slug: 'erp-salesforce-integration',
        name: 'Connecting your systems',
        seo: {
          title: 'ERP and Salesforce integration services',
          description:
            'ERP and Salesforce integration services for US companies. Connect sales, stock, and finance so orders are entered once and nothing is lost.',
          keywords: [
            'erp integration services',
            'salesforce integration services',
            'api integration services',
          ],
        },
        summary:
          'Connect sales, stock, and finance, so an order is entered once and every system agrees.',
        slip: {
          title: 'Order 2081',
          rows: [
            ['Salesforce', 'Won, Tuesday 4:10 PM'],
            ['ERP', 'Created, 4:11 PM'],
            ['Warehouse', 'Waiting, retry at 4:15'],
          ],
          status: '1 step will retry by itself',
          attention: true,
        },
        demo: { kind: 'queue', heading: 'The ERP stops, and the orders keep coming' },
        problem:
          'When two systems are joined directly, one stopping can lose data in the other. A queue sits between them and keeps each order safe until it has arrived. Turn the ERP off, place a few orders, and turn it back on.',
        steps: [
          'We list what moves between your systems, and which one is right when they disagree.',
          'We build one connection first, and test it with real records.',
          'We add alerts, so your team hears about a problem before your customers do.',
        ],
        support:
          'We usually build connections in .NET, and they are often the first step in replacing an old system.',
        features: [
          'Orders, customers, prices, and stock kept in step',
          'Retries and alerts when a system is down',
          'A record of what was sent, when, and what came back',
        ],
        guides: [
          {
            slug: 'salesforce-erp-integration',
            name: 'Salesforce and your ERP',
            seo: {
              title: 'Salesforce integration with your ERP',
              description:
                'Plan a Salesforce integration with NetSuite, SAP, QuickBooks, or Dynamics 365: what to share, which system decides, and where projects go wrong.',
              keywords: [
                'salesforce erp integration',
                'salesforce netsuite integration',
                'salesforce sap integration',
                'salesforce quickbooks integration',
                'salesforce dynamics 365 integration',
              ],
            },
            summary: 'So sales staff see what finance knows, and nobody types a won deal twice.',
            sections: [
              {
                heading: 'From a won deal to an order',
                useCase: { id: 'deal-to-order', name: 'Won deals that someone types into the ERP' },
                text: 'This is where most companies start, because the cost of typing it again is easy to see:',
                numbered: true,
                points: [
                  {
                    lead: 'The deal is won.',
                    text: 'Salesforce checks that nothing is missing, such as a billing address.',
                  },
                  {
                    lead: 'The customer is matched.',
                    text: 'If the ERP knows them already, that record is used. If not, a new one is created.',
                  },
                  {
                    lead: 'The order is created.',
                    text: 'With the same products, prices, and terms.',
                  },
                  {
                    lead: 'The number comes back.',
                    text: 'The salesperson sees the order number in Salesforce, or a clear reason why it failed.',
                  },
                ],
              },
              {
                heading: 'What sales staff should see',
                useCase: {
                  id: 'sales-view',
                  name: 'Sales staff who ask finance before every call',
                },
                text: 'It is tempting to copy the whole ERP into Salesforce. Most teams need only a few facts:',
                points: [
                  { lead: 'Late payments:', text: 'before they offer the next discount.' },
                  {
                    lead: 'Recent orders:',
                    text: 'what was bought, when, and whether it has shipped.',
                  },
                  { lead: 'Stock:', text: 'what can be promised today.' },
                  { lead: 'Agreed prices:', text: 'so the quote matches the invoice.' },
                ],
              },
              {
                heading: 'Which system decides',
                useCase: { id: 'which-decides', name: 'Customer records that do not match' },
                text: 'If both systems can change the same field, they will argue. Give each one an owner before any work starts. This is a common split:',
                table: {
                  caption: 'Which system usually decides each kind of information',
                  columns: ['Information', 'Usually decided in', 'The other system'],
                  rows: [
                    [
                      'Possible customers and deals',
                      'Salesforce',
                      'Does not see them until they are won',
                    ],
                    ['Contact names and phone numbers', 'Salesforce', 'Gets a copy'],
                    ['Billing address and payment terms', 'ERP', 'Shows them, but cannot edit'],
                    ['Products, prices, and stock', 'ERP', 'Gets a copy'],
                    ['Orders and invoices', 'ERP', 'Shows the status'],
                  ],
                },
              },
              {
                heading: 'How your ERP changes the work',
                useCase: { id: 'your-erp', name: 'NetSuite, SAP, QuickBooks, or Dynamics 365' },
                text: 'The idea is always the same, but the way in is different. Know these before you compare prices:',
                table: {
                  caption: 'How connecting Salesforce differs by ERP',
                  columns: ['ERP', 'How it connects', 'Check first'],
                  rows: [
                    [
                      'NetSuite',
                      'Web services over the internet',
                      'How many requests your account allows at the same time',
                    ],
                    [
                      'SAP',
                      'Depends on the product and its age',
                      'The exact product and version, and who manages it',
                    ],
                    [
                      'QuickBooks Online',
                      'Web services over the internet',
                      'Whether your plan has the features you want to share',
                    ],
                    [
                      'QuickBooks Desktop',
                      'A small program on your own computer or server',
                      'That the computer stays on and can reach the company file',
                    ],
                    [
                      'Dynamics 365',
                      'Web services over the internet',
                      'Which Dynamics product you have, because there are several',
                    ],
                    [
                      'An ERP of your own',
                      'Its database, its files, or a new API',
                      'Who still understands it',
                    ],
                  ],
                },
              },
              {
                heading: 'Where these projects go wrong',
                useCase: { id: 'problems', name: 'An earlier integration that staff do not trust' },
                text: 'Few of these are about the code. All of them can be avoided:',
                points: [
                  {
                    lead: 'Duplicates:',
                    text: 'the same customer three times in Salesforce becomes three in the ERP. Clean up first.',
                  },
                  {
                    lead: 'Quiet failures:',
                    text: 'an order that did not arrive, and nobody was told. Someone must get an alert.',
                  },
                  {
                    lead: 'Too many requests:',
                    text: 'Salesforce limits how many an account can make in a day. Send changes in groups.',
                  },
                  {
                    lead: 'Testing with perfect data:',
                    text: 'try the strange orders too: part shipments, returns, and two currencies.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Is there a ready-made connector for this?',
                answer:
                  'For the common systems, usually several. Look at those first. They fit when you use both systems in a standard way, and stop fitting when you have many of your own fields and rules.',
              },
              {
                question: 'Have you connected our ERP before?',
                answer:
                  'Ask us, with the name and version, and we will tell you plainly. If it is new to us, we will say so before you spend anything.',
              },
              {
                question: 'Do changes have to appear at once?',
                answer:
                  'Rarely. Won deals should move within minutes. Stock is often fine every 15 minutes, and prices once a night. Slower is simpler and costs less.',
              },
            ],
            next: {
              heading: 'Do you also sell online?',
              text: 'The same ideas apply to a store, with more orders and less time to fix mistakes.',
              link: '/technology/erp-salesforce-integration/ecommerce-erp-integration',
              label: 'See online store and ERP',
            },
          },
          {
            slug: 'ecommerce-erp-integration',
            name: 'Your online store and your ERP',
            seo: {
              title: 'Ecommerce ERP integration',
              description:
                'Ecommerce ERP integration for US sellers: send orders in, and stock, prices, and tracking out. Avoid overselling and survive your busiest day.',
              keywords: [
                'ecommerce erp integration',
                'shopify erp integration',
                'edi integration services',
                'online store inventory sync',
              ],
            },
            summary:
              'Orders go in, and stock, prices, and tracking come back, even on your busiest day.',
            sections: [
              {
                heading: 'Orders from the store to the ERP',
                useCase: { id: 'orders', name: 'Online orders that someone types in by hand' },
                text: 'A simple order is easy. Decide early what should happen with the rest:',
                points: [
                  {
                    lead: 'Guests:',
                    text: 'a new customer in the ERP each time, or one shared account for online sales.',
                  },
                  {
                    lead: 'Discounts and gift cards:',
                    text: 'the ERP needs to know how the total was reached, or finance cannot match it.',
                  },
                  {
                    lead: 'Sales tax:',
                    text: 'one system works it out, and the other records the result.',
                  },
                  {
                    lead: 'Changes after the order:',
                    text: 'a new address, a canceled item, or a partial refund.',
                  },
                ],
              },
              {
                heading: 'Stock that is right',
                useCase: { id: 'stock', name: 'Selling things you no longer have' },
                text: 'Overselling happens in the gap between a sale and the next stock update. There are three ways to make it smaller, and they work best together:',
                points: [
                  {
                    lead: 'Send changes, not everything:',
                    text: 'update the ten products that moved, not all ten thousand.',
                  },
                  {
                    lead: 'Hold stock at the order:',
                    text: 'take it off the count when the customer pays, not when the box ships.',
                  },
                  {
                    lead: 'Keep a small reserve:',
                    text: 'show zero online when two are left, for the products that sell fastest.',
                  },
                ],
              },
              {
                heading: 'How often to send each thing',
                useCase: { id: 'timing', name: 'Deciding what has to be instant' },
                text: 'Instant updates cost more to build and to watch. This is a sensible start for most stores:',
                table: {
                  caption: 'How often to share each kind of store data',
                  columns: ['Data', 'Direction', 'How often'],
                  rows: [
                    ['New orders', 'Store to ERP', 'Within a few minutes'],
                    ['Stock', 'ERP to store', 'Every few minutes, or at each change'],
                    ['Tracking numbers', 'ERP to store', 'When the label is printed'],
                    ['Prices', 'ERP to store', 'Once a night, and before a sale starts'],
                    [
                      'New products',
                      'ERP to store',
                      'Once a day, after someone adds photos and text',
                    ],
                    [
                      'Payments and refunds',
                      'Store to ERP',
                      'Once a day, matched to the bank deposit',
                    ],
                  ],
                },
              },
              {
                heading: 'Your busiest day',
                useCase: { id: 'busy-day', name: 'Getting through a big sale or a holiday' },
                text: 'The store can take orders faster than most ERPs can accept them. A queue lets them wait in line safely. Before a big day:',
                numbered: true,
                points: [
                  {
                    lead: 'Test with more orders than you expect.',
                    text: 'Use a copy of the system, a few weeks before.',
                  },
                  {
                    lead: 'Set alerts.',
                    text: 'If orders wait longer than usual, a person should know.',
                  },
                  { lead: 'Stop changing things.', text: 'No new releases in the last two weeks.' },
                  {
                    lead: 'Decide who is on call.',
                    text: 'Write down the name, the phone number, and the first thing to check.',
                  },
                ],
              },
              {
                heading: 'Large stores and marketplaces',
                useCase: { id: 'retailers', name: 'Selling through big retailers or marketplaces' },
                text: 'Selling through other companies adds their rules to yours:',
                points: [
                  {
                    lead: 'EDI:',
                    text: 'many big retailers send orders as EDI files. They may charge you when a reply is late or wrong.',
                  },
                  {
                    lead: 'Marketplaces:',
                    text: 'each has its own product codes, so you need a list that matches them to yours.',
                  },
                  {
                    lead: 'One count of stock:',
                    text: 'every place you sell takes from the same shelf.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Can this work with Shopify?',
                answer:
                  'Yes. Shopify can tell other systems when an order is placed, and accept stock and tracking in return. Check its app store first, because a ready-made app may be enough.',
              },
              {
                question: 'What happens if the ERP is down for an hour?',
                answer:
                  'With a queue, orders wait and go in when it is back. Without one, someone has to find and type the missing orders. Our integration page has an example you can try.',
              },
              {
                question: 'Can we change ERP later?',
                answer:
                  'Yes. If the store talks to a layer in the middle and not to the ERP directly, only one side of that layer has to change.',
              },
            ],
            next: {
              heading: 'Next step: tell us what you sell and where',
              text: 'Send us your store platform, your ERP, and roughly how many orders you get on a normal day and a busy one.',
              link: '/contact',
              label: 'Tell us about your project',
            },
          },
        ],
        sections: [
          {
            heading: 'Three ways to connect two systems',
            text: 'The right one depends on how much data you move, and what happens if it is late:',
            table: {
              caption: 'Ways to connect business systems, compared',
              columns: ['Method', 'Works well when', 'Watch out for'],
              rows: [
                [
                  'Ready-made connector',
                  'Both systems are common and you use them in a standard way',
                  'Monthly fees, and little room for your own rules',
                ],
                [
                  'Direct connection',
                  'One system needs an answer from the other at once',
                  'If one stops, the other may stop too',
                ],
                [
                  'Message queue',
                  'Orders and updates must arrive, even if they are a minute late',
                  'One more part to run and watch',
                ],
              ],
            },
          },
          {
            heading: 'Decide these before anyone writes code',
            text: 'Most integration problems are business questions, not technical ones:',
            points: [
              {
                lead: 'Which system is right?',
                text: 'If a customer’s address differs, one system has to win.',
              },
              {
                lead: 'How fast is fast enough?',
                text: 'Once an hour is often fine, and much cheaper than instantly.',
              },
              {
                lead: 'Who fixes a failed record?',
                text: 'Name a person, and give them a screen that shows what went wrong.',
              },
              {
                lead: 'What about old data?',
                text: 'Duplicates and missing codes need cleaning before the first sync, not after.',
              },
            ],
          },
          {
            heading: 'Is a ready-made connector enough?',
            text: 'Look for one first. If a good connector exists for your two systems, it will usually be cheaper than custom work.',
            checklist: {
              none: 'Nothing checked? Try a ready-made connector first. It will probably cost you less.',
              some: 'A standard connector may not be enough. A custom connection is worth a conversation.',
            },
            points: [
              { text: 'Your ERP is old, heavily changed, or has no connector for it.' },
              { text: 'One order has to be split, combined, or approved on the way.' },
              { text: 'You have tried a connector, and staff still correct records by hand.' },
              { text: 'You have to prove what was sent and when.' },
            ],
          },
        ],
        questions: [
          {
            question: 'Which ERP systems can you connect?',
            answer:
              'It depends on whether the ERP offers an API, a database we may read, or files. Tell us the name and version, and we will check before we quote.',
          },
          {
            question: 'Do we need Kafka for this?',
            answer:
              'Usually not. A simple message queue is enough to connect two or three systems. Kafka suits a large, constant flow of events that many systems read.',
          },
          {
            question: 'Will it slow down our ERP?',
            answer:
              'It should not. We can limit how often we call it, send updates in groups, and run heavy work outside business hours.',
          },
        ],
      },
      {
        slug: 'legacy-application-modernization',
        name: 'Modernizing old systems',
        seo: {
          title: 'Legacy application modernization',
          description:
            'Legacy application modernization for US businesses. Move old .NET, Access, and Excel systems to modern software one piece at a time.',
          keywords: ['legacy application modernization', 'legacy system modernization'],
        },
        summary:
          'Replace the old system everyone is afraid to touch, one piece at a time, while people keep working.',
        slip: {
          title: 'Moving off the old system',
          rows: [
            ['Customers', 'Moved'],
            ['Orders', 'Moved'],
            ['Invoices', 'Checking totals'],
          ],
          status: 'Old system still on, as backup',
        },
        problem:
          'The old system still works, so replacing it never feels urgent. Then the person who understands it retires, or a Windows update breaks it, and it becomes urgent in one afternoon.',
        steps: [
          'We find out what the system really does, including what nobody wrote down.',
          'We move one piece, and run it beside the old one until the numbers match.',
          'We repeat that until the old system can be turned off.',
        ],
        support:
          'The new parts are usually built in .NET, and system integration keeps old and new in step during the move.',
        features: [
          'A list of what to keep, move, or drop',
          'Data moved and checked against the old system',
          'Old and new running together during the change',
        ],
        guides: [
          {
            slug: 'access-excel-to-web-app',
            name: 'Replacing Access or Excel',
            seo: {
              title: 'Convert Access or Excel to a web app',
              description:
                'When to convert an Access database or Excel file to a web app, when to leave it alone, and how to move the data and rules without losing anything.',
              keywords: [
                'convert access database to web app',
                'access database to web application',
                'convert excel to web app',
                'ms access replacement',
                'access to sql server migration',
              ],
            },
            summary: 'For the file that started small and now runs part of the company.',
            sections: [
              {
                heading: 'Signs you have outgrown it',
                useCase: { id: 'signs', name: 'Deciding if it is time to move' },
                text: 'Access and Excel are good tools, and many files should stay exactly where they are. Check what is true for you:',
                checklist: {
                  none: 'Nothing checked? Keep the file, and make sure it is backed up.',
                  some: 'These are common reasons to move. The more you checked, the sooner it is worth a talk.',
                },
                points: [
                  { text: 'Two people cannot work in it at the same time.' },
                  { text: 'People outside the office need it.' },
                  { text: 'There are several copies, and nobody is sure which is right.' },
                  { text: 'Only one person can fix it.' },
                  { text: 'Anyone who opens it can see or change everything.' },
                ],
              },
              {
                heading: 'Three ways forward for Access',
                useCase: {
                  id: 'access',
                  name: 'An Access database that is slow or keeps breaking',
                },
                text: 'You may not need a whole new app. An Access file can hold 2 GB, and problems often start long before that, when many people share it over a network:',
                table: {
                  caption: 'Ways to move on from an Access database',
                  columns: ['Way', 'What changes', 'Good when'],
                  rows: [
                    [
                      'Move only the data',
                      'The tables go to SQL Server. People keep the same Access screens',
                      'The screens are fine, and the file is slow or gets damaged',
                    ],
                    [
                      'Build a web app',
                      'New screens in a browser, for any computer or phone',
                      'People work in several places, or need different permissions',
                    ],
                    [
                      'Buy a product',
                      'You work the way the product does',
                      'The database does a common job, such as tracking contacts',
                    ],
                  ],
                },
              },
              {
                heading: 'From a spreadsheet to an app',
                useCase: { id: 'excel', name: 'A spreadsheet that gets emailed around' },
                text: 'The app should not look like a spreadsheet. First find out which jobs the file is really doing:',
                points: [
                  {
                    lead: 'A list:',
                    text: 'customers, jobs, or equipment. This becomes a screen with search.',
                  },
                  {
                    lead: 'A calculator:',
                    text: 'a price or a quote. The formulas become tested rules.',
                  },
                  {
                    lead: 'A checklist:',
                    text: 'who did what, and what is next. This becomes a status and a reminder.',
                  },
                  {
                    lead: 'A report:',
                    text: 'totals for a meeting. This can often stay in Excel, filled in for you.',
                  },
                ],
              },
              {
                heading: 'Finding the hidden rules',
                useCase: {
                  id: 'hidden-rules',
                  name: 'A file full of formulas and macros nobody understands',
                },
                text: 'The person who made the file solved real problems with it. Look for their decisions before you replace anything:',
                points: [
                  { lead: 'Colors:', text: 'a yellow row may mean “call before you deliver.”' },
                  {
                    lead: 'Numbers inside formulas:',
                    text: 'a 1.07 may be a tax rate that changed years ago.',
                  },
                  {
                    lead: 'Hidden sheets and macros:',
                    text: 'some do important work, and some have done nothing since 2014.',
                  },
                  {
                    lead: 'Habits:',
                    text: 'watch someone use it for an hour. They will do things that no formula shows.',
                  },
                ],
              },
              {
                heading: 'Making the switch',
                numbered: true,
                useCase: { id: 'switch', name: 'Switching without losing a day of work' },
                text: 'A small tool can often be replaced in one step, if you prepare for it:',
                points: [
                  {
                    lead: 'Move one part first.',
                    text: 'The list that most people use, with real data in it.',
                  },
                  {
                    lead: 'Work in both for two weeks.',
                    text: 'Compare the totals at the end of each day.',
                  },
                  {
                    lead: 'Make the old file read-only.',
                    text: 'People can still look things up, but cannot add to it.',
                  },
                  {
                    lead: 'Keep an export.',
                    text: 'People will always want a spreadsheet sometimes, and that is fine.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Could we use Power Apps or a similar tool?',
                answer:
                  'Often, yes, if you already pay for Microsoft 365 and the job is simple. Check the cost for each user, and think about who will look after it. A custom app fits better when the rules are complicated or customers will use it.',
              },
              {
                question: 'Can you convert the file automatically?',
                answer:
                  'The data can mostly be moved by tools. Screens, macros, and formulas need a person, because many of them should be changed and not copied.',
              },
              {
                question: 'Will it still work with Excel?',
                answer:
                  'It can. Lists can be downloaded as a spreadsheet, and a spreadsheet can be uploaded and checked for mistakes before it is saved.',
              },
            ],
            next: {
              heading: 'Next: move the data safely',
              text: 'Old files hold duplicates, gaps, and surprises. See how to clean, move, and check your data before the switch.',
              link: '/technology/legacy-application-modernization/data-migration-services',
              label: 'See how to move the data',
            },
          },
          {
            slug: 'data-migration-services',
            name: 'Moving your data',
            seo: {
              title: 'Data migration services',
              description:
                'Plan a data migration to a new system: what to move, how to clean it, how to prove nothing was lost, and what to do on the day of the switch.',
              keywords: [
                'data migration services',
                'legacy system migration',
                'legacy database migration',
                'salesforce data migration',
              ],
            },
            summary:
              'How to leave an old system with everything you need, and proof that it all arrived.',
            sections: [
              {
                heading: 'Decide what to move',
                useCase: {
                  id: 'what-to-move',
                  name: 'Twenty years of records, and not all of them useful',
                },
                text: 'Moving everything sounds safe, but it fills the new system with old problems. Sort your records into three groups:',
                table: {
                  caption: 'How to decide which records to move',
                  columns: ['Group', 'Examples', 'What to do'],
                  rows: [
                    ['In use', 'Active customers, open orders, current prices', 'Clean and move'],
                    [
                      'May be needed',
                      'Closed orders, old invoices, past employees',
                      'Keep in a simple archive that people can search',
                    ],
                    [
                      'Not needed',
                      'Test records, duplicates, a fax list from 2003',
                      'Leave behind, once someone has agreed in writing',
                    ],
                  ],
                },
              },
              {
                heading: 'Clean it before you move it',
                useCase: {
                  id: 'cleaning',
                  name: 'Duplicates, gaps, and addresses in the wrong box',
                },
                text: 'It is easier to fix records in the system that people already know. Look for these first:',
                points: [
                  {
                    lead: 'Duplicates:',
                    text: 'agree on which one wins, and what is kept from the other.',
                  },
                  {
                    lead: 'Missing details:',
                    text: 'the new system may refuse a customer without a ZIP code.',
                  },
                  {
                    lead: 'Notes that hide facts:',
                    text: 'a discount typed into a comment will not apply itself.',
                  },
                  {
                    lead: 'Old codes:',
                    text: 'status 7 meant something once. Find the person who knows.',
                  },
                ],
              },
              {
                heading: 'Practice, then move',
                numbered: true,
                useCase: { id: 'rehearsal', name: 'Planning the move, step by step' },
                text: 'A good move is a little boring, because it has been done before on a copy:',
                points: [
                  {
                    lead: 'Match the fields.',
                    text: 'Write down where each old field goes. Someone from the business approves the list.',
                  },
                  {
                    lead: 'Move a copy.',
                    text: 'Time it, fix what breaks, and do it again until nothing does.',
                  },
                  {
                    lead: 'Let people check it.',
                    text: 'Ask them to find the customers they know best.',
                  },
                  {
                    lead: 'Do the real move.',
                    text: 'With the same steps, in the same order, at a quiet time.',
                  },
                ],
              },
              {
                heading: 'Prove that nothing was lost',
                useCase: {
                  id: 'proof',
                  name: 'Showing your accountant or auditor that it all arrived',
                },
                text: 'A number that matches is better than a feeling that it went well. Agree on the checks before the move:',
                points: [
                  {
                    lead: 'Counts:',
                    text: 'the same number of customers, orders, and invoices, or a list that explains each difference.',
                  },
                  { lead: 'Totals:', text: 'money owed to you and by you, to the cent.' },
                  {
                    lead: 'Samples:',
                    text: 'fifty records, compared by eye, including the strangest ones.',
                  },
                  {
                    lead: 'A signature:',
                    text: 'the person who owns the data agrees that it is right.',
                  },
                ],
              },
              {
                heading: 'The day of the switch',
                useCase: { id: 'switch-day', name: 'Switching over on a weekend' },
                text: 'Decide these in advance, while everyone is calm:',
                points: [
                  {
                    lead: 'When the old system stops:',
                    text: 'nobody adds records after this time, or they will be missed.',
                  },
                  {
                    lead: 'The point of no return:',
                    text: 'an hour by which you go ahead, or go back and try another day.',
                  },
                  { lead: 'Who decides:', text: 'one person, who can be reached by phone.' },
                  {
                    lead: 'How long to keep the old system:',
                    text: 'read-only, until after the next year-end at least. Ask your accountant what the law requires.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'How long does a data migration take?',
                answer:
                  'The final move may take only hours. Most of the time goes into the weeks before, for matching fields, cleaning records, and practice runs. Messy data adds more time than large data.',
              },
              {
                question: 'Can we move the data in stages?',
                answer:
                  'Yes, and for a large system it is often safer. Old and new then have to share records for a while, which is extra work to build and remove again.',
              },
              {
                question: 'How is our data kept safe during the move?',
                answer:
                  'Agree on this before you share anything: who has access, where copies are kept, and when they are deleted. Practice runs can use data with names and account numbers changed.',
              },
            ],
            next: {
              heading: 'Next step: tell us what you are leaving',
              text: 'Send us the name of the old system, roughly how many records it holds, and where you want to go.',
              link: '/contact',
              label: 'Tell us about your project',
            },
          },
        ],
        sections: [
          {
            heading: 'Is it time?',
            text: 'Old does not mean bad. If a system is stable, secure, and easy to support, leave it alone. These are better reasons to act than age:',
            checklist: {
              none: 'Nothing checked? Leave it running, keep good backups, and look again next year.',
              some: 'Your risk is growing. Planning now is cheaper than replacing it in an emergency.',
            },
            points: [
              { text: 'Only one or two people know how to fix it.' },
              {
                text: 'It runs on a version of Windows or a database that no longer gets security fixes.',
              },
              { text: 'Small changes take weeks, or are avoided completely.' },
              { text: 'Staff keep spreadsheets because the system cannot do what they need.' },
            ],
          },
          {
            heading: 'Four choices, not one',
            text: 'You do not always need to rebuild. Different parts of the same system can take different routes:',
            table: {
              caption: 'Ways to deal with an old system, compared',
              columns: ['Choice', 'Good when', 'The risk'],
              rows: [
                [
                  'Leave it',
                  'It works, and little depends on it',
                  'Knowledge and support keep shrinking',
                ],
                [
                  'Move it as it is',
                  'The hardware or hosting is the only problem',
                  'You keep the old problems in a new place',
                ],
                [
                  'Rebuild it in pieces',
                  'The business depends on it and it must change',
                  'Old and new have to stay in step for a while',
                ],
                [
                  'Buy a replacement',
                  'What it does is no longer special to you',
                  'You have to work the way the new tool does',
                ],
              ],
            },
          },
          {
            heading: 'Why one piece at a time',
            numbered: true,
            text: 'Replacing everything in one weekend is where many of these projects go wrong. Smaller moves are easier to check and to undo:',
            points: [
              {
                lead: 'Start where it hurts.',
                text: 'Choose a part that people complain about and that can stand alone.',
              },
              {
                lead: 'Keep both in step.',
                text: 'The new part sends its data to the old system, so nothing else notices.',
              },
              {
                lead: 'Compare the results.',
                text: 'Run both, and explain every difference before you switch.',
              },
              {
                lead: 'Turn the old part off.',
                text: 'Keep a copy you can read, for audits and old questions.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'How long does it take?',
            answer:
              'It depends on the size and how much is undocumented. Moving one piece first gives you a real answer: you see how long it took, and can plan the rest from that.',
          },
          {
            question: 'Will our staff have to stop working?',
            answer:
              'They should not have to. The old system stays on until each new part has been checked, and the final switch can be planned for a quiet time.',
          },
          {
            question: 'We have no documentation. Is that a problem?',
            answer:
              'It is common. The code, the data, and the people who use it every day can tell us most of what we need. It does add time at the start.',
          },
        ],
      },
      {
        slug: 'software-consulting-services',
        name: 'Software consulting',
        seo: {
          title: 'Software consulting services',
          description:
            'Software consulting services for US businesses: a second opinion, a software review, or a plan you can use, before you spend money on building anything.',
          keywords: [
            'software consulting services',
            'software development consulting',
            'technology consulting services',
            'software consulting company',
            'small business it consulting',
          ],
        },
        summary:
          'Advice before you spend: a review, a plan, or a second opinion, in plain language.',
        slip: {
          title: 'Software review',
          rows: [
            ['Problems found', '14'],
            ['Can wait', '11'],
            ['Need a new system', 'No'],
          ],
          status: '3 to fix first',
          attention: true,
        },
        problem:
          'Big software decisions are often made with advice from the company that is selling something. You need someone to explain the choices, the cost, and the risks before you sign.',
        steps: [
          'You tell us the decision you have to make, and by when.',
          'We talk to your people, and look at the software and the numbers.',
          'You get a short written answer: what to do, why, and what it may cost.',
        ],
        support:
          'It often comes first, and sometimes the advice is to buy a product, or to change nothing.',
        features: [
          'A written recommendation, not only a meeting',
          'Costs and risks for each choice',
          'No paid partnerships with software companies',
        ],
        guides: [
          {
            slug: 'software-audit',
            name: 'Reviewing software you have',
            seo: {
              title: 'Software audit and code review',
              description:
                'What a software audit covers, what you get, and how to prepare. For companies with software that is slow, risky, late, or about to change hands.',
              keywords: [
                'software audit',
                'code review services',
                'technical due diligence',
                'software architecture consulting',
              ],
            },
            summary: 'Find out what you really have, what is at risk, and what to fix first.',
            sections: [
              {
                heading: 'When software feels risky',
                useCase: {
                  id: 'risky',
                  name: 'Software that is slow, breaks often, or worries you',
                },
                text: 'People usually know that something is wrong, but not what. A review turns a bad feeling into a list. We look at:',
                points: [
                  {
                    lead: 'Security:',
                    text: 'who can get in, what they can see, and which parts no longer get fixes.',
                  },
                  {
                    lead: 'Speed:',
                    text: 'where the time goes, and if it is the code, the database, or the server.',
                  },
                  {
                    lead: 'Backups:',
                    text: 'not only if they exist, but if anyone has tried to restore one.',
                  },
                  {
                    lead: 'Ease of change:',
                    text: 'how long a small change takes, and how often it breaks something else.',
                  },
                ],
              },
              {
                heading: 'When a project is late',
                useCase: { id: 'late-project', name: 'A project that is late or over budget' },
                text: 'The aim is to find out what can still be saved, not who to blame:',
                points: [
                  {
                    lead: 'What works today:',
                    text: 'we run it, and compare it with what was promised.',
                  },
                  {
                    lead: 'What is left:',
                    text: 'the real list, which is often longer than the one in the last report.',
                  },
                  {
                    lead: 'Why it slowed down:',
                    text: 'unclear decisions are as common as bad code.',
                  },
                  {
                    lead: 'Your choices:',
                    text: 'continue, make it smaller, change teams, or stop.',
                  },
                ],
              },
              {
                heading: 'When a company is for sale',
                useCase: { id: 'buying-a-company', name: 'Buying a company, or selling yours' },
                text: 'If software is part of what is being bought, someone should look inside. This is called technical due diligence:',
                table: {
                  caption: 'What technical due diligence checks',
                  columns: ['Check', 'What it can show'],
                  rows: [
                    [
                      'Who owns the code',
                      'Parts written by a contractor with no agreement in place',
                    ],
                    ['Who understands it', 'One person, who may leave after the sale'],
                    [
                      'What it is built from',
                      'Free components with license terms that do not suit you',
                    ],
                    ['What it costs to run', 'A cloud bill that grows faster than sales'],
                    ['What has been put off', 'Upgrades that the buyer will have to pay for'],
                  ],
                },
              },
              {
                heading: 'What you get',
                useCase: { id: 'report', name: 'Knowing what the report will look like' },
                text: 'A long report that nobody reads is no use. Ours should answer four questions:',
                points: [
                  {
                    lead: 'How bad is it?',
                    text: 'one page, for people who do not write software.',
                  },
                  {
                    lead: 'What comes first?',
                    text: 'every problem, in order, with the risk of leaving it.',
                  },
                  {
                    lead: 'How much work is it?',
                    text: 'small, medium, or large for each one, so you can plan.',
                  },
                  {
                    lead: 'How do we know?',
                    text: 'the evidence, so your own developers can check it.',
                  },
                ],
              },
              {
                heading: 'How to prepare',
                numbered: true,
                useCase: { id: 'prepare', name: 'Getting ready for a review' },
                text: 'A little preparation saves days:',
                points: [
                  {
                    lead: 'Find the code.',
                    text: 'And check that it is the version you are running. Sometimes it is not.',
                  },
                  {
                    lead: 'List the accounts.',
                    text: 'Hosting, web address, email, and app stores, and who can sign in.',
                  },
                  {
                    lead: 'Write down the complaints.',
                    text: 'The ten things people grumble about most.',
                  },
                  {
                    lead: 'Tell the people who built it.',
                    text: 'Explain that it is about the software, not about them.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Is this the same as a software license audit?',
                answer:
                  'No. A license audit counts whether you have paid for the software you use. We review software that was built for you: its code, security, and design.',
              },
              {
                question: 'Will the report tell us to rebuild everything?',
                answer:
                  'Rarely. Most systems need some urgent fixes and a plan for the rest. If a rebuild really is the cheaper way, the report shows the reasons.',
              },
              {
                question: 'Is this a security test?',
                answer:
                  'Only in part. We read the code and the settings for common problems. If you need a formal penetration test, for a customer or an insurer, ask a company that specializes in it.',
              },
            ],
            next: {
              heading: 'If the system is simply too old',
              text: 'A review often ends with the same question: fix it, or replace it? See how to decide, one piece at a time.',
              link: '/technology/legacy-application-modernization',
              label: 'See legacy modernization',
            },
          },
          {
            slug: 'software-selection',
            name: 'Choosing what to buy or build',
            seo: {
              title: 'Software and ERP selection consulting',
              description:
                'How to choose business software or an ERP: write down your needs, compare fairly, see past the sales demo, and work out the full five-year cost.',
              keywords: [
                'software selection consulting',
                'erp selection consultant',
                'erp consulting services',
                'build vs buy software',
              ],
            },
            summary:
              'How to compare products, see past the sales demo, and know when to build your own.',
            sections: [
              {
                heading: 'Start with the work, not the product',
                numbered: true,
                useCase: { id: 'needs', name: 'Working out what you really need' },
                text: 'If you begin with products, every one of them looks useful. Begin here:',
                points: [
                  {
                    lead: 'Describe ten real tasks.',
                    text: 'The way they happen now, with the exceptions.',
                  },
                  {
                    lead: 'Mark what you cannot live without.',
                    text: 'If everything is marked, nothing is. Aim for a third.',
                  },
                  {
                    lead: 'List what it must connect to.',
                    text: 'Accounting, your website, the bank, and sign-in.',
                  },
                  { lead: 'Agree on who decides.', text: 'Before the first demo, not after it.' },
                ],
              },
              {
                heading: 'Buy, build, or both',
                useCase: { id: 'build-or-buy', name: 'Deciding whether to buy or build' },
                text: 'It is not always one or the other. Many companies buy the common parts and build the part that makes them different:',
                table: {
                  caption: 'Buying software, building it, or doing both',
                  columns: ['Choice', 'Good when', 'Watch out for'],
                  rows: [
                    [
                      'Buy',
                      'Other companies do this job the same way',
                      'Paying per user, forever, and changing how you work',
                    ],
                    [
                      'Build',
                      'The way you do it is why customers choose you',
                      'You need a budget to look after it every year',
                    ],
                    [
                      'Buy and connect',
                      'Good products cover most of it',
                      'The connections are software too, and need care',
                    ],
                    [
                      'Change nothing',
                      'The problem is small, or is not about software',
                      'Check again in a year',
                    ],
                  ],
                },
              },
              {
                heading: 'Seeing past the sales demo',
                useCase: { id: 'demos', name: 'Sitting through demos that all look perfect' },
                text: 'A demo shows the product on its best day. Make every company do the same test:',
                points: [
                  {
                    lead: 'Your tasks, your data:',
                    text: 'send three of your ten tasks in advance, including an awkward one.',
                  },
                  {
                    lead: 'Ask to see it, not hear it:',
                    text: '“It can do that” and “let me show you” are different answers.',
                  },
                  {
                    lead: 'Ask what is extra:',
                    text: 'which of the things you just saw are not in the price?',
                  },
                  {
                    lead: 'Call a customer like you:',
                    text: 'same size, same industry, and not chosen for being the happiest.',
                  },
                ],
              },
              {
                heading: 'The cost over five years',
                useCase: {
                  id: 'five-years',
                  name: 'Comparing prices that are impossible to compare',
                },
                text: 'The monthly price is only one part. Put all of these in one table, for every choice:',
                points: [
                  {
                    lead: 'Users:',
                    text: 'at the number you expect in five years, not the number today.',
                  },
                  {
                    lead: 'Setup:',
                    text: 'moving your data, connecting other systems, and training.',
                  },
                  {
                    lead: 'Your own time:',
                    text: 'the hours your staff will spend, which no quote includes.',
                  },
                  { lead: 'Price increases:', text: 'ask what the contract allows at renewal.' },
                  {
                    lead: 'Support:',
                    text: 'which level is included, and how fast they must answer.',
                  },
                  {
                    lead: 'Leaving:',
                    text: 'how you get your data out, in what format, and at what cost.',
                  },
                ],
              },
              {
                heading: 'Choosing an ERP',
                useCase: { id: 'erp', name: 'Replacing or buying an ERP' },
                text: 'An ERP touches nearly everyone, so a mistake is expensive. A few extra rules:',
                points: [
                  {
                    lead: 'The installer matters as much as the product:',
                    text: 'meet the people who will do the work, not only the sales team.',
                  },
                  {
                    lead: 'Change as little as possible:',
                    text: 'each custom change has to be checked at every upgrade.',
                  },
                  {
                    lead: 'Start with finance and stock:',
                    text: 'add the rest when those two are right.',
                  },
                  {
                    lead: 'Avoid your busy season:',
                    text: 'and leave a month free after the launch.',
                  },
                ],
              },
            ],
            questions: [
              {
                question: 'Do software companies pay you to recommend them?',
                answer:
                  'No. We have no paid partnerships with software companies, so nobody pays us when you choose their product. Ask every consultant this question, and get the answer in writing.',
              },
              {
                question: 'How many products should we compare?',
                answer:
                  'Look at many on paper, and no more than three or four in a demo. After that, people stop remembering which one did what.',
              },
              {
                question: 'Can you help after we choose?',
                answer:
                  'Yes. We can connect the new product to your other systems, move the data, or build the part that it does not cover.',
              },
            ],
            next: {
              heading: 'Next step: tell us what you are choosing',
              text: 'Send us the decision, the products you are looking at, and the date you need an answer.',
              link: '/contact',
              label: 'Tell us about your project',
            },
          },
        ],
        sections: [
          {
            heading: 'Questions we can help you answer',
            text: 'Most consulting work starts with one of these:',
            points: [
              {
                lead: 'Should we build or buy?',
                text: 'We compare real products with the cost of your own, over several years.',
              },
              {
                lead: 'Is this quote fair?',
                text: 'We look for what is missing, and for what you do not need.',
              },
              {
                lead: 'Why is this project late?',
                text: 'We look at the plan, the code, and how decisions are made.',
              },
              {
                lead: 'Which cloud, and how much?',
                text: 'AWS, Azure, or Google Cloud, and what your monthly bill should look like.',
              },
              {
                lead: 'What do we do with the old system?',
                text: 'Leave it, move it, rebuild it, or replace it.',
              },
              { lead: 'Where do we start?', text: 'Ten ideas, one budget. We put them in order.' },
            ],
          },
          {
            heading: 'Three ways to work with us',
            text: 'Choose the smallest one that answers your question:',
            table: {
              caption: 'Ways to use our consulting services',
              columns: ['Way', 'Good for', 'What you get'],
              rows: [
                [
                  'One question',
                  'A decision you have to make soon',
                  'A call, and a short written answer',
                ],
                [
                  'A review',
                  'Software or a project that worries you',
                  'A report with the problems in order, and what to do first',
                ],
                [
                  'Regular advice',
                  'Companies with no technical manager',
                  'Someone to ask before each decision, and to check what vendors tell you',
                ],
              ],
            },
          },
          {
            heading: 'Do you need a consultant?',
            text: 'Not always. Someone on your own team may already know the answer. Check what is true for you:',
            checklist: {
              none: 'Nothing checked? Ask your own team first. It is free, and they know the business.',
              some: 'An outside opinion could save you money here.',
            },
            points: [
              { text: 'We are about to sign a large software contract.' },
              { text: 'Two vendors are telling us opposite things.' },
              { text: 'Nobody here can judge if the technical advice we get is good.' },
              { text: 'We have spent a lot on a project and have little to show for it.' },
            ],
          },
          {
            heading: 'How to get good advice from anyone',
            text: 'These apply to us too:',
            points: [
              {
                lead: 'Ask who earns from the answer.',
                text: 'We have no paid partnerships with software companies. We do build software, so ask us to show why building is better than buying.',
              },
              {
                lead: 'Ask for the other choices.',
                text: 'A recommendation should say what was turned down, and why.',
              },
              {
                lead: 'Ask what would change their mind.',
                text: 'If nothing would, it is not advice.',
              },
              {
                lead: 'Get it in writing.',
                text: 'You should be able to give it to another company and have them understand it.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Who will we work with?',
            answer:
              'A senior consultant based in the United States. You speak to the person who does the work, and the same person explains the answer to your team.',
          },
          {
            question: 'Do we have to hire you to build it afterward?',
            answer:
              'No. The advice is a separate piece of work. You can build it with your own team, with another company, with us, or not at all.',
          },
          {
            question: 'What does consulting cost?',
            answer:
              'It depends on the question. One decision takes much less time than a review of a large system. We agree on the price and on what you will get before we start.',
          },
          {
            question: 'Do you need access to our systems?',
            answer:
              'Not for every question. For a review, we usually need to read the code and see the software running. We agree on who has access, and when it ends, before you share anything.',
          },
        ],
      },
    ],
  },
];

/** Who we build for. Technology, below, is what we do for them. */
export const INDUSTRIES = SERVICES.filter((service) => !service.technology);
export const MAIN_SERVICES = INDUSTRIES.filter((service) => !service.other);
export const OTHER_SERVICES = INDUSTRIES.filter((service) => service.other);
export const TECHNOLOGY = SERVICES.find((service) => service.technology)!;
