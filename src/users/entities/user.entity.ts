import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";

@Entity({ name: "users" })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true, name: "first_name" })
  firstName: string;

  @Column({ nullable: true, name: "last_name" })
  lastName: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;
}
