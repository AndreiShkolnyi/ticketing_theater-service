import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import type { CreateHallRequest, CreateHallResponse, GetHallRequest, GetHallResponse, ListHallsRequest, ListHallsResponse } from "@choncinema/contracts/gen/ts/hall";
import { ListHallsUseCase } from "../../application/queries/list-halls.usecase";
import { GetHallUseCase } from "../../application/queries/get-hall.usecase";
import { CreateHallUserCase } from "../../application/commands/create-hall.usecase";

@Controller()
export class HallGrpcController {
    public constructor (
        private readonly listUC: ListHallsUseCase,
        private readonly getUC: GetHallUseCase,
        private readonly createUC: CreateHallUserCase
    ) {}

    @GrpcMethod('HallService', 'ListHalls')
    public async getAllHalls(data: ListHallsRequest): Promise<ListHallsResponse> {
        const halls = await this.listUC.execute(data.theaterId);
        return {
            halls
        }
    }

    @GrpcMethod('HallService', 'GetHall')
    public async getHallById(data: GetHallRequest): Promise<GetHallResponse> {
        const hall = await this.getUC.execute(data.id);
        return {
            hall
        }
    }

     @GrpcMethod('HallService', 'CreateHall')
    public async create(data: CreateHallRequest): Promise<CreateHallResponse> {
        const hall = await this.createUC.execute(data);
        return {
            hall
        }
    }
}