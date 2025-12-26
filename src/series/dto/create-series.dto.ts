import { IsString, IsNotEmpty, MinLength, IsUrl } from 'class-validator';

export class CreateSeriesDto {
  @IsString()
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
  titulo: string;

  @IsString()
  @IsNotEmpty({ message: 'El género no puede estar vacío' })
  @MinLength(4, { message: 'El género debe tener al menos 4 caracteres' })
  genero: string;

  @IsString()
  @IsNotEmpty({ message: 'La sinopsis no puede estar vacía' })
  @MinLength(10, { message: 'La sinopsis debe tener al menos 10 caracteres' })
  sinopsis: string;

  @IsString()
  @IsNotEmpty({ message: 'La URL de la portada no puede estar vacía' })
  @IsUrl({}, { message: 'La URL de la portada debe ser una URL válida' })
  urlPortada: string;
}
