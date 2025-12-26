import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import bcryptjs from 'node_modules/bcryptjs';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register({ password, email, name, role }: RegisterDto) {
    const user = await this.userService.findOneByEmail(email);
    if (user) {
      throw new BadRequestException('El email ya esta registrado');
    }
    const hashedPassword = await bcryptjs.hash(password, 10);

    await this.userService.create({
      name,
      email,
      password: hashedPassword,
      role,
    });
    return { message: 'Usuario registrado correctamente' };
  }

  async login({ email, password }: LoginDto) {
    const user = await this.userService.findOneByEmail(email);
    if (!user) {
      throw new BadRequestException('El usuario no esta registrado');
    }
    const isPasswordValid = await bcryptjs.compare(password, user.password);
    if (!isPasswordValid) {
      throw new BadRequestException('La contraseña es incorrecta');
    }
    const payload = { email: user.email, role: user.role };

    const token = await this.jwtService.signAsync(payload);
    return {
      token: token,
      email: user.email,
      role: user.role,
    };
  }
}
