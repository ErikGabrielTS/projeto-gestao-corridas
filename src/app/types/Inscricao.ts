import { Atleta } from './Atleta';
import { Corrida } from './Corrida';

export interface Inscricao {
  id?: string;
  atleta: Atleta | null;
  corrida: Corrida | null;
  valor: number;
  isAtiva: boolean;
}
