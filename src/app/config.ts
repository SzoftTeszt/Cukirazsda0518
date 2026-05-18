import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Config {

  private http = inject(HttpClient)

  private _adatok= signal<any>({})
  adatok = this._adatok.asReadonly();

  defLang="hu"

  constructor(){
    this.getConfig()
  }


  setLang(lang:string){
    this.defLang=lang
    this.getConfig()
  }


  getConfig(){
    this.http.get(`./assets/json/lang_${this.defLang}.json`).subscribe(
      (adat)=>this._adatok.set(adat)
    )
  }
}
