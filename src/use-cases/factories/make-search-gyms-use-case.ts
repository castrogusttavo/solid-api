import { PrismaGymsRepository } from "@/repositories/prisma/prisma-gyms-repository";
import { SearchGymUseCase } from "../search-gym";

export function makeSearchGymsUseCase() {
  const gymsRepository = new PrismaGymsRepository();
  const usecase = new SearchGymUseCase(gymsRepository);

  return usecase;
}
