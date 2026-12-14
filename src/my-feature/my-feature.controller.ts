import { Controller, Get, Post, Body } from '@nestjs/common';
import { MyFeatureService } from './my-feature.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Controller('my-feature') // localhost<PORT>/my-feature // prefix
export class MyFeatureController {
  constructor(private readonly myFeatureService: MyFeatureService) {}

  @Get('/show') // localhost<PORT>/my-feature/show
  getSomething() {
    return 'Hello from my feature';
  }

  @Get('/') // localhost<PORT>/my-feature/
  getAllUsers() {
    return this.myFeatureService.getUser();
  }

  @Post('/') // localhost<PORT>/my-feature/
  createUser(
    @Body() userData: CreateUserDto, // client body
  ) {
    return this.myFeatureService.createUser(userData);
  }

  // create 3 more endpoints for update, delete, and get user by id
  // @Get('/:id')  // "/localhost:<PORT>/first-feature/:id"
  // @Put('/:id')  // "/localhost:<PORT>/first-feature/:id"
  // Make DTO for update user, and use it in the update endpoint
  // @Delete('/:id')  // "/localhost:<PORT>/first-feature/:id"
  // if id is 123 return "Deleted" else return "Not Deleted"
}
