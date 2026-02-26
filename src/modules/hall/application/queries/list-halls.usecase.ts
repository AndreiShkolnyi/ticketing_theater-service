import { Injectable } from "@nestjs/common";
import { HallRepositoryPort } from "../../domain/ports/hall.repository.port";

@Injectable()
export class ListHallsUseCase {
    public constructor (private readonly hallRepository: HallRepositoryPort) {}

    public async execute(theaterId: string) {
        return await this.hallRepository.listByTheater(theaterId);
    }
}