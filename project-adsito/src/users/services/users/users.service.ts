import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/users/dtos/user.dto';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable() /* estas etiquetas se conocen como decorador*/
export class UsersService {

    users: User[] = [];

    constructor(@InjectRepository(User) private userRepo: Repository<User>){}

    async findAll(){
        
        this.users = await this.userRepo.find();/* realizando consulta en la db y trayendo datos*/
        return this.users;
        
    }

    async create(dto: CreateUserDto): Promise<User> {

        const newUser = this.userRepo.create(dto);
        return this.userRepo.save(newUser);

    }

   async update(id: number, userData: Partial<User>): Promise<User> {
    const user = await this.userRepo.findOneBy({ id });

    if (!user) {
        throw new Error('Usuario no encontrado');
    }

    Object.assign(user, userData);
    return this.userRepo.save(user);
}


    async remove(id: number): Promise<void> {

        await this.userRepo.delete(id);
        
    }

}
