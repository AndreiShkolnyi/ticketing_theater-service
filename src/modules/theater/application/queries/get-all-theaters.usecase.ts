import { Injectable } from "@nestjs/common";
import { TheaterRepositoryPort } from "../../domain/ports/theater.repository.port";

@Injectable()
export class GetAllTheatersUseCase {
    public constructor (private readonly theaterRepository: TheaterRepositoryPort) {}

    public async execute() {
        return await this.theaterRepository.findAll()
    }
}