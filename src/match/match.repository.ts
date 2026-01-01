import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { UpdateMatchDto } from './dto/update-match.dto';

@Injectable()
export class MatchRepository {
constructor(@Inject ('PG_POOL') private readonly pool: Pool) {}
    // async findOne(id: number): Promise<any> {
    //     const {rows}= await this.pool.query('SELECT * FROM MATCHES WHERE id=$1',[id]);
    //     return rows[0];
    // }
    // async findAll():Promise <any>{
    //     const all=await this.pool.query('SELECT * FROM MATCHES');
    //     return all;
    // }
    // async editMatch(id:Number,){

    // }
}