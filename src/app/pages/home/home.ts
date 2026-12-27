import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../components/card/card';
import { MAIN_SERVICES, OTHER_SERVICES } from '../../data/services';
import { SITE } from '../../site.config';

@Component({
  imports: [Card, RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {
  protected readonly site = SITE;
  protected readonly main = MAIN_SERVICES;
  protected readonly others = OTHER_SERVICES;
}
