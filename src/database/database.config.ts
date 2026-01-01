import {ConfigService } from '@nestjs/config';
import { Injectable,Global } from '@nestjs/common';

@Global()
@Injectable()
export class DatabaseConfig {
    constructor(private configService: ConfigService){}
    async testConnection():Promise<any>{
    const {Client}=require('pg');
    const db_url=this.configService.get<string>('DATABASE_URL');
    const client= new Client({
        connectionString: db_url,
    });
    console.log(db_url,"database url");
    try{
        await client.connect();
        const res= await client.query('SELECT NOW()');
        await client.end();
        return {time:res.rows[0]};
    }
    catch(error){
        return {error: error.message};
    }
}
}