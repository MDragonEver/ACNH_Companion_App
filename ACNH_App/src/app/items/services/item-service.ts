import { computed, Injectable, signal } from '@angular/core';
import { elementAt, map, Observable, tap } from 'rxjs';
import { Item } from '../models/item.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ItemService{

  constructor(private http: HttpClient) { }
  
  private readonly baseUrl = `${environment.apiUrl}/api/items`;
  items = signal<Item[]>([]);
  ownedCount = computed(() => this.items().filter(item => item.owned).length);

  loadItems() {
    return this.http
      .get<Item[]>(this.baseUrl)
      .pipe(
        map((obj) => obj.length)
    );
  }

  getAllItems() {
    return this.http.get<Item[]>(this.baseUrl);
  }

  updateOwned(id: string, owned: boolean) {
    return this.http.patch<Item>(`${this.baseUrl}/${id}`, { owned })
  }

  allOwnedItems() {
    return this.http
      .get<Item[]>(this.baseUrl).subscribe(data => {
        this.items.set(data);
      });
  }

  
}
