import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/modules/users/application/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UserService,
        private readonly jwtService: JwtService
    ) {}

    async register(name: string, email: string, cpf: string, password: string) {
    const hash = await bcrypt.hash(password, 10);
    return this.usersService.create({ name, email, cpf, password_hash: hash });
    }

    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);
    
        if(!user) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const passwordMatch = await bcrypt.compare(password, user.password_hash);

        if(!passwordMatch) {
            throw new UnauthorizedException('Credenciais inválidas');
        }

        const token = this.jwtService.sign({ sub: user.id, role: user.role });

        return { accessToken: token };
    }
}