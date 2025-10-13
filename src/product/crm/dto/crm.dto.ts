import { IsOptional, IsBoolean } from 'class-validator';
import { RegisterDto } from 'src/auth/dto/register.dto';

export class CreateClientDto extends RegisterDto {
  @IsOptional()
  id?: number;

  @IsOptional()
  name?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
