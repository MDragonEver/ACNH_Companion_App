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
    if (this.totalItem() !== 0) {
      let nbStars = 0;
      if (this.rewardLvl() >= 20 && this.rewardLvl() <= 40) {
        nbStars = 1;
      } else if (this.rewardLvl() >= 40 && this.rewardLvl() <= 60) {
        nbStars = 2;
      } else if (this.rewardLvl() >= 60 && this.rewardLvl() <= 80) {
        nbStars = 3;
      } else if (this.rewardLvl() >= 80 && this.rewardLvl() < 100) {
        nbStars = 4;
      } else if (this.rewardLvl() === 100) {
        nbStars = 5;
      }
      else {
        nbStars = 0;
      }
      return Array(nbStars).fill(0);
    }
    return Array().fill(0);
  }
    
  ngOnInit() {
    this.itemServices.loadItems().subscribe((total) => {
      this.totalItem.set(total);
    });
    this.itemServices.allOwnedItems();
  }
}
