import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("scripture")
export class Scripture {
    @PrimaryGeneratedColumn()
    id: number = 0;

    @Column()
    book: string = ""; // "AT", "NT", "BoM", "D&C"

    @Column()
    reference: string = ""; // "Moisés 1:39"

    @Column("text")
    key_phrase: string = ""; // Frase clave

    @Column("text")
    full_text: string = ""; // Texto completo

    @Column({ default: 0 })
    times_shown: number = 0; // Estadísticas

    @Column({ default: 0 })
    correct_answers: number = 0; // Estadísticas

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    created_at: Date = new Date();
}