import { IsEmail, IsString, Length } from "class-validator";

export class LoginAuthDto {
    @IsEmail()
    @Length(6, 255)
    email: string;

    @IsString()
    @Length(6, 255)
    password: string;
}