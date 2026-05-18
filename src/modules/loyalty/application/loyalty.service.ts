import { Injectable } from "@nestjs/common";
import { LoyaltyRepository } from "../infrastructure/loyalty.repository";
import { LoyaltyType } from "../domain/loyalty.entity";
import { UsersRepository } from "../../users/infrastructure/users.repository";

@Injectable()
export class LoyaltyService {
    constructor(
        private readonly loyaltyRepository: LoyaltyRepository,
        private readonly usersRepository: UsersRepository,
    ) {}

async accumulate(user_id: number, points: number) {
    const user = await this.usersRepository.findById(user_id);
    if (!user) throw new Error('Usuário não encontrado');
    
    user.score += points;
    await this.usersRepository.update(user);
    return this.loyaltyRepository.create({ user_id, points, type: LoyaltyType.ACCUMULATE });
}

    async redeem(user_id: number, points: number) {
        const user = await this.usersRepository.findById(user_id);
        if (!user) throw new Error('Usuário não encontrado');

        if (user.score < points) throw new Error('Pontos insuficientes');

        user.score -= points;  
        await this.usersRepository.update(user);
        return this.loyaltyRepository.create({ user_id, points, type: LoyaltyType.REDEEM });
}

    async getHistory(user_id: number) {
        return this.loyaltyRepository.findByUser(user_id);
    }
}