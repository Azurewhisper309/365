import { Injectable, Logger } from '@nestjs/common';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { DeleteSharedService } from 'src/shared/delete.service';
import { DeleteMatchService } from './delete.service';
import {Cron,CronExpression} from '@nestjs/schedule';
import {ConfigService} from '@nestjs/config';
import { MatchRepository } from './match.repository';

@Injectable()
export class MatchService {
  private readonly logger=new Logger(MatchService.name);
  constructor(private readonly deleteMatchService: DeleteMatchService){}
  // const key=`match:${props}`;
  // create(createMatchDto: CreateMatchDto) {
  //   return 'This action adds a new match';
  // }

  // findAll() {
  //   return `This action returns all match`;
  // }

  // findOne(id: number) {
  //   const key=`match:${id}`;
  //   const cached=await this.cache.get(id);
  //   if (cached) return cached;

  //   const match=await this.matchRepo.getMatch(id);
  //   await this.cache.set(key,match,5);
  // }

  // async update(id: number, updateMatchDto: UpdateMatchDto) {
  //   const key=`match:${id}`;
  //   const old=this.findOne(id);
  //   await this.cache.set(key,match,5);
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} match`;
  // }
  // async Admin(ids: number[], role: string){
  //   if(role!=="admin"){
  //     return "unauthorized";
  //   }
  //   await this.deleteMatchService.DeleteMainService(ids);
  //   return "deletion complete";
  // }

  // @Cron(CronExpression.EVERY_DAY_AT_2PM)
  // async deleteByTime(ids: number[]){}

}
 