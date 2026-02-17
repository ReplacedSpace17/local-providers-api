import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create.user.dto';

@Injectable()
export class UsersService {
    create(CreateUserDto: CreateUserDto){
        return {
            id: Date.now(),
            ...CreateUserDto
        };
    }

    findAll(){
        return [
            { id: 1, name: 'John Doe' },
            { id: 2, name: 'Jane Doe' },
        ];
    }
    

}
