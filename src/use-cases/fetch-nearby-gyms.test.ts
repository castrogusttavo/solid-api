import { InMemoryGymsRepository } from "@/repositories/in-memory/in-memory-gym-repository";
import { beforeEach, describe, expect, it } from "vitest";
import { FetchNearbyGymsUseCase } from "./fetch-nearby-gyms";

let gymsRepository: InMemoryGymsRepository;
let sut: FetchNearbyGymsUseCase;

describe("Fetch Nearby Gyms Use Case", () => {
  beforeEach(() => {
    gymsRepository = new InMemoryGymsRepository();
    sut = new FetchNearbyGymsUseCase(gymsRepository);
  });

  it("should be able to fetch nearby gyms", async () => {
    await gymsRepository.create({
      title: 'Near Gym',
      description: 'Description',
      phone: '123456789',
      latitude: -23.9638172,
      longitude: -46.3789274,
    })

    await gymsRepository.create({
      title: 'Far Gym',
      description: 'Description',
      phone: '123456789',
      latitude: -23.9808622,
      longitude: -46.2422402,
    })

    const { gyms } = await sut.execute({
      userLatitude: -23.9670607,
      userLongitude: -46.3743433,
    })

    expect(gyms).toHaveLength(1);
    expect(gyms).toEqual([
      expect.objectContaining({
        title: 'Near Gym',
      })
    ])
  });
});
