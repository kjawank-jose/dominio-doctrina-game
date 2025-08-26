import { Entity, PrimaryGeneratedColumn, Column, Unique } from "typeorm";

@Entity()
@Unique(["username"])
export class User {
    @PrimaryGeneratedColumn()
    id: number = 0;

    @Column()
    username: string = "";

    @Column()
    years_in_seminary: number = 0;

    @Column({ nullable: true })
    ward: string = "";

    @Column({ nullable: true })
    stake: string = "";

    @Column({ nullable: true })
    teacher_name: string = "";

    @Column({ default: 0 })
    total_score: number = 0;

    @Column({ default: 0 })
    current_streak: number = 0;

    @Column({ default: 0 })
    max_streak: number = 0;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    created_at: Date = new Date();

    @Column()
    password: string = "";

    @Column({ nullable: true })
    token: string = "";
}