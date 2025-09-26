import { Component, OnInit } from '@angular/core';
import { CarrinhoService } from '../carrinho.service';
import { IProdutoCarrinho } from '../produtos';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css']
})
export class CarrinhoComponent implements OnInit {
  itensCarrinho: IProdutoCarrinho[] = [];
  total = 0;

  constructor(
    public carrinhoService: CarrinhoService,
    public router: Router

  ) { }

  ngOnInit(): void {
    this.itensCarrinho = this.carrinhoService.obtemCarrinho() || [];
    this.calcularTotal();
  }
  calcularTotal() {
    this.total = this.itensCarrinho.reduce((prev, curr) => prev + (curr.preco * curr.quantidade), 0);
    return this.total;
  }
  removerProdutoCarrinho(produtoId : number) {
    this.itensCarrinho = this.itensCarrinho.filter(item => item.id !== produtoId);
    this.carrinhoService.RemoverItemCarrinho(produtoId);
   
  }
  comprar() {
    alert("Parabéns pela compra! :)");
    this.carrinhoService.limparCarrinho();
    this.itensCarrinho = [];
    this.total = 0;
    this.router.navigate(['/produtos']);
  }
}
