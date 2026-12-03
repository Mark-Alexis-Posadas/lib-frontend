export interface User {
  id: number;
  role: "admin" | "staff" | null;
  name: string;
  email: string;
  profile_image?: string | null;
}
