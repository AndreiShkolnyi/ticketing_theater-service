import { Module } from '@nestjs/common';
import { PrismaModule } from './infra/prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { TheaterModule } from './modules/theater/interfaces/theater.module';
import { HallModule } from './modules/hall/interfaces/hall.module';
import { SeatModule } from './modules/seat/seat.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),  PrismaModule, TheaterModule, HallModule, SeatModule],
})
export class AppModule {}
