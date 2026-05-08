import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { LucideAngularModule, RectangleGogglesIcon } from 'lucide-angular';
import { Button } from '../../components/button/button';
import { Card } from '../../components/card/card';
import { InputComponent } from '../../components/input/input';

@Component({
  selector: 'app-auth',
  imports: [Card, InputComponent, Button, NgOptimizedImage, LucideAngularModule],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth {
  icons = { RectangleGogglesIcon };
}
