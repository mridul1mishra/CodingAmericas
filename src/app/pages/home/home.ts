import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../components/card/card';
import { Faq } from '../../components/faq/faq';
import { MAIN_SERVICES, OTHER_SERVICES, Question, TECHNOLOGY } from '../../data/services';
import { SITE } from '../../site.config';

@Component({
  imports: [Card, Faq, RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  protected readonly site = SITE;
  protected readonly main = MAIN_SERVICES;
  protected readonly others = OTHER_SERVICES;
  protected readonly services = TECHNOLOGY.projects;
  protected readonly questions: Question[] = [
    {
      question: 'Who builds the software?',
      answer:
        'A solution architect based in the United States plans the project with you. Our development team in India builds and tests it. CodingAmericas is part of Celer Systems, headquartered in Folsom, California.',
    },
    {
      question: 'Do we have to replace the tools we use now?',
      answer:
        'Usually not. Most projects connect the tools you already have, and replace only the step that causes trouble.',
    },
    {
      question: 'What does custom software cost?',
      answer:
        'It depends on how many people use it, what it connects to, and how unusual your rules are. We agree on a small first version and give you a price in writing before we build.',
    },
    {
      question: 'We are not one of these industries. Can you still help?',
      answer:
        'Yes. The same kinds of work, such as portals, phone apps, and connected systems, are useful in most businesses. Tell us what you do.',
    },
  ];
}
