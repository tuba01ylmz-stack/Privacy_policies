export interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  phone: string;
  ssn: string;
  salary: number;
  role: "admin" | "user";
  address: string;
  creditCard: string;
}

export interface SafeUser {
  id: number;
  username: string;
  email: string;
  role: "admin" | "user";
}

export type DemoResult = {
  type: "vulnerable" | "secure" | "info";
  title: string;
  description: string;
  payload?: string;
  response?: string;
  logOutput?: string[];
};
