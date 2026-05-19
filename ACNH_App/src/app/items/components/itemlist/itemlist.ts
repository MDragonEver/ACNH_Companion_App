import { Component, inject } from '@angular/core';
import { ItemService } from '../../services/item-service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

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
  authService = inject(AuthService);

   items$ = this.itemService.getAllItems();
}
