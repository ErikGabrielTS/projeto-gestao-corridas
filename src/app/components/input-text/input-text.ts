import { booleanAttribute, Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-text',
  imports: [FormsModule],
  templateUrl: './input-text.html',
  styleUrl: './input-text.css',
})
export class InputText {
  id = input<string>('');
  type = input<string>('text');
  label = input<string>('label');
  placeholder = input<string>('');
  value = model<string>('');
  required = input(false, { transform: booleanAttribute });
}
