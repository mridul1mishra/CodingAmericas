import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Faq } from '../../components/faq/faq';
import { Slip } from '../../components/slip/slip';
import { Question, Slip as SlipData } from '../../data/services';

interface Step {
  number: number;
  name: string;
  /** The usual name in the software business. */
  term: string;
  text: string;
  /** What the customer has to do. */
  you: string;
  slip: SlipData;
}

/** How a project runs, from the first call to support. Every slip is from one made-up project. */
@Component({
  imports: [Breadcrumb, Faq, RouterLink, Slip],
  selector: 'app-process',
  styleUrl: './process.scss',
  templateUrl: './process.html',
})
export class Process {
  protected readonly phases: { heading: string; text: string; repeats?: boolean; steps: Step[] }[] =
    [
      {
        heading: 'Before we build',
        text: 'Mistakes are cheapest to fix here, while the software is still words and drawings.',
        steps: [
          {
            number: 1,
            name: 'Understand',
            term: 'requirements analysis',
            text: 'We look at how the work is done today: who does it, in which tools, and where it goes wrong. If a ready-made tool would do the job for less, this is when we tell you.',
            you: 'An hour or two with the people who do the work, not only their manager.',
            slip: {
              title: 'What we learned',
              rows: [
                ['Today', '3 spreadsheets'],
                ['Biggest problem', 'Counts are a day late'],
                ['Must connect to', 'The ERP'],
              ],
              status: 'Checked by the warehouse team',
            },
          },
          {
            number: 2,
            name: 'Plan',
            term: 'scope and architecture',
            text: 'We agree on the smallest first version that is worth having. You get a written plan: what is included, what is not, which technology we suggest, how long it should take, and what it costs.',
            you: 'One person who can make decisions.',
            slip: {
              title: 'Version 1',
              rows: [
                ['Included', 'Scan, count, reorder'],
                ['Later', 'Supplier portal'],
                ['Price and dates', 'In writing'],
              ],
              status: 'You decide: go ahead, or stop here',
              attention: true,
            },
          },
        ],
      },
      {
        heading: 'While we build',
        text: 'These three steps repeat every few weeks. Each round adds something you can try, so a wrong turn costs weeks and not months.',
        repeats: true,
        steps: [
          {
            number: 3,
            name: 'Design',
            term: 'UX and technical design',
            text: 'We draw the next few screens and try them with the people who will use them. Changing a drawing takes minutes.',
            you: 'Two or three people who will use it, for a short call.',
            slip: {
              title: 'The count screen',
              rows: [
                ['Drawing', 'Second version'],
                ['Tried by', '3 warehouse staff'],
                ['Changed', 'Larger buttons, for gloves'],
              ],
              status: 'Ready to build',
            },
          },
          {
            number: 4,
            name: 'Build',
            term: 'development',
            text: 'We write the software in small parts. Another developer reads each part before it is added.',
            you: 'Quick answers. A question that waits a week can hold up a round.',
            slip: {
              title: 'Round 2',
              rows: [
                ['Scan a part', 'Done'],
                ['Save a count', 'Done'],
                ['Reorder list', 'Next round'],
              ],
              status: 'You can try it today',
            },
          },
          {
            number: 5,
            name: 'Test',
            term: 'quality assurance and user acceptance testing',
            text: 'We test the new parts, and check that the old ones still work. Then your staff try it with real examples, including the strange ones.',
            you: 'An honest list of what is wrong or confusing.',
            slip: {
              title: 'Checks for round 2',
              rows: [
                ['Our tests', 'All passed'],
                ['Your staff found', '2 problems'],
                ['Fixed', '2'],
              ],
              status: 'Approved for the next round',
            },
          },
        ],
      },
      {
        heading: 'When it is ready',
        text: 'Launch day should be quiet, because everything has been tried before.',
        steps: [
          {
            number: 6,
            name: 'Launch',
            term: 'deployment',
            text: 'We move your data, check the totals, and start with one team or one site. We agree in advance how to go back if something is wrong.',
            you: 'A quiet day, and your approval. Nothing goes live without it.',
            slip: {
              title: 'Launch day',
              rows: [
                ['First users', 'Main warehouse'],
                ['Old spreadsheets', 'Kept as backup'],
                ['A way back', 'Tested last week'],
              ],
              status: 'Live, and being watched',
            },
          },
          {
            number: 7,
            name: 'Support',
            term: 'maintenance',
            text: 'We fix problems, keep the software up to date, and improve it from what people really do. We agree on hours and response times before launch.',
            you: 'Someone who collects questions and ideas from your team.',
            slip: {
              title: 'The first month',
              rows: [
                ['Questions answered', '11'],
                ['Small fixes', '3'],
                ['Next idea', 'Supplier portal'],
              ],
              status: 'Version 2 goes back to step 1',
            },
          },
        ],
      },
    ];

  protected readonly questions: Question[] = [
    {
      question: 'Is this agile or waterfall?',
      answer:
        'A mix of both. We agree on the goal, the first version, and the price before we start, as in waterfall. Then we work in short rounds and adjust as you see the software, as in agile.',
    },
    {
      question: 'How long does a project take?',
      answer:
        'It depends on the size of the first version, how many systems it connects to, and how quickly questions are answered. The written plan in step 2 gives you dates for your project.',
    },
    {
      question: 'What if we change our mind halfway?',
      answer:
        'That is normal, and short rounds make it easier. We tell you what the change does to the price and the dates before we build it, and you decide.',
    },
    {
      question: 'Do we need technical people on our side?',
      answer:
        'No. We need people who know your business. If you have an IT team, we include them from step 1, above all for sign-in, security, and hosting.',
    },
  ];
}
