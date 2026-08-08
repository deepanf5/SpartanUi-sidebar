import { Component } from '@angular/core';
import { HlmSidebarImports } from '@spartan-ng/helm/sidebar';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { Sidenav } from '../shared/components/sidenav/sidenav';

@Component({
  selector: 'app-layout',
  imports: [HlmSidebarImports, HlmButtonImports, Sidenav],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {}
