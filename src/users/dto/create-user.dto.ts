import { IsNotEmpty } from "class-validator";

export class CreateUserDto {
  username: any;

  @IsNotEmpty()
  password: string;
}
