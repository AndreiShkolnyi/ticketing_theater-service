import { Injectable } from "@nestjs/common";
import { TheaterRepositoryPort } from "../../domain/ports/theater.repository.port";

@Injectable()
export class CreateTheaterUserCase {
    public constructor(private readonly theaterRepository: TheaterRepositoryPort) {}

    public execute(name: string, address: string) {
        return this.theaterRepository.create({
            name,
            address
        })
    }
}