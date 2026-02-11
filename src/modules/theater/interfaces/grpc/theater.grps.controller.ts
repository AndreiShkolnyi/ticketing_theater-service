import { Controller } from "@nestjs/common";
import { GetAllTheatersUseCase } from "../../application/queries/get-all-theaters.usecase";
import { GetTheaterUseCase } from "../../application/queries/get-theater.usecase";
import { CreateTheaterUserCase } from "../../application/commands/create-theater.usecase";
import { GrpcMethod } from "@nestjs/microservices";
import type { CreateTheaterRequest, CreateTheaterResponse, GetTheaterRequest, GetTheaterResponse, ListTheatersResponse } from "@choncinema/contracts/gen/ts/theater";

@Controller()
export class TheaterGrpcController {
    public constructor (
        private readonly listUC: GetAllTheatersUseCase,
        private readonly getUC: GetTheaterUseCase,
        private readonly createUC: CreateTheaterUserCase
    ) {}

    @GrpcMethod('TheaterService', 'ListTheaters')
    public async getAllTheaters(): Promise<ListTheatersResponse> {
        const theaters = await this.listUC.execute();
        return {
            theaters
        }
    }

    @GrpcMethod('TheaterService', 'GetTheater')
    public async getTheaterById(data: GetTheaterRequest): Promise<GetTheaterResponse> {
        const theater = await this.getUC.execute(data.id);
        return {
            theater
        }
    }

     @GrpcMethod('TheaterService', 'CreateTheater')
    public async createTheater(data: CreateTheaterRequest): Promise<CreateTheaterResponse> {
        const { name, address } = data
        const theater = await this.createUC.execute(name, address);
        return {
            theater
        }
    }
}