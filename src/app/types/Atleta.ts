export interface Atleta {
  id?: string;
  nome: string;
  data_nascimento: string;
  cpf: string;
  sexo: 'M' | 'F' | '';
  cep: string;
  logradouro: string;
  numero: string;
  bairro: string;
  cidade: string;
  uf: string;
}
