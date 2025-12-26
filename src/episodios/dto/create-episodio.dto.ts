import { IsNotEmpty, IsNumber, IsString, MinLength } from 'class-validator';

export class CreateEpisodioDto {
  @IsString()
  @IsNotEmpty({ message: 'El título no puede estar vacío' })
  @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
  titulo: string;

  @IsString()
  @IsNotEmpty({ message: 'La duración no puede estar vacía' })
  @MinLength(4, { message: 'La duración debe tener al menos 4 caracteres' })
  duracion: string;

  @IsNumber()
  @IsNotEmpty({ message: 'El número de capítulo no puede estar vacío' })
  numeroCapitulo: number;

  @IsNumber()
  @IsNotEmpty({ message: 'El ID de la serie no puede estar vacío' })
  serieId: number;
}
