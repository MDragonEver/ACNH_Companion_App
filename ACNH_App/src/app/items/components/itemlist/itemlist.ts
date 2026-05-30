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
  private itemService = inject(ItemService);
  authService = inject(AuthService);

  items$ = this.itemService.getAllItems();

  toggleOwned(item: Item, event: Event) {
    const input = event.target as HTMLInputElement;
    const owned = input.checked;
    
    this.itemService.updateOwned(item.id, owned).subscribe(
      () => this.itemService.allOwnedItems()
    );
  }
}
