import { Global, Injectable } from "@nestjs/common";

@Global()
@Injectable()
export class DeleteSharedService{
    async deleteService(
        repo:{DeleteRepo:(id:number)=>Promise<any> },
        id:number,
    ){
    return repo.DeleteRepo(id);
    }
}