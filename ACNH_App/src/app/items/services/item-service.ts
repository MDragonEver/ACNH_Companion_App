import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/item/item';

@Injectable({
  providedIn: 'root',
})
export class ItemService {

  items$!: Observable<Item>[];

  getAllItems() {
    
  }
}
