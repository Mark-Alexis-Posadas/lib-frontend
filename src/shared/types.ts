export interface User {
  id: number;
  role: "admin" | "staff" | "member" | null;
  member_id: number | null;
  name: string;
  email: string;
  profile_image?: string | null;
}
