import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DepartmentsService {
    constructor(private readonly prisma: PrismaService) { }

    async create(name: string) {
        return this.prisma.department.create({ data: { name } });
    }

    async findAll() {
        return this.prisma.department.findMany({ orderBy: { id: 'asc' } });
    }

    async findOneWithCourses(id: number) {
        const dept = await this.prisma.department.findUnique({
            where: { id },
            include: { courses: { orderBy: { id: 'asc' } } },
        });
        if (!dept) throw new NotFoundException(`Department ${id} no existe`);
        return dept;
    }

    // ✅ NUEVO
    async update(id: number, name: string) {
        const dept = await this.prisma.department.findUnique({ where: { id } });
        if (!dept) throw new NotFoundException(`Department ${id} no existe`);
        return this.prisma.department.update({ where: { id }, data: { name } });
    }

    // ✅ NUEVO
    async remove(id: number) {
        const dept = await this.prisma.department.findUnique({ where: { id } });
        if (!dept) throw new NotFoundException(`Department ${id} no existe`);
        return this.prisma.department.delete({ where: { id } });
    }
}
