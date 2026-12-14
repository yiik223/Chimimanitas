import { IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID, Min } from 'class-validator';

export class CreateProductDto {
  @IsString() @IsNotEmpty() name: string;
  @IsOptional() @IsString() description?: string;
  @IsInt() @Min(0) price: number;
  @IsOptional() @IsInt() @Min(0) stock?: number;
  @IsOptional() @IsUrl() imageUrl?: string;
  @IsOptional() @IsUUID() categoryId?: string;
}