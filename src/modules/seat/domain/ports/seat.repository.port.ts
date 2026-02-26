import { SeatEntity } from "../entities/seat.entity";

export abstract class  SeatRepositoryPort {
    public abstract findById(id: string): Promise<SeatEntity | null>;
    public abstract findByHall(hallId: string, screeningId: string): Promise<SeatEntity[]>;
}