import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MatchModule } from './match/match.module';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';


//python server running with data and here i connect to it


@Module({
  imports: [MatchModule, ConfigModule.forRoot({isGlobal: true,}), ScheduleModule.forRoot(), DatabaseModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
