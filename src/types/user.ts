export type UserId = number | string;

export interface User {
  id: UserId;
  name: string;
  age: number;
}

export type UserInput = Omit<User, "id">;