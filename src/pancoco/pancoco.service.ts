import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePancocoDto } from './dto/create-pancoco.dto';
import { UpdatePancocoDto } from './dto/update-pancoco.dto';

@Injectable()
export class PancocoService {
    constructor(private readonly prisma: PrismaService) { }

    async create(dto: CreatePancocoDto) {
        return this.prisma.panCoco.create({ data: dto });
    }

    async findAll() {
        return this.prisma.panCoco.findMany({ orderBy: { id: 'asc' } });
    }

    async findOne(id: number) {
        const item = await this.prisma.panCoco.findUnique({ where: { id } });
        if (!item) throw new NotFoundException(`PanCoco ${id} no existe`);
        return item;
    }

    async update(id: number, dto: UpdatePancocoDto) {
        await this.findOne(id); // lanza 404 si no existe
        return this.prisma.panCoco.update({ where: { id }, data: dto });
    }

    async remove(id: number) {
        await this.findOne(id); // lanza 404 si no existe
        return this.prisma.panCoco.delete({ where: { id } });
    }
}
