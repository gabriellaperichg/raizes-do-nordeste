import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { LoyaltyHistory } from "../domain/loyalty.entity";

@Injectable()
export class LoyaltyRepository {
    constructor(
        @InjectRepository(LoyaltyHistory)
        private readonly repository: Repository<LoyaltyHistory>
    ) {}

    async create(entry: Partial<LoyaltyHistory>): Promise<LoyaltyHistory> {
        const newEntry = this.repository.create(entry);
        return this.repository.save(newEntry);
    }

    async findByUser(user_id: number): Promise<LoyaltyHistory[]> {
        return this.repository.find({ where: { user_id } });
    }
}