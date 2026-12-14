import { Injectable } from '@nestjs/common';
import { UserData, UserDataType, } from './entity/user.entity.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class MyFeatureService {
  getUser() {
    return UserData;
  }

  createUser(userData: CreateUserDto) {
    const newUser: UserDataType = {
      id: UserData.length + 1,
      name: userData.name ?? 'Default Name',
      email: userData.email ?? 'Default Email',
    };
    UserData.push(newUser);
    return newUser;
  }
}
