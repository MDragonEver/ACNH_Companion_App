import { Component, inject } from '@angular/core';
import { ItemService } from '../../services/item-service';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-itemlist',
  imports: [
    AsyncPipe,
    CommonModule,
  ],
  templateUrl: './itemlist.html',
  styleUrl: './itemlist.scss',
})
export class Itemlist {
  private itemService = inject(ItemService);

   items$ = this.itemService.getAllItems();
}
