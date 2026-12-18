import { BadRequestException, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  
  constructor(
    @InjectModel(User.name) private readonly studentModel: Model<UserDocument>
  ) { }

  async create(createUserDto: CreateUserDto) {
    const existingEmail = await this.studentModel.findOne({ email: createUserDto.email });
    if (existingEmail) throw new HttpException('Duplicate email', HttpStatus.FORBIDDEN);

    const existingUsername = await this.studentModel
      .findOne({ username: createUserDto.username });
    if (existingUsername)
      throw new BadRequestException("Username already exists");

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);
    const student = new this.studentModel({
      ...createUserDto,
      password: hashedPassword,
      profilePicture: createUserDto.profilePicture || "default-profile.png",
    });
    await student.save();
    return student;
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
