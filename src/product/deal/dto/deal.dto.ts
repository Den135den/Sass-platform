import { PickType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import {
  IsString,
  IsNumber,
  IsEnum,
  IsOptional,
  IsDateString,
  ValidateNested,
  IsNotEmpty,
  IsDefined,
} from 'class-validator';
import { CreateClientDto } from 'src/product/crm/dto/crm.dto';

export enum DealStatus {
  OPEN = 'open',
  CLOSED = 'closed',
  IN_PROGRESS = 'in_progress',
}

export class DealClientDto extends PickType(CreateClientDto, [
  'id',
  'name',
] as const) {}

export class DealDto {
  @IsOptional()
  id?: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @Type(() => Number)
  @IsNumber()
  amount: number;

  @IsEnum(DealStatus)
  @IsNotEmpty({ message: 'Status is required' }) // <- обов’язково
  status: DealStatus;

  @IsString()
  @IsNotEmpty()
  stage: string;

  @ValidateNested()
  @Type(() => DealClientDto)
  client: DealClientDto;

  @IsDateString()
  @IsOptional()
  createdAt?: string;

  @IsDateString()
  @IsOptional()
  updatedAt?: string;
}
