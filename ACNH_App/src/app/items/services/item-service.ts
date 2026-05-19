import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ItemService {

  items$!: Observable<Item>[];

  constructor(private http: HttpClient) { }
  
  private apiUrl = `http://localhost:3000/items`;

  getAllItems() {
    return this.http.get<Item[]>(this.apiUrl);
  }
}
