import { Test, TestingModule } from "@nestjs/testing";
import { UsersService } from "./users.service";

describe("UsersService", () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  describe("findAll", () => {
    it("should return all users", () => {
      const result = service.findAll();
      expect(result).toBeDefined();
    });
  });

  describe("findOne", () => {
    it("should return a user with the given id", () => {
      const id = 1;
      const result = service.findOne(id);
      expect(result).toContain(`#${id}`);
    });
  });

  describe("update", () => {
    it("should update the user with the given id", () => {
      const id = 1;
      const result = service.update(id, {} as any);
      expect(result).toContain(`#${id}`);
    });
  });

  describe("remove", () => {
    it("should remove the user with the given id", () => {
      const id = 1;
      const result = service.remove(id);
      expect(result).toContain(`#${id}`);
    });
  });
});
