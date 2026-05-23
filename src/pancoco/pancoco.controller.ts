import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { PancocoService } from './pancoco.service';
import { CreatePancocoDto } from './dto/create-pancoco.dto';
import { UpdatePancocoDto } from './dto/update-pancoco.dto';

@Controller('pancoco')
export class PancocoController {
    constructor(private readonly service: PancocoService) { }

    @Post()
    create(@Body() dto: CreatePancocoDto) {
        return this.service.create(dto);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.service.findOne(id);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePancocoDto) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.service.remove(id);
    }
}
