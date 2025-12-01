export interface ClienteResponse {
  id: number;
  nombre: string;
  identificacion: string;
  direccion: string;
  telefono: string;
  edad: string;
  genero: string;
  estado: string;

}

export interface clienteApi{
  data:any
  totalRecords:number
}