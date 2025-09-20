import {  Fetch, FetchOptions } from "@/lib/fetcher";
import { User } from "../models/user";

export async function fetchUsersUseCase(options: FetchOptions = {}): Promise<User[]> {
  try {
    const users = await Fetch.get<User[]>(
      `${process.env.API_URL}/users`,
      options
    );
    return users;
  } catch (error) {
    console.log("error", error);
    throw new Error((error as Error).message);
  }
}

export async function findUserUseCase(
  id: number,
  options: FetchOptions = {}
): Promise<User> {
  try {
    const user = await Fetch.get<User>(
      `${process.env.API_URL}/users/${id}`,
      options
    );
    return user;
  } catch (error) {
    console.log("error", error);
    throw new Error((error as Error).message);
  }
}


  export async function findAuthUserUseCase(options: FetchOptions = {}) : Promise<User> {
    try {
      const user = await Fetch.get<User>(
        `http://localhost:8080/users/me`,
        options
      );
      // const user = await res.json();
      console.log("user fetched in usecase", user);
      
      return user;
    } catch (error) {
      console.log("error", error);
      throw new Error((error as Error).message);
    }
  }