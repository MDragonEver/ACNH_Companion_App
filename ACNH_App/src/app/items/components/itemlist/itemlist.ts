import { Component, inject } from '@angular/core';
import { ItemService } from '../../services/item-service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Item } from '../../models/item.model';
import { InfoCard } from "../info-card/info-card";

@Component({
  selector: 'app-itemlist',
  imports: [
    AsyncPipe,
    CommonModule,
    InfoCard
],
  templateUrl: './itemlist.html',
  styleUrl: './itemlist.scss',
})
export class Itemlist {

  itemService = inject(ItemService);
  authService = inject(AuthService);

  items$ = this.itemService.getAllItems();

  sortCategory = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  toggleOwned(item: Item, event: Event) {
    const input = event.target as HTMLInputElement;
    const owned = input.checked;
    
    this.itemService.updateOwned(item.id, owned).subscribe(
      () => this.itemService.allOwnedItems()
    );
  }

  sortColumn(category: string) {
    if (this.sortCategory === category) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    }
    else {
      this.sortCategory = category;
      this.sortDirection = 'asc';
    }

    this.itemService.items.update(items =>
      [...items].sort((a: any, b: any) => {
      const valueA = a[category];
      const valueB = b[category];

      let result = 0;
      if (typeof valueA === 'string') {
        result = valueA.localeCompare(valueB);
      } else {
        result = (valueA) - valueB;
      }

    return this.sortDirection === 'asc' ? result : -result;
    }));
  }
}
