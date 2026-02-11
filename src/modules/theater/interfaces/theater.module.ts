import { Module } from "@nestjs/common";
import { TheaterGrpcController } from "./grpc/theater.grps.controller";
import { TheaterRepositoryPort } from "../domain/ports/theater.repository.port";
import { TheaterPrismaRepository } from "../infrastructure/prisma/theater.prisma.repository";
import { GetAllTheatersUseCase } from "../application/queries/get-all-theaters.usecase";
import { GetTheaterUseCase } from "../application/queries/get-theater.usecase";
import { CreateTheaterUserCase } from "../application/commands/create-theater.usecase";

@Module({
    controllers: [TheaterGrpcController],
    providers: [
        {
            provide: TheaterRepositoryPort,
            useClass: TheaterPrismaRepository
        },
        GetAllTheatersUseCase,
        GetTheaterUseCase,
        CreateTheaterUserCase
    ]
})
export class TheaterModule {

}