import { Module } from '@nestjs/common';
import { PancocoService } from './pancoco.service';
import { PancocoController } from './pancoco.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PancocoController],
  providers: [PancocoService],
})
export class PancocoModule { }
