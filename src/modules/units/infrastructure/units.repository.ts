import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Unit } from '../domain/unit.entity';

@Injectable()
export class UnitsRepository {
    constructor(
        @InjectRepository(Unit)
        private readonly repository: Repository<Unit>,
    ) {}

    // cria uma nova unidade
    async create(unit: Partial<Unit>): Promise<Unit> {
        const newUnit = this.repository.create(unit);
        return this.repository.save(newUnit);
    }

    // buscar uma unidade por id
    async findById(id: number): Promise<Unit | null> {
        return this.repository.findOne({where: { id }});
    }

    // listar todas as unidades
    async findAll(): Promise<Unit[]> {
        return this.repository.find()
    }
}