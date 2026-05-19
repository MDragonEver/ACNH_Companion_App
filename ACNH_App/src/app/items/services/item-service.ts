import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ItemService {

  items$!: Observable<Item>[];

  constructor(private http: HttpClient) { }
  
  baseUrl = environment.apiUrl + 'items';

  getAllItems() {
    return this.http.get<Item[]>(this.baseUrl);
  }
}
