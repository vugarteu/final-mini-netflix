import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'El usuario no puede estar vacío' })
  @MinLength(3, { message: 'El usuario debe tener al menos 3 caracteres' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'La contraseña no puede estar vacía' })
  password: string;

  @IsString()
  @IsEmail({}, { message: 'El correo electrónico debe ser válido' })
  email: string;

  @IsEnum(['admin', 'user'], { message: 'El rol debe ser admin o user' })
  role?: UserRole;
}
