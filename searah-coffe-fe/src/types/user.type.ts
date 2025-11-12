export interface UserType {
  id: number;
  name: string;
  phone: string;
  email: string;
  role: "customer" | "admin";
}
