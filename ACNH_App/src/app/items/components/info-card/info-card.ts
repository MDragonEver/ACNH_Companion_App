import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { ItemService } from '../../services/item-service';

@Component({
  selector: 'app-info-card',
  imports: [],
  templateUrl: './info-card.html',
  styleUrl: './info-card.scss',
})
export class InfoCard implements OnInit{

  private authServices = inject(AuthService);
  itemServices = inject(ItemService);

  user = this.authServices.currentUser;
  totalItem = signal<number>(0);

  rewardLvl = computed(() => (this.itemServices.ownedCount() * 100) / this.totalItem())

  get stars(): number[] {
    return Array(Math.floor(this.rewardLvl() / 20)).fill(0);
  }
    
  ngOnInit() {
    this.itemServices.loadItems().subscribe((total) => {
      this.totalItem.set(total);
    });
    this.itemServices.allOwnedItems();
  }
}
