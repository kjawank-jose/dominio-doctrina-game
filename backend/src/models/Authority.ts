import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Authority {
    @PrimaryGeneratedColumn()
    id: number = 0;

    @Column()
    name: string = "";

    @Column()
    calling: string = ""; // "Presidente", "Apóstol", "Presidencia de Área"
    
    @Column()
    imageUrl: string = ""; // o guardar imágenes en /public/images/

    @Column({ default: 0 })
    timesShown: number = 0;

    @Column({ default: 0 })
    correctAnswers: number = 0;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    createdAt: Date = new Date();
}