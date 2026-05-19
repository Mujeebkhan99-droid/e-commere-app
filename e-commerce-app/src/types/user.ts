export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
  createdAt: string;
  updatedAt: string;
}

// Client side profile identity mapping (Zustand Auth mapping layout)
export interface IUserProfile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
}

// Registration payload contract structure
export interface IRegisterInput {
  name: string;
  email: string;
  password: string;
}