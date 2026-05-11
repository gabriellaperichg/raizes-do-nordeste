import { Controller, Post, Body, Get, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './application/auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    register(@Body() body: {name: string; email:string; cpf: string; password: string}) {
        return this.authService.register(body.name, body.email, body.cpf, body.password);
    }

    @Post('login')
    login(@Body() body: {email: string; password: string}) {
        return this.authService.login(body.email, body.password);
    }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    getProfile(@Request() req) {
        return req.user;
    }
}