import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersRepository } from './infrastructure/users.repository';
import { UserService } from './application/users.service';
import { User } from './domain/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [UsersRepository, UserService],
    exports: [UsersRepository, UserService],
})
export class UsersModule {}