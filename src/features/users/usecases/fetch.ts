import { User } from "../models/user";

export async function fetchUsersUseCase(){
  try {
      const res = await fetch(`${process.env.API_URL}/users`, {
        credentials: "include",
      });
       if (!res.ok) throw new Error("Erreur lors du chargement des utilisateurs");
      const users = await res.json();
      return users as User[];
  } catch (error) {
    console.log("error", error);
    throw new Error((error as Error).message);
  }
}

export async function findUserUseCase(id: number){
  try {
    const res = await fetch(`${process.env.API_URL}/users/${id}`, {
      credentials: "include",
    });
    if (!res.ok) throw new Error("Erreur finding user by id ");
    const user = await res.json();
    return user as User;
  } catch (error) {
    console.log("error", error);
    throw new Error((error as Error).message);
  }
}