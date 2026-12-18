import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BusquedasService } from '../core/service/busquedas.service';
import { NegocioDetalles } from '../core/models/NegocioDetalles';

@Component({
  selector: 'app-details-business',
  imports: [],
  templateUrl: './details-business.component.html',
  styleUrl: './details-business.component.css',
})
export class DetailsBusinessComponent implements OnInit {
  private route = inject(ActivatedRoute);

  private service = inject(BusquedasService);
  detalles: NegocioDetalles | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');

    if (slug == null) {
      this.router.navigate(['/inicio']);
      return;
    }
    this.service.getNegocioForSlug(slug).subscribe({
      next: (res) => {
        this.detalles = res;
        console.log(this.detalles);
      },
      error: (err) => {
        console.log(err);
        this.router.navigate(['/inicio']);
      },
    });
  }
}
