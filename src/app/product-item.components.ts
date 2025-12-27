import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProductListService } from './product-item.service';

interface CartItem {
  item: string;
  price: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Shopping Cart</h2>
    <table border="1">
      <thead>
        <tr>
          <th>Product</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let cart of items">
          <td>{{ cart.item }}</td>
          <td>&#8377;{{ cart.price }}</td>
          <td><button (click)="addToCart(cart)" id="Add">Add</button></td>
        </tr>
      </tbody>
    </table>
    <h2>Cart Items</h2>
    @if(cartItems.length > 0) {
    <table border="1">
      <thead>
        <tr>
          <th>Product</th>
          <th>Price</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let cart of cartItems; let idx = index">
          <td>{{ cart.item }}</td>
          <td>&#8377;{{ cart.price }}</td>
          <td>
            <button (click)="removeFromCart(idx, cart.price)" id="del">Remove</button>
          </td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <th>Total Price</th>
          <th>{{ totalPrice }}</th>
          <th>Count: {{ cartItems.length }} </th>
        </tr>
      </tfoot>
    </table>
    } @else{
    <h3>No Cart to Show</h3>
    }
  `,
  styles: `
    h2,h3 {
  margin-top: 20px;
  text-align: center;
  color: #333;
}

table {
  width: 80%;
  margin: 15px auto;
  border-collapse: collapse;
  font-family: Arial, sans-serif;
}

thead {
  background-color: #f4f4f4;
}

th, td {
  padding: 10px 14px;
  text-align: center;
  border: 1px solid #ccc;
}

tbody tr:nth-child(even) {
  background-color: #fafafa;
}

tbody tr:hover {
  background-color: #f1f7ff;
}

button {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  opacity: 0.9;
}

#Add {
  background-color: #28a745; /* Add */
  color: #fff;
}

#del {
  background-color: #dc3545; /* Remove */
  color: #fff;
}

tfoot {
  background-color: #f9f9f9;
  font-weight: bold;
}

tfoot th {
  text-align: center;
  padding: 12px;
}

    `,
})
export class ProductList {
  title = 'Shopping Cart';
  items: CartItem[];
  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  constructor(service: ProductListService) {
    this.items = service.getItems();
  }

  addToCart(item: CartItem) {
    this.totalPrice += item.price;
    this.cartItems.push(item);
  }
  removeFromCart(idx: number, price: number) {
    this.cartItems.splice(idx, 1);
    this.totalPrice -= price;
  }
}
