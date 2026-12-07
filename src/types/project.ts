
export type LocalUser = {
  id: number;
  name: string;
  foto: string;
};

export type ApiUser = {
  id: string;
  name: string;
  avatar: string;
};

export type DialogTarget = "local" | "api";

export type DialogUser = LocalUser | ApiUser;
