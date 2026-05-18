import { Routes } from '@angular/router';
import { Bemutatkozas } from './bemutatkozas/bemutatkozas';
import { Tortak } from './tortak/tortak';
import { Sutemenyek } from './sutemenyek/sutemenyek';
import { Notfound } from './notfound/notfound';
import { Italok } from './italok/italok';
import { Kapcsolat } from './kapcsolat/kapcsolat';

export const routes: Routes = [
    {path:"", component:Bemutatkozas},
    {path:"tortak", component:Tortak},
    {path:"sutik", component:Sutemenyek},
    {path:"italok", component:Italok},
    {path:"kapcsolat", component:Kapcsolat},
    {path:"**", component:Notfound},
];
