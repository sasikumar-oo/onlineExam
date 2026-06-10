import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { TableModule } from 'primeng/table';
import { ProductService } from '../../service/product.service';

@Component({
  standalone: true,
  selector: 'app-birthday-widget',
  imports: [CommonModule, TableModule, ButtonModule, RippleModule],
  template: `<div class="card !mb-8">
        <div class="font-semibold text-xl mb-4">Today's Birthday</div>

        <p-table [value]="UserData" [paginator]="true" [rows]="5" responsiveLayout="scroll" >
            <ng-template #header>
                <tr>
                    <th pSortableColumn="name">Name <p-sortIcon field="name"></p-sortIcon></th>
                    <th pSortableColumn="price">Birth of Date <p-sortIcon field="price"></p-sortIcon></th>
                </tr>
            </ng-template>
            <ng-template #body let-product>
                <tr>

                    <td style="width: 35%; min-width: 7rem;">{{ product.userName }}</td>
                    <td style="width: 35%; min-width: 8rem;">{{ product.DOB | date: 'dd/MM/yyyy' }}</td>

                </tr>
            </ng-template>
            <ng-template #emptymessage>
        <tr>
            <td colspan="2" class="text-center">Today no one Birthday</td>
        </tr>
    </ng-template>
        </p-table>
    </div>`,
  providers: [ProductService]
})
export class RecentSalesWidget {
  @Input() UserData: any[] = [];

  constructor(private productService: ProductService) { }

  ngOnInit() {
    // this.productService.getProductsSmall().then((data) => (this.products = data));
  }
}
