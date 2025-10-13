import {
  IsEmail,
  IsString,
  MinLength,
  IsNotEmpty,
  Length,
  Matches,
} from 'class-validator';
import { UserRole } from 'src/user/entities/user.entity';

export class RegisterDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @IsString()
  @IsNotEmpty()
  @Length(10, 10, { message: 'phone number must be exactly 10 digits' })
  @Matches(/^[0-9]+$/, { message: 'phone number must contain only digits' })
  phone: string;

  @IsString()
  role: UserRole;
}
