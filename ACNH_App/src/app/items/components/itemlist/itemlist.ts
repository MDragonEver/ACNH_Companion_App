import { Component, OnInit } from '@angular/core';
import { ItemService } from '../../services/item-service';

@Component({
  selector: 'app-itemlist',
  imports: [],
  templateUrl: './itemlist.html',
  styleUrl: './itemlist.scss',
})
export class Itemlist implements OnInit {
  constructor(private itemService: ItemService) { }
  
  ngOnInit(): void {
    this.itemService.getAllItems();
  }
}
