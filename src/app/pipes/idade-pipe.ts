import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'idade',
})
export class IdadePipe implements PipeTransform {
  transform(value: Date | string | null): number {
    if (!value) return 0;

    const birthDate = new Date(value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age >= 0 ? age : 0;
  }
}
