import { Injectable } from "@nestjs/common";
import { UnitsRepository } from "../infrastructure/units.repository";
import { Unit } from "../domain/unit.entity";

@Injectable()
export class UnitService {
    constructor(private readonly unitsRepository: UnitsRepository) {}

    async create(unit: Partial<Unit>) {
        return this.unitsRepository.create(unit);
    }

    async findById(id: number) {
        return this.unitsRepository.findById(id);
    }

    async findAll() {
        return this.unitsRepository.findAll();
    }
}