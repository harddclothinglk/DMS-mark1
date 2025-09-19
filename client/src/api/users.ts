import api from "../lib/api";

export async function listUsers(): Promise<
  Array<{
    uid: string;
    email: string | null;
    displayName: string | null;
    disabled: boolean;
    role: string | null;
  }>
> {
  const { data } = await api.get("/users");
  return data.users;
}
export async function createUser(body: {
  email: string;
  password: string;
  displayName?: string;
  role?: string;
}) {
  const { data } = await api.post("/users", body);
  return data;
}
