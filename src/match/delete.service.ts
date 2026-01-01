import { Injectable } from "@nestjs/common";
import { MatchRepository } from "./match.repository";

@Injectable()
export class DeleteMatchService{
    constructor(private readonly repo: MatchRepository) {}
    // async DeleteMainService(idsOf: number[]){
    //     for(const id of idsOf){
    //         const found= await this.repo.findOne(id);
    //         if(!found){
    //             continue;
    //         }
    //         await this.repo.delete(id);
    //     }
    //     return "deletion complete";
    // }
} 