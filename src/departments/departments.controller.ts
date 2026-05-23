import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    Param,
    ParseIntPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { DepartmentsService } from './departments.service';

@Controller('departments')
export class DepartmentsController {
    constructor(private readonly service: DepartmentsService) { }

    @Post()
    create(@Body() body: { name: string }) {
        return this.service.create(body.name);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id/courses')
    findOneWithCourses(@Param('id', ParseIntPipe) id: number) {
        return this.service.findOneWithCourses(id);
    }


    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: { name: string },
    ) {
        return this.service.update(id, body.name);
    }


    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.service.remove(id);
    }
}
