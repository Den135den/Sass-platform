import { IsEmail, IsString, IsOptional, IsNumber } from 'class-validator';

export class LoginDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  role?: string;
}
