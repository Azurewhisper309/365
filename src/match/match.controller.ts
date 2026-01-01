import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { MatchService } from './match.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';

import {DatabaseModule} from 'src/database/database.module';

@Controller('match')
export class MatchController {
  constructor(private readonly matchService: MatchService, private readonly databaseModule: DatabaseModule) {}

  // @Get(':id')
  // getMatch(@Param('id') id: number) {
  //   return this.matchService.getMatch(id);
  // }

  // @Get()
  // getMatches() {
  //   return this.matchService.getMatches();
  // }
  // @Get('dbtest')
  // async dbTest() {
  //   return this.databaseModule;
  // }

  // @Patch(':id')
  // setHalfTimer(@Param('id') id: number) {
  //   return this.matchService.setHalfTimer(id);
  // }

  // @Delete('expired')
  // deleteByTime(@Body('ids') ids: number[]) {
  //   return this.matchService.deleteByTime(ids);
  // }

  // @Delete('admin')
  // adminDelete( @Body('ids') ids: number[] , @Req() req) {
  //   return this.matchService.Admin(ids, req.user.role);
  // }
}