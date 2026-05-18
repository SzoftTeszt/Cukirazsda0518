import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { Config } from '../config';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  // menuItems=[
  //   {text:"Torták", link:"tortak"},
  //   {text:"Sütemények", link:"sutik"},
  //   {text:"Italok", link:"italok"},

  // ]

  config = inject(Config)
  adatok =this.config.adatok
  lang="hu"
  // menuItems= this.config.adatok().menuItems

  constructor(){
    // this.config.getConfig()
  }


  changeLang(){
    if (this.lang=="hu") this.lang="en"
    else this.lang="hu"

    this.config.setLang(this.lang)

    console.log("Nyelvváltás")
  }

}
