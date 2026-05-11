import { ConflictException, Injectable } from "@nestjs/common";
import { UsersRepository } from "../infrastructure/users.repository";
import { User } from "../domain/user.entity";

@Injectable()
export class UserService {
    constructor(private readonly usersRepository: UsersRepository) {}

    async create(user: Partial<User>) {
        if (!user.email) {
            throw new ConflictException('Email é obrigatório');
        }
    
        const existing = await this.usersRepository.findByEmail(user.email);
    
    if (existing) {
        throw new ConflictException('Email já cadastrado');
    }
    
    return this.usersRepository.create(user);
    }

    async findByEmail(email: string) {
        return this.usersRepository.findByEmail(email);
    }
}
