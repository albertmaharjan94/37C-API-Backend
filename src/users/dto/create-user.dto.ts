import {
    IsString,
    IsNotEmpty,
    IsEmail,
    MinLength,
    IsOptional,
    IsMongoId,
} from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty({ message: "You must enter name" })
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    username: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsString()
    @IsNotEmpty()
    phoneNumber: string;

    @IsOptional()
    @IsString()
    profilePicture?: string;
}