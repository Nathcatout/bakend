import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class CreatePancocoDto {
    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsNumber()
    @IsPositive()
    price!: number;

    @IsString()
    @IsNotEmpty()
    category!: string;
}