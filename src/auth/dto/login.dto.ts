import { IsEmail, IsNumber, IsString } from 'class-validator';

export class LoginrDto {
  @IsNumber()
  id: number;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsString()
  role: string;
}
