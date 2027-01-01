import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { Card } from '../../components/card/card';
import { INDUSTRIES, TECHNOLOGY } from '../../data/services';

@Component({
  imports: [Breadcrumb, Card, RouterLink],
  selector: 'app-services',
  styleUrl: './services.scss',
  templateUrl: './services.html',
})
export class Services {
  protected readonly services = [TECHNOLOGY, ...INDUSTRIES];
}
