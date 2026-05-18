import { Injectable  } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from '../domain/user.entity';

@Injectable()
export class UsersRepository {
    constructor(
        @InjectRepository(User)
        private readonly repository: Repository<User>,
    ) {}

    // cria novo usuário
    async create(user: Partial<User>): Promise<User> {
        const newUser = this.repository.create(user);
        return this.repository.save(newUser);
    }

    // buscar usuário por email
    async findByEmail(email: string): Promise<User | null> {
        return this.repository.findOne({ where: { email } });
    }

    // busca usuário por id
    async findById(id: number): Promise<User | null> {
        return this.repository.findOne({ where: { id } });
    }

    async update(user: User): Promise<User> {
    return this.repository.save(user);
}

}