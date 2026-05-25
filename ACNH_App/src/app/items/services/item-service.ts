import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ItemService {

  items$!: Observable<Item>[];

  constructor(private http: HttpClient) { }
  
  private readonly baseUrl = `${environment.apiUrl}/api/items`;

  getAllItems() {
    return this.http.get<Item[]>(this.baseUrl);
  }

  updateOwned(id: string, owned: boolean) {
    return this.http.patch<Item>(`${this.baseUrl}/${id}`, { owned });
  }
}
