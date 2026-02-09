import { Controller, Delete, Get, Put, Post, Param, Body } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dtos/user.dto';
import { UsersService } from 'src/users/services/users/users.service';

@Controller('users') /* Endpoint para users */
export class UsersController {

    constructor(private usersService: UsersService){}

    @Get()
    getUsers(){
        return this.usersService.findAll(); 
    }
    
    @Post()
    create(@Body() body: CreateUserDto) {
        return this.usersService.create(body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body) {
        return this.usersService.update(+id, body);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.usersService.remove(+id);
    }

}