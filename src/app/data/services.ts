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
  /** Describes the picture, for screen readers and image search. */
  imageAlt: string;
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
    imageAlt: 'Store shelves with boxes, and a stock list on a phone',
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
        sections: [
          {
            heading: 'Why the count is wrong',
            text: 'Better software will not help if the reasons stay the same. These are the usual ones:',
            points: [
              {
                lead: 'Deliveries accepted without counting:',
                text: 'the supplier sent 46, the paper said 48, and nobody checked.',
              },
              {
                lead: 'Sales under the wrong item:',
                text: 'six blue mugs rung up as six green ones.',
              },
              {
                lead: 'Broken, used, or given away:',
                text: 'gone from the shelf, but not from the system.',
              },
              {
                lead: 'Stock on the move:',
                text: 'it left one store on Monday and arrives at the other on Wednesday. Where is it on Tuesday?',
              },
            ],
          },
          {
            heading: 'One item, five kinds of “in stock”',
            text: 'A single number is not enough. The app should know which of these it is:',
            table: {
              caption: 'The different states an item in stock can be in',
              columns: ['State', 'What it means', 'Can you sell it?'],
              rows: [
                ['Available', 'On the shelf, and not promised to anyone', 'Yes'],
                ['Reserved', 'Paid for online, and waiting to ship', 'No'],
                [
                  'On the way',
                  'Between stores, or coming from a supplier',
                  'Only if you say when it arrives',
                ],
                ['To be checked', 'Returned, or just delivered', 'Not yet'],
                ['Damaged', 'Waiting to be sent back or written off', 'No'],
              ],
            },
          },
          {
            heading: 'When to reorder',
            text: 'You do not need a clever forecast to start. This sum works for most items. The numbers are an example:',
            table: {
              caption: 'An example of working out when to reorder an item',
              columns: ['Step', 'Example'],
              rows: [
                ['Sold in a day, on average', '4'],
                ['Days until a new delivery arrives', '10'],
                ['Sold while you wait', '40'],
                ['Extra, in case the delivery is late', '12'],
                ['Reorder when you have', '52 left'],
              ],
            },
          },
          {
            heading: 'Counting without closing the store',
            numbered: true,
            text: 'One big count a year finds problems too late. Count a little every week:',
            points: [
              {
                lead: 'Start with what matters.',
                text: 'The products that bring in most of your sales, once a month.',
              },
              {
                lead: 'Count a small area.',
                text: 'Twenty minutes, before the store opens, with a phone as the scanner.',
              },
              {
                lead: 'Look for the reason.',
                text: 'Do not only correct the number. Ask why it was wrong.',
              },
              { lead: 'Count the rest slowly.', text: 'Every item at least twice a year.' },
            ],
          },
        ],
        questions: [
          {
            question: 'My store system already counts stock. Why add this?',
            answer:
              'If you have one store and one website from the same company, you may not need it. It helps when you sell in several places that do not share a count, or when you buy in cases and sell single items.',
          },
          {
            question: 'Do we need special scanners?',
            answer:
              'Not to start. A phone camera is fine for receiving small deliveries and checking shelves. If someone scans all day, a real scanner is faster and worth the money.',
          },
          {
            question: 'How quickly does the count update?',
            answer:
              'Usually within a minute or so of a sale, if your sales systems allow it. Some only share changes every few minutes, so we suggest keeping one or two items in reserve for your fastest sellers.',
          },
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
        sections: [
          {
            heading: 'What the app does, and what people do',
            text: 'The aim is not to remove people. It is to keep them for the orders that need thought:',
            table: {
              caption: 'Which order steps can be automatic and which need a person',
              columns: ['Step', 'The app', 'A person'],
              rows: [
                ['Order arrives', 'Adds it to one list, from every channel', 'Nothing'],
                ['Check', 'Confirms payment, stock, and address', 'Looks at the ones that fail'],
                ['Choose a place', 'Picks the store or warehouse', 'Changes it when needed'],
                ['Pack', 'Prints the slip and the label', 'Packs, and scans each item'],
                ['Ship', 'Sends the tracking number', 'Hands it to the carrier'],
                ['Problem', 'Puts it in a list, with the reason', 'Calls the customer'],
              ],
            },
          },
          {
            heading: 'Orders that should stop and wait',
            text: 'Write down your own list of exceptions. These are common:',
            points: [
              {
                lead: 'An odd address:',
                text: 'no apartment number, or a ZIP code that does not match the state.',
              },
              {
                lead: 'A possible fraud:',
                text: 'a large first order, sent overnight, to a different address from the card.',
              },
              {
                lead: 'Part of it is missing:',
                text: 'ship what you have, or wait? Decide by value, or ask the customer.',
              },
              {
                lead: 'Special items:',
                text: 'engraved, fragile, very heavy, or not allowed in some states.',
              },
            ],
          },
          {
            heading: 'Shipping dates are a promise',
            text: 'In the US, a federal rule covers orders placed online, by phone, or by mail. Automatic messages help you follow it:',
            points: [
              {
                lead: 'Say a time you can keep:',
                text: 'if you say nothing, you need a good reason to believe you can ship within 30 days.',
              },
              {
                lead: 'Speak first if you are late:',
                text: 'you must offer the customer a choice: wait, or cancel for a refund.',
              },
              {
                lead: 'A status page is not enough:',
                text: 'send a message, because the customer may not look.',
              },
              {
                lead: 'Keep the record:',
                text: 'what you promised, what you sent, and when. If there is a complaint, you have to show it.',
              },
            ],
          },
          {
            heading: 'Which location should ship?',
            text: 'With more than one place to ship from, a few rules in the right order do the job:',
            points: [
              {
                lead: 'One box first:',
                text: 'a place that has everything beats two half orders.',
              },
              { lead: 'Then the nearest:', text: 'usually cheaper, and a day or two faster.' },
              {
                lead: 'Protect the store:',
                text: 'do not send the last one from a shelf where someone may walk in to buy it.',
              },
              {
                lead: 'Respect the staff:',
                text: 'a small store can pack ten orders a day, not a hundred.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'How many orders make this worthwhile?',
            answer:
              'It depends on the time each one takes. If you ship ten simple orders a day, your store platform is probably enough. If staff copy details between systems for an hour or more each day, it is worth working out.',
          },
          {
            question: 'Can it compare shipping prices?',
            answer:
              'Yes. Shipping services can return prices from several carriers for the size and weight of the box. That only works if your product weights are right, so we check those first.',
          },
          {
            question: 'What happens when the internet or a system goes down?',
            answer:
              'Orders wait in line and continue when it is back. Your team should also be able to print a list of today’s orders, so the packing table does not stop.',
          },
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
        sections: [
          {
            heading: 'Write your rules before the software',
            text: 'The app can only be as clear as your policy. Answer these first. The examples are only examples:',
            table: {
              caption: 'Questions a retail returns policy should answer',
              columns: ['Question', 'Example answer'],
              rows: [
                [
                  'How long do customers have?',
                  '30 days from delivery, and until January 31 for holiday gifts',
                ],
                ['In what condition?', 'Unused, with the tags on'],
                ['Who pays for shipping?', 'We do, if it was our mistake'],
                ['Money, exchange, or credit?', 'The customer chooses'],
                ['What cannot come back?', 'Opened cosmetics, and items made to order'],
                ['When does the money arrive?', 'Within five working days of the item reaching us'],
              ],
            },
          },
          {
            heading: 'What happens to the item',
            text: 'A return is not finished when the money goes back. Someone has to decide, quickly, where the item goes:',
            points: [
              {
                lead: 'Back on the shelf:',
                text: 'checked, tagged again, and counted the same day.',
              },
              { lead: 'Sold for less:', text: 'opened or marked, with a price that says so.' },
              {
                lead: 'Back to the supplier:',
                text: 'faulty items, sent in a batch with a claim, before the supplier’s deadline.',
              },
              {
                lead: 'Thrown away or donated:',
                text: 'recorded, so that your stock and your accounts agree.',
              },
            ],
          },
          {
            heading: 'Turning refunds into exchanges',
            text: 'An exchange keeps the sale. Offer it, but never hide the refund:',
            points: [
              {
                lead: 'Ask the reason first:',
                text: '“too small” should show the next size, if you have it.',
              },
              {
                lead: 'Hold the new item:',
                text: 'so it is not sold while the old one is in the mail.',
              },
              {
                lead: 'Settle the difference:',
                text: 'the app charges or refunds the gap between the two prices.',
              },
            ],
          },
          {
            heading: 'What your returns are telling you',
            text: 'The reasons are free advice. Read them once a month:',
            points: [
              {
                lead: '“Not as described”:',
                text: 'the photo or the text is wrong. Fix the page, not the customer.',
              },
              { lead: '“Too small”, again and again:', text: 'add a note about the size.' },
              { lead: '“Arrived broken”:', text: 'look at the box, the padding, and the carrier.' },
              {
                lead: 'One supplier stands out:',
                text: 'now you have the numbers for that conversation.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Can customers return online orders in a store?',
            answer:
              'Yes, if the store can find the order. Staff scan the code from the customer’s email, check the item, and start the refund to the original card.',
          },
          {
            question: 'Are we required to accept returns?',
            answer:
              'It depends on your state and on the reason. Many states only require you to show your policy clearly, and faulty goods are a separate matter. Ask your attorney, and put the policy where people see it before they pay.',
          },
          {
            question: 'Can it stop people who abuse returns?',
            answer:
              'It can show a pattern, such as many returns from one address. Let a person decide what to do, because good customers sometimes return a lot too.',
          },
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
    imageAlt: 'A signed form, a rising chart, and stacks of coins',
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
        sections: [
          {
            heading: 'What to ask each kind of client',
            text: 'One long form for everyone means that most questions do not apply. Start from the service. These lists are a starting point:',
            table: {
              caption: 'Examples of what to collect from new accounting clients',
              columns: ['New client', 'Ask for', 'Often forgotten'],
              rows: [
                [
                  'Personal tax return',
                  'Last year’s return, ID, income forms, bank details for a refund',
                  'Changes in the family, or a move to another state',
                ],
                [
                  'Business bookkeeping',
                  'EIN, bank and card access, last year’s books',
                  'Loans, leases, and apps that take payments',
                ],
                [
                  'Payroll',
                  'State tax accounts, pay dates, employee forms',
                  'Workers in other states',
                ],
                [
                  'Financial planning',
                  'Accounts, insurance, goals, and a view on risk',
                  'Old retirement plans from past jobs',
                ],
              ],
            },
          },
          {
            heading: 'Before you say yes',
            text: 'Some checks should happen before the welcome email. The app can hold the next step until they are done:',
            points: [
              { lead: 'Who they are:', text: 'an ID for a person, or the owners of a business.' },
              {
                lead: 'Conflicts:',
                text: 'do you already act for a partner, a former partner, or a competitor?',
              },
              {
                lead: 'The engagement letter:',
                text: 'what you will do, what you will not do, and the fee. No signature, no work.',
              },
              {
                lead: 'The last accountant:',
                text: 'permission to contact them, and the reason for the change.',
              },
            ],
          },
          {
            heading: 'The first two weeks',
            numbered: true,
            text: 'New clients are most nervous right after they sign. A clear plan helps:',
            points: [
              {
                lead: 'Day 1: a welcome.',
                text: 'One link, one name to contact, and what happens next.',
              },
              {
                lead: 'Day 3: a check.',
                text: 'If nothing has been filled in, a person calls. Not another email.',
              },
              {
                lead: 'Week 1: set up.',
                text: 'Access is tested, and the first questions are answered.',
              },
              {
                lead: 'Week 2: a small result.',
                text: 'Something useful, such as a tidy list of accounts. It shows the work has started.',
              },
            ],
          },
          {
            heading: 'Where it usually stalls',
            text: 'Look at your last five new clients. It was probably one of these:',
            points: [
              {
                lead: 'Bank access:',
                text: 'the client does not know how to add you. Send pictures for their bank.',
              },
              {
                lead: 'One missing signature:',
                text: 'from a husband, wife, or business partner who was never told.',
              },
              {
                lead: 'Everything at once:',
                text: 'forty questions on day one. Ask for ten, and then the rest.',
              },
              {
                lead: 'Nobody owns it:',
                text: 'sales thinks it is done, and the accountant has not heard yet.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Does our practice software already do this?',
            answer:
              'It might. Several have onboarding forms and e-signatures. Try yours with two real clients first. Custom onboarding helps when each service needs its own steps, or when answers have to reach several systems.',
          },
          {
            question: 'Can clients sign the engagement letter online?',
            answer:
              'Yes, through an e-signature service, and the signed copy is filed with the client. Some tax forms have their own rules for electronic signatures, so those are handled separately.',
          },
          {
            question: 'How do we ask for Social Security numbers safely?',
            answer:
              'Only on a secure page, never by email or text, and only when you need them. Inside your firm, show the full number only to people who have to use it.',
          },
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
        sections: [
          {
            heading: 'An example checklist for a personal tax return',
            text: 'A list made for the client works better than “please send your tax documents.” Start from what they sent last year:',
            table: {
              caption:
                'Documents to request for a personal tax return, and when they usually arrive',
              columns: ['Document', 'Comes from', 'Usually arrives'],
              rows: [
                ['W-2', 'Employer', 'By the end of January'],
                [
                  '1099 forms',
                  'Banks, brokers, and customers',
                  'January to March, sometimes corrected later',
                ],
                ['1098', 'Mortgage company', 'By early February'],
                ['K-1', 'Partnerships, S corporations, and trusts', 'Often not before March'],
                ['Receipts and mileage', 'The client', 'When you ask, so ask early'],
              ],
            },
          },
          {
            heading: 'Ask in a way that gets an answer',
            text: 'Most delays come from the question, not the client:',
            points: [
              {
                lead: 'Name the thing:',
                text: '“December statement for the checking account ending 4471” is hard to get wrong.',
              },
              { lead: 'Show a picture:', text: 'many people do not know what a K-1 looks like.' },
              {
                lead: 'Allow “I do not have this”:',
                text: 'it is an answer, and it stops the reminders.',
              },
              {
                lead: 'Check at the door:',
                text: 'a blurred photo or the wrong year is refused at once, not three weeks later.',
              },
            ],
          },
          {
            heading: 'Reminders that do not annoy',
            text: 'You want the file, and you want to keep the client:',
            points: [
              { lead: 'Only what is missing:', text: 'never the whole list again.' },
              {
                lead: 'Less often, not more:',
                text: 'after three days, then a week, then a call from a person.',
              },
              {
                lead: 'Say why the date matters:',
                text: '“after March 20 we will need to file an extension” works better than “urgent.”',
              },
              {
                lead: 'Stop at once:',
                text: 'when the file arrives, the client should hear “thank you”, not another reminder.',
              },
            ],
          },
          {
            heading: 'Keeping client files safe',
            text: 'Tax preparers are covered by a federal rule on protecting customer information, the FTC Safeguards Rule. Some parts do not apply to very small firms. Among other things, it asks for:',
            points: [
              {
                lead: 'A written security plan:',
                text: 'that fits your firm, with someone responsible for it.',
              },
              {
                lead: 'Two steps to sign in:',
                text: 'for anyone who can reach customer information.',
              },
              {
                lead: 'Encryption:',
                text: 'when files are stored, and when they are sent. Ordinary email attachments do not do this well.',
              },
              {
                lead: 'Deleting on time:',
                text: 'within two years of last using the information for the customer, unless you have a legal or business reason to keep it.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Is a shared folder not enough?',
            answer:
              'For a few organized clients, it can be. A folder cannot tell you what is missing, send reminders, or stop a client from deleting a file. Those are the reasons firms move on.',
          },
          {
            question: 'Will older clients be able to use it?',
            answer:
              'Most can, if there is no app to install and they can take a photo with their phone. For the rest, staff can scan paper into the same checklist.',
          },
          {
            question: 'Can it read the documents for us?',
            answer:
              'Partly. Software can recognize a W-2 and read the numbers, and it makes mistakes. Use it to sort files and fill in a first draft that a person checks.',
          },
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
        sections: [
          {
            heading: 'Five numbers to start with',
            text: 'A dashboard with forty charts is not read. Most firms can start with these:',
            table: {
              caption: 'Useful first numbers for an accounting firm dashboard',
              columns: ['Number', 'The question it answers', 'Usually comes from'],
              rows: [
                [
                  'Jobs due in the next two weeks',
                  'Who needs help now?',
                  'Practice or job software',
                ],
                ['Jobs waiting on the client', 'Who should we call?', 'Document collection'],
                [
                  'Work done but not billed',
                  'How much money is sitting still?',
                  'Time records and invoices',
                ],
                [
                  'Billed against time spent',
                  'Which clients are worth it?',
                  'Time records and invoices',
                ],
                ['Invoices more than 30 days late', 'Who has not paid us?', 'Accounting software'],
              ],
            },
          },
          {
            heading: 'Agree on the words first',
            text: 'Two partners can argue for an hour about one number, and both be right. Write down what each one means:',
            points: [
              { lead: '“Done”:', text: 'finished, reviewed, or filed? Pick one.' },
              {
                lead: '“This month”:',
                text: 'when the work was done, when it was billed, or when it was paid?',
              },
              { lead: '“A client”:', text: 'is a family with three returns one client, or three?' },
              {
                lead: 'Who decides:',
                text: 'one person owns each number, and answers questions about it.',
              },
            ],
          },
          {
            heading: 'Different people, different views',
            text: 'Show each person what they can act on, and not much more:',
            points: [
              {
                lead: 'Partners:',
                text: 'money, risk, and the few clients that need a conversation.',
              },
              { lead: 'Managers:', text: 'deadlines, and who has too much or too little to do.' },
              { lead: 'Staff:', text: 'their own list for today. Not a ranking against others.' },
              { lead: 'Clients:', text: 'their own progress, and what they still owe you.' },
            ],
          },
          {
            heading: 'From a spreadsheet to a dashboard',
            numbered: true,
            text: 'The spreadsheet you have now is a good plan. Use it:',
            points: [
              {
                lead: 'Keep the two reports that people read.',
                text: 'Ask who would complain if each one stopped.',
              },
              {
                lead: 'Trace every number.',
                text: 'Which system it comes from, and who corrects it on the way.',
              },
              {
                lead: 'Run both for a month.',
                text: 'When they differ, find out why. It is often the spreadsheet.',
              },
              {
                lead: 'Then turn the old one off.',
                text: 'Two versions of the truth are worse than one.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Should we use Power BI or a similar tool?',
            answer:
              'Often, yes. If your numbers are already in one or two systems that it can read, it will cost less than custom work. The hard part is usually collecting and cleaning the numbers, and we can do that part alone.',
          },
          {
            question: 'How fresh are the numbers?',
            answer:
              'Once a night is enough for most firms, and simpler to run. Each number should show when it was last updated, so nobody has to guess.',
          },
          {
            question: 'What if the data in our systems is wrong?',
            answer:
              'The dashboard will show it, and that is useful. Plan a few weeks of corrections at the start, and fix mistakes in the system they came from, not in the dashboard.',
          },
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
    imageAlt: 'A megaphone beside a chart on a screen',
    summary: 'Give your team one place to follow leads and report results to clients.',
    intro:
      'Agencies often do the work in one tool, track it in another, and report on it in a third. We build apps that join those steps, so your team spends its time on client work and not on copying data.',
    together:
      'Content brings in leads, lead tracking shows which ones became customers, and client reports show the result. With all three connected, you can see which piece of work led to which customer.',
    sections: [
      {
        heading: 'Five clients or fifty? The problems change',
        text: 'What slows an agency down depends on its size. Find the column closest to you:',
        table: {
          caption: 'How agency problems change with the number of clients',
          columns: ['', 'Up to 10 clients', 'More than 10 clients'],
          rows: [
            ['Leads', 'In one person’s inbox', 'In several tools, and nobody sees them all'],
            ['Approvals', 'A quick message', 'Waiting on many people at once'],
            ['Reports', 'A few hours a month', 'Days, every month'],
            ['Profit', 'Easy to feel', 'Hard to see which clients make money'],
            ['First thing to fix', 'One shared list of work', 'Reports, or approvals'],
          ],
        },
      },
      {
        heading: 'Where an agency’s time goes missing',
        text: 'These rarely appear on an invoice, but you pay for them:',
        points: [
          {
            lead: 'Extra work:',
            text: 'small requests that nobody writes down, and nobody bills.',
          },
          {
            lead: 'Waiting:',
            text: 'finished work that sits for a week because one person has not looked at it.',
          },
          {
            lead: 'Copying numbers:',
            text: 'from five tools into a slide, for every client, every month.',
          },
          {
            lead: 'Looking for things:',
            text: 'the latest logo, the right password, the approved version.',
          },
        ],
      },
      {
        heading: 'Ready-made or custom?',
        text: 'There are many good agency tools, and you should try them first. Then check what is true for you:',
        checklist: {
          none: 'Nothing checked? Stay with ready-made tools. They will cost less.',
          some: 'These are common reasons agencies build something of their own.',
        },
        points: [
          { text: 'We pay for several tools, and people still copy data between them.' },
          { text: 'The price per user or per client grows faster than our sales.' },
          { text: 'Clients ask for something our tools cannot show.' },
          { text: 'We want to offer our own branded portal as part of our service.' },
        ],
      },
      {
        heading: 'Tools it can connect to',
        text: 'Most well-known marketing tools let other software read their data. We check limits and fees before we quote:',
        points: [
          { lead: 'Ads:', text: 'spend, clicks, and results from your ad accounts.' },
          { lead: 'Website:', text: 'visits, forms, and sales.' },
          { lead: 'Email and CRM:', text: 'who opened, who answered, and who became a customer.' },
          {
            lead: 'Time and accounting:',
            text: 'hours and invoices, to show which clients are worth it.',
          },
        ],
      },
      {
        heading: 'What affects the cost',
        text: 'These make the biggest difference for an agency:',
        points: [
          {
            lead: 'Number of connections:',
            text: 'every tool has its own rules, and changes them from time to time.',
          },
          {
            lead: 'Who signs in:',
            text: 'an app for your team is simpler than one your clients use too.',
          },
          {
            lead: 'How different your clients are:',
            text: 'one report layout for everyone costs far less than thirty.',
          },
          {
            lead: 'History:',
            text: 'bringing in two years of old results takes longer than starting today.',
          },
        ],
      },
    ],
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
        sections: [
          {
            heading: 'Where leads go missing',
            text: 'Most lost leads were never refused. Somebody forgot them:',
            points: [
              {
                lead: 'The shared inbox:',
                text: 'everyone saw it, and everyone thought someone else had answered.',
              },
              { lead: 'The phone call:', text: 'written on paper, and never added to a list.' },
              {
                lead: 'The form that broke:',
                text: 'it stopped sending three weeks ago, and nobody noticed. The app can warn you when a source goes quiet.',
              },
              {
                lead: 'The “maybe later”:',
                text: 'they said to call in March. In March, nobody remembers.',
              },
            ],
          },
          {
            heading: 'Agree on what each stage means',
            text: 'If two people use “qualified” differently, no report can be right. Write one line for each stage:',
            table: {
              caption: 'Example lead stages for a marketing agency',
              columns: ['Stage', 'It means', 'Who acts next'],
              rows: [
                [
                  'New',
                  'We have a name and a way to reach them',
                  'The owner, within one working day',
                ],
                [
                  'Talking',
                  'They answered, and we know what they need',
                  'The owner, with a date for the next step',
                ],
                [
                  'Good fit',
                  'They have the need, the budget, and the right to decide',
                  'Whoever writes the proposal',
                ],
                [
                  'Proposal',
                  'They have a price in writing',
                  'The client. We check in after a week',
                ],
                [
                  'Won or lost',
                  'A decision, with the reason',
                  'Nobody. But read the reasons every quarter',
                ],
              ],
            },
          },
          {
            heading: 'Which source gets the credit?',
            text: 'Someone reads a post in May, clicks an ad in June, and calls in July. There is no perfect answer, only an honest one:',
            points: [
              { lead: 'First contact:', text: 'shows what makes people notice you.' },
              { lead: 'Last contact:', text: 'shows what makes them act.' },
              {
                lead: 'Ask them:',
                text: '“How did you hear about us?” finds what no tool can see, such as a friend’s advice.',
              },
              {
                lead: 'Pick one for reports:',
                text: 'and do not change it in the middle of the year.',
              },
            ],
          },
          {
            heading: 'Follow-up that really happens',
            numbered: true,
            text: 'Reminders only work if they are fair and few:',
            points: [
              { lead: 'Every lead gets one owner.', text: 'A team is not an owner.' },
              {
                lead: 'Every lead gets a next step and a date.',
                text: 'No date means it is lost, and should be marked that way.',
              },
              { lead: 'Late ones go up.', text: 'After two days, a manager sees them too.' },
              {
                lead: 'Lost ones come back.',
                text: 'Once, after a few months, if they agreed to hear from you.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Why not just use a CRM?',
            answer:
              'Often you should. A standard CRM does this well for one company. Custom tracking helps when you follow leads for many clients, each with their own stages, or when the CRM price per user is too high for occasional users.',
          },
          {
            question: 'Can our clients see their own leads?',
            answer:
              'Yes, and only their own. Clients can also mark which leads became customers, which is usually the missing number in your reports.',
          },
          {
            question: 'Can it track phone calls?',
            answer:
              'Yes, with a call tracking service that gives each campaign its own number. If you want to record calls, check the consent rules first, because they differ by state.',
          },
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
        sections: [
          {
            heading: 'A report that clients read',
            text: 'Many reports show everything and explain nothing. A good one fits on a page or two:',
            points: [
              {
                lead: 'Start with the answer:',
                text: '“38 leads, 6 more than last month, for the same money.”',
              },
              { lead: 'Say what you did:', text: 'the two or three things behind the change.' },
              {
                lead: 'Admit what did not work:',
                text: 'clients trust the good news more when you share the bad.',
              },
              { lead: 'End with what is next:', text: 'and what you need from them.' },
            ],
          },
          {
            heading: 'Why two tools never agree',
            text: 'A client will ask why the ad account says 50 and the website says 38. Usually nobody is wrong:',
            table: {
              caption: 'Why marketing tools show different numbers',
              columns: ['Reason', 'What happens', 'What to do'],
              rows: [
                [
                  'Each tool claims the sale',
                  'Two ad platforms both count the same customer',
                  'Count customers in one place, such as your lead list',
                ],
                [
                  'Different time zones',
                  'A late sale falls on another day',
                  'Set every account to the client’s time zone',
                ],
                [
                  'Blocked tracking',
                  'Some visitors are never counted',
                  'Compare trends, not exact totals',
                ],
                [
                  'Late results',
                  'A sale is added to the day of the click',
                  'Close the month a few days after it ends',
                ],
              ],
            },
          },
          {
            heading: 'From a day of work to an hour',
            numbered: true,
            text: 'The numbers can arrive by themselves. The thinking should still be yours:',
            points: [
              { lead: 'Numbers arrive overnight.', text: 'From each tool, for every client.' },
              {
                lead: 'The app checks them.',
                text: 'A total of zero, or double the usual, is flagged before the client sees it.',
              },
              { lead: 'You write three sentences.', text: 'What happened, why, and what is next.' },
              { lead: 'It goes out with your logo.', text: 'And you can see who opened it.' },
            ],
          },
          {
            heading: 'Report, live dashboard, or both?',
            text: 'They answer different questions:',
            points: [
              {
                lead: 'A monthly report:',
                text: 'for the person who pays. It explains, and it does not change afterward.',
              },
              { lead: 'A live dashboard:', text: 'for the person who works with you every week.' },
              {
                lead: 'An alert:',
                text: 'for your own team, when a campaign stops or spends too fast.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Are ready-made reporting tools enough?',
            answer:
              'For many agencies, yes. Look at one when you use common ad platforms and a standard layout. Custom reporting pays off when you need numbers those tools cannot reach, such as a client’s own sales system.',
          },
          {
            question: 'What if a tool changes how it shares data?',
            answer:
              'It happens every year or so. The app should tell you that a connection has failed, and someone has to fix it. Include this in your yearly budget.',
          },
          {
            question: 'Can it write the comments for us?',
            answer:
              'It can draft them from the numbers. A person who knows the client should still check and change them, because the reason for a result is often not in the data.',
          },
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
        sections: [
          {
            heading: 'Who should approve what',
            text: 'Not every post needs three people. Decide once, by type of content, and write it down:',
            table: {
              caption: 'An example of who approves each type of content',
              columns: ['Content', 'Inside the agency', 'At the client'],
              rows: [
                ['Everyday social posts', 'One editor', 'Once a month, as a batch'],
                [
                  'Blog posts and guides',
                  'Editor, then the account manager',
                  'One person, within five working days',
                ],
                ['Ads', 'Editor, and whoever runs the budget', 'One person, before money is spent'],
                ['Health, money, or legal claims', 'Editor', 'The client’s expert or attorney'],
                ['Anything in a crisis', 'Account manager', 'The decision maker, by phone'],
              ],
            },
          },
          {
            heading: 'Where approvals get stuck',
            text: 'The writing is rarely the slow part:',
            points: [
              {
                lead: 'Too many people:',
                text: 'five reviewers give five opinions. Name one who decides.',
              },
              {
                lead: 'Vague comments:',
                text: '“make it pop” cannot be done. Ask for the sentence and the problem.',
              },
              {
                lead: 'Feedback in four places:',
                text: 'email, chat, a document, and a call. One of them will be missed.',
              },
              {
                lead: 'No deadline:',
                text: 'without a date, a review is always less urgent than everything else.',
              },
            ],
          },
          {
            heading: 'Making it easy for the client',
            text: 'Your client has another job. If approving takes effort, it waits:',
            points: [
              {
                lead: 'One link, no password:',
                text: 'it opens the draft on a phone, and expires later.',
              },
              {
                lead: 'Show it as it will look:',
                text: 'the post or the page, not a document full of notes.',
              },
              { lead: 'Two buttons:', text: 'approve, or ask for a change.' },
              {
                lead: 'A rule for silence:',
                text: 'agree in the contract what happens when nobody answers by the date.',
              },
            ],
          },
          {
            heading: 'After the yes',
            text: 'Approval is not the end. Mistakes at this point are public:',
            points: [
              {
                lead: 'Lock it:',
                text: 'if someone edits an approved piece, it goes back for approval.',
              },
              { lead: 'Keep the proof:', text: 'who approved which version, and when.' },
              {
                lead: 'Check the rights:',
                text: 'photos and music can expire. A reminder is cheaper than a claim.',
              },
              {
                lead: 'Look again in a year:',
                text: 'old prices and staff names stay online until someone asks.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Could we do this in a project tool we already have?',
            answer:
              'For a few clients, yes. Add a column called “waiting for client” and try it for a month. Custom software helps when clients will not sign in to your tool, or when you need a clear record of approvals.',
          },
          {
            question: 'Can it publish to our website and social accounts?',
            answer:
              'Often. Most website systems and social networks allow it, with their own limits. Some agencies prefer a person to press the last button, and that works too.',
          },
          {
            question: 'How do we handle drafts made with AI?',
            answer:
              'In the same way as any other draft, with a person responsible for the facts. The app can record how a draft was made, if your clients want to know.',
          },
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
    imageAlt: 'A spray bottle and bucket beside a cleaning calendar',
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
        sections: [
          {
            heading: 'Pricing an office from its size',
            text: 'Commercial quotes usually start from time, not from a feeling. This example uses made-up rates, so put in your own:',
            table: {
              caption: 'An example of pricing a nightly office cleaning contract',
              columns: ['Step', 'Example'],
              rows: [
                ['Area to clean', '10,000 sq ft'],
                ['One person cleans in an hour', '2,500 sq ft'],
                ['Time for each visit', '4 hours'],
                ['Visits in a month, at 5 nights a week', 'About 21.7'],
                ['Hours in a month', 'About 86.7'],
                ['Your rate for an hour, with supplies and profit', '$35'],
                ['Monthly price', 'About $3,030'],
              ],
            },
          },
          {
            heading: 'A quote that prevents arguments',
            text: 'Most disputes are about something that nobody wrote down:',
            points: [
              { lead: 'What is included:', text: 'room by room, and how often.' },
              {
                lead: 'What is not:',
                text: 'windows, carpets, and the inside of the refrigerator, with a price for each.',
              },
              {
                lead: 'What you need from them:',
                text: 'keys, alarm codes, and a place to store supplies.',
              },
              {
                lead: 'When it ends:',
                text: 'how long the price is good for, and how much notice to cancel.',
              },
            ],
          },
          {
            heading: 'From a yes to a paid invoice',
            numbered: true,
            text: 'Each step starts the next one, so nothing waits for a free evening:',
            points: [
              { lead: 'You walk the building.', text: 'Add rooms and photos on your phone.' },
              {
                lead: 'The quote goes out the same day.',
                text: 'Before the other company sends theirs.',
              },
              {
                lead: 'The customer accepts.',
                text: 'With one click. The visits appear in the schedule.',
              },
              { lead: 'The crew finishes.', text: 'Extras are added on site, with a photo.' },
              {
                lead: 'The invoice sends itself.',
                text: 'After each job, or once a month for a contract.',
              },
            ],
          },
          {
            heading: 'Extra work that never gets billed',
            text: 'A client asks the crew to clean up after a party. It takes two hours. Will it reach the invoice?',
            points: [
              {
                lead: 'Crews need an “extra” button:',
                text: 'what was done, how long it took, and who asked.',
              },
              {
                lead: 'The client approves it:',
                text: 'by text, before the work starts if possible.',
              },
              {
                lead: 'It shows as its own line:',
                text: 'so nobody is surprised by a higher total.',
              },
            ],
          },
          {
            heading: 'Getting paid on time',
            text: 'A polite system does this better than an annoyed owner:',
            points: [
              {
                lead: 'Save a card or bank account:',
                text: 'with permission, and charge it after each visit to a home.',
              },
              {
                lead: 'Send it to the right person:',
                text: 'offices often have an accounts department that needs an order number.',
              },
              {
                lead: 'Remind before it is late:',
                text: 'three days before, on the day, and a week after.',
              },
              {
                lead: 'Know when to stop:',
                text: 'decide how late is too late before you send another crew.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Can it work with QuickBooks?',
            answer:
              'Yes, in most cases. Invoices and payments can be sent to your accounting software, so your bookkeeper does not type them again. Tell us which version you use, because the online and desktop versions connect differently.',
          },
          {
            question: 'Do we have to charge sales tax on cleaning?',
            answer:
              'It depends on your state, and sometimes on whether it is a home or a business. Ask your accountant once, and the app can then apply the right rule to each job.',
          },
          {
            question: 'Is a ready-made invoicing app enough?',
            answer:
              'For a small company with simple prices, usually yes. Your own system starts to help when quotes, schedules, and invoices live in three places, or when your contracts have rules that the app cannot follow.',
          },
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
    imageAlt: 'A patient form on a clipboard, a calendar, and a stethoscope',
    summary: 'Cut front-desk phone time with booking and intake that patients complete online.',
    intro:
      'Front-desk staff spend much of the day on the phone: booking, rescheduling, and asking for the same details again. We build apps that let patients do those steps online, so staff can focus on the people in the room.',
    together:
      'A booking sends the right intake form, and reminders go out until the patient confirms. Staff see one list of who is coming, who has finished their forms, and who still needs a call.',
    sections: [
      {
        heading: 'Medical or dental? The day is different',
        text: 'A booking tool made for one often fits the other badly. These differences decide how the app should work:',
        table: {
          caption: 'How scheduling differs between medical and dental clinics',
          columns: ['', 'Medical', 'Dental'],
          rows: [
            [
              'Length of a visit',
              'Often 15 to 30 minutes',
              'Often 30 to 90 minutes, and it depends on the treatment',
            ],
            [
              'What has to be free',
              'The provider and a room',
              'The chair, the hygienist, and the dentist for part of the time',
            ],
            [
              'Repeat visits',
              'Follow-ups, when they are needed',
              'Cleanings, usually every six months',
            ],
            [
              'A missed visit',
              'Hurts, and someone may walk in',
              'Hurts more, because the slot is longer',
            ],
            [
              'Before the visit',
              'History, medication, insurance',
              'History, insurance, and approval of a treatment plan',
            ],
          ],
        },
      },
      {
        heading: 'Patient privacy: settle this first',
        text: 'HIPAA is the US law on patient information. These questions come before any design:',
        points: [
          {
            lead: 'Who can see patient information?',
            text: 'If a software company can, even only to host it or fix a problem, HIPAA requires a signed agreement first. It is called a business associate agreement, or BAA.',
          },
          {
            lead: 'Who signs it?',
            text: 'Every company in the chain that can see the data, including hosting and text messages. Ask each one in writing, and ask us too.',
          },
          {
            lead: 'How little can we collect?',
            text: 'What you do not store cannot leak. A booking needs a name and a reason, not a medical history.',
          },
          {
            lead: 'Who can look at what?',
            text: 'The front desk, nurses, and billing need different screens, and a record of who opened what.',
          },
        ],
      },
      {
        heading: 'Ready-made or custom?',
        text: 'Many clinics should use the booking tools that come with their records system. Turn those on first. Then check what is true for you:',
        checklist: {
          none: 'Nothing checked? Use what your records system offers. It will cost less.',
          some: 'These are common reasons to look at something of your own.',
        },
        points: [
          { text: 'We have several locations, and patients call to ask which one has an opening.' },
          { text: 'Our visits need a room or machine as well as a person.' },
          { text: 'Staff type the same patient details into two systems.' },
          { text: 'Our records system charges more for booking than we can justify.' },
        ],
      },
      {
        heading: 'Start with one change at the front desk',
        numbered: true,
        text: 'A clinic cannot close for a software project. Small steps are safer:',
        points: [
          {
            lead: 'Count the calls for a week.',
            text: 'Note the reason for each: book, move, cancel, or ask.',
          },
          {
            lead: 'Pick the most common reason.',
            text: 'If it is “when is my appointment?”, start with reminders.',
          },
          {
            lead: 'Try it with one provider.',
            text: 'Keep the phone open, and listen to what patients say.',
          },
          { lead: 'Add the next piece.', text: 'Once staff trust the first one.' },
        ],
      },
      {
        heading: 'What affects the cost',
        text: 'These make the biggest difference for a clinic:',
        points: [
          {
            lead: 'Your records system:',
            text: 'some are open to other software, some charge for it, and some do not allow it.',
          },
          { lead: 'Locations and providers:', text: 'each one adds its own hours and rules.' },
          {
            lead: 'Privacy work:',
            text: 'access control, records of use, and agreements take time, and are not optional.',
          },
          { lead: 'Languages:', text: 'every form and message has to be translated and checked.' },
        ],
      },
    ],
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
      {
        question: 'Is this worth it for a single clinic?',
        answer:
          'Often not at first. A single clinic usually does well with a ready-made tool. Custom work starts to pay when you have several locations, unusual visits, or staff copying data between systems.',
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
        sections: [
          {
            heading: 'What patients should book themselves',
            text: 'Online booking does not have to cover everything. Start with visits that are simple and frequent:',
            table: {
              caption: 'Which clinic visits suit online booking',
              columns: ['Visit', 'Online?', 'Why'],
              rows: [
                ['Checkup or cleaning', 'Yes', 'Known length, few surprises'],
                [
                  'Follow-up',
                  'Yes, from a link',
                  'The link already knows the provider and the length',
                ],
                ['New patient', 'Yes', 'Offer longer slots, and send the forms at once'],
                [
                  'Procedure',
                  'As a request',
                  'Staff check the room, the preparation, and the insurance first',
                ],
                [
                  'Something urgent',
                  'No',
                  'Show the phone number, and tell people to call 911 in an emergency',
                ],
              ],
            },
          },
          {
            heading: 'Rules the calendar has to know',
            text: 'Staff carry these in their heads. The app needs them written down:',
            points: [
              {
                lead: 'Length:',
                text: 'the same visit may take longer with a new patient, or with a child.',
              },
              {
                lead: 'People and things:',
                text: 'an ultrasound needs the technician, the room, and the machine, all free together.',
              },
              {
                lead: 'Notice:',
                text: 'how late someone can book or cancel. Two hours before is too late for most clinics.',
              },
              {
                lead: 'Held slots:',
                text: 'keep a few open each morning for people who are sick today.',
              },
            ],
          },
          {
            heading: 'Filling a canceled slot',
            numbered: true,
            text: 'A cancellation at 8 AM can still be filled by 10, if nobody has to make the calls:',
            points: [
              { lead: 'The slot opens.', text: 'A patient cancels from the reminder.' },
              {
                lead: 'The waitlist is checked.',
                text: 'Who wants an earlier visit, of this length, with this provider?',
              },
              {
                lead: 'A few people are asked.',
                text: 'The first to accept gets it, and the others are told it is gone.',
              },
              {
                lead: 'Staff see the change.',
                text: 'Nobody has to remember to update the calendar.',
              },
            ],
          },
          {
            heading: 'Mistakes that send people back to the phone',
            text: 'Most patients will try it once. Avoid these:',
            points: [
              {
                lead: 'Making them create an account first:',
                text: 'let them see the open times before you ask for anything.',
              },
              { lead: 'Medical words:', text: '“new problem” is clearer than “acute visit.”' },
              {
                lead: 'Times that are not real:',
                text: 'one call to say “sorry, that was taken” and trust is gone.',
              },
              {
                lead: 'No way to change it:',
                text: 'if they can book online, they expect to cancel online.',
              },
            ],
          },
        ],
        questions: [
          {
            question: 'Will patients book the wrong kind of visit?',
            answer:
              'Some will. Two or three plain questions at the start catch most of it, and staff can change a booking before the day. Keep unusual visits as requests until you trust the questions.',
          },
          {
            question: 'Can it write to our records system?',
            answer:
              'If the system allows it. Some can be updated directly, and others only share open times. We find this out first, because it changes the cost the most.',
          },
          {
            question: 'What about patients without a smartphone?',
            answer:
              'The phone line stays. Staff use the same calendar, so a call and an online booking can never take the same slot.',
          },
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
        sections: [
          {
            heading: 'What to ask, and when',
            text: 'A long form is a form that nobody finishes. Spread the questions out:',
            table: {
              caption: 'When to ask patients each kind of question',
              columns: ['When', 'Ask for', 'Leave for later'],
              rows: [
                [
                  'At booking',
                  'Name, date of birth, phone, reason for the visit',
                  'Everything else',
                ],
                [
                  'A few days before',
                  'History, medication, allergies, insurance, consent',
                  'Questions that only apply to some patients',
                ],
                [
                  'At the front desk',
                  'Only what is missing, and a check of ID and insurance',
                  'Anything already answered',
                ],
                ['At the next visit', '“Has anything changed?”', 'The whole form again'],
              ],
            },
          },
          {
            heading: 'Forms that people finish',
            text: 'Many will fill it in on a phone, on a sofa, with a child nearby:',
            points: [
              {
                lead: 'Save as they go:',
                text: 'they can stop, and carry on later from the same link.',
              },
              {
                lead: 'Skip what does not apply:',
                text: 'if they take no medication, do not show ten boxes for it.',
              },
              {
                lead: 'Take photos:',
                text: 'of the front and back of the insurance card. Nobody types those numbers correctly.',
              },
              {
                lead: 'Use plain words:',
                text: '“high blood pressure”, with “hypertension” after it, not instead of it.',
              },
            ],
          },
          {
            heading: 'Getting the answers into the patient record',
            text: 'This decides how much time you really save. From most to least work saved:',
            points: [
              {
                lead: 'Straight into the record:',
                text: 'the best result, if your records system allows it.',
              },
              {
                lead: 'As a document:',
                text: 'a tidy PDF is added to the patient’s file. Staff read it, but do not retype it.',
              },
              {
                lead: 'Side by side:',
                text: 'staff see the answers next to the record and copy them. Still faster than handwriting.',
              },
            ],
          },
          {
            heading: 'Answers that cannot wait',
            text: 'A form can tell you something serious three days before the visit. Decide in advance what happens then:',
            points: [
              { lead: 'Who reads the forms:', text: 'a named person, every working day.' },
              {
                lead: 'What is flagged:',
                text: 'your clinicians choose which answers need a call, not the software company.',
              },
              {
                lead: 'What the patient sees:',
                text: 'say clearly that the form is not watched all day, and what to do in an emergency.',
              },
              { lead: 'Where it is kept:', text: 'never in an ordinary email inbox.' },
            ],
          },
        ],
        questions: [
          {
            question: 'Is an online signature enough for consent?',
            answer:
              'Electronic signatures are widely accepted in the US, but some consent forms have their own rules, and states differ. Ask your attorney to approve each form once. The app then keeps the signed version and the time.',
          },
          {
            question: 'Can a parent fill in forms for a child?',
            answer:
              'Yes. The form should ask who is filling it in and how they are related to the patient, and keep that with the answers.',
          },
          {
            question: 'Can we use our existing paper forms?',
            answer:
              'As a starting point. Most paper forms ask for the same thing two or three times. We remove the repeats with you before building anything.',
          },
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
        sections: [
          {
            heading: 'When to send reminders',
            text: 'Too early and people forget again. Too late and you cannot fill the slot. This is a common starting point:',
            table: {
              caption: 'An example schedule for patient appointment reminders',
              columns: ['When', 'Message', 'What it is for'],
              rows: [
                [
                  'At booking',
                  'Date, time, place, and a link to add it to a calendar',
                  'Catching mistakes at once',
                ],
                [
                  'A week before',
                  'A link to the forms, if they are not finished',
                  'Fewer delays at the desk',
                ],
                [
                  'Two or three days before',
                  'Please confirm or change',
                  'Enough time to offer the slot to someone else',
                ],
                [
                  'The day before',
                  'Only to people who have not answered',
                  'A short list for staff to call',
                ],
                ['The same morning', 'Address, parking, and what to bring', 'Fewer late arrivals'],
              ],
            },
          },
          {
            heading: 'What a message should say',
            text: 'HIPAA allows appointment reminders, but government advice is to keep them short. Someone else may see the phone:',
            points: [
              {
                lead: 'Good:',
                text: '“Riverside Clinic: you have a visit on Tue, Mar 9 at 10:30 AM. Reply C to confirm, or use this link to change it. Reply STOP to end texts.”',
              },
              {
                lead: 'Too much:',
                text: '“Reminder of your diabetes follow-up with Dr. Patel.” It tells anyone who sees it why the person is coming.',
              },
              {
                lead: 'If a patient asks for another way:',
                text: 'a different number, or mail only, you have to respect reasonable requests. The app should remember them.',
              },
            ],
          },
          {
            heading: 'US rules for text messages',
            text: 'Texting has its own rules, separate from HIPAA. Check the details with your attorney, and plan for these:',
            points: [
              {
                lead: 'Permission:',
                text: 'ask for it when you collect the number, and keep a record of when it was given.',
              },
              {
                lead: 'Stopping:',
                text: 'a reply such as “stop”, “quit”, or “end” has to work, and within ten business days at the latest.',
              },
              {
                lead: 'The word “cancel”:',
                text: 'the rules treat it as a request to stop all texts. So do not ask patients to reply CANCEL to cancel a visit. Use a link or another letter.',
              },
              {
                lead: 'Reminders, not advertising:',
                text: 'an offer for teeth whitening in the same message follows stricter rules.',
              },
            ],
          },
          {
            heading: 'Will it pay for itself?',
            text: 'Work it out with your own numbers. These are made up:',
            table: {
              caption: 'An example of what missed appointments cost a clinic',
              columns: ['Step', 'Example'],
              rows: [
                ['Appointments in a week', '200'],
                ['Missed without notice', '8%, or 16'],
                ['If reminders save a quarter of them', '4 visits'],
                ['Average value of a visit', '$150'],
                ['Worth, in a week', '$600'],
              ],
            },
          },
        ],
        questions: [
          {
            question: 'Do we need custom software for reminders?',
            answer:
              'Maybe not. Many records systems and low-cost services send them already. Custom reminders make sense when they have to work with your own booking, forms, and waitlist.',
          },
          {
            question: 'Text, email, or phone call?',
            answer:
              'Text is usually seen first, email has room for directions, and a call still works best for some patients. Ask each person which they prefer, and keep the answer.',
          },
          {
            question: 'Should we charge for missed visits?',
            answer:
              'That is your decision, and some insurance plans limit it. If you do, say so at booking and in the first message, not for the first time on a bill.',
          },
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
    imageAlt: 'A website and a phone app connected to software and a database',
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
