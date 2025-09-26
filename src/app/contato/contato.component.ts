import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.component.html',
  styleUrls: ['./contato.component.css']
})
export class ContatoComponent implements OnInit {

  formContato = this.fb.group({
    nome: ['', [
      Validators.minLength(3),
      Validators.maxLength(50),
      Validators.required
    ]],
    assunto: ['', [
      Validators.minLength(3),
      Validators.maxLength(50),
      Validators.required      
    ]],
    email: ['', [
      Validators.email,
      Validators.required
    ]],
    telefone: ['', [
      Validators.minLength(8),
      Validators.maxLength(15),
      Validators.required
    ]],
    mensagem: ['', [
      Validators.minLength(3),
      Validators.maxLength(200),
      Validators.required
    ]]
  });

  constructor(
    private router: Router,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
  }
  Contato() {
    alert("Obrigado por entrar em contato conosco! Em breve retornaremos sua mensagem.");
    this.router.navigate(['/produtos']);
  }

}
