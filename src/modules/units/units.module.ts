import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnitsRepository } from './infrastructure/units.repository';
import { UnitService } from './application/units.service';
import { Unit } from './domain/unit.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Unit])],
    providers: [UnitsRepository, UnitService],
    exports: [UnitsRepository, UnitService]
})
export class UnitsModule {}