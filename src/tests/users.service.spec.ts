import { Test } from "@nestjs/testing";
import { UsersService } from "../users/users.service";
import { getRepositoryToken } from "@nestjs/typeorm";
import { User } from "../users/entities/user.entity";

const mockRepo = () => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
});

describe("UsersService", () => {
  let service: UsersService;
  let repo: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useFactory: mockRepo },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repo = module.get(getRepositoryToken(User));
  });

  it("create a new user", async () => {
    const dto = { username: "elyor", email: "elyor@gmail.com" };

    const fakeUser = { id: 1, ...dto };

    repo.create.mockReturnValue(fakeUser);
    repo.save.mockResolvedValue(fakeUser);

    const result = await service.create(dto);

    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalledWith(fakeUser);
    expect(result).toEqual(fakeUser);
  });

  it("return array of users", async () => {
    const users = [{ id: 1 }, { id: 2 }];
    repo.find.mockResolvedValue(users);

    const result = await service.findAll();

    expect(repo.find).toHaveBeenCalled();
    expect(result).toEqual(users);
  });

  it("find one user by id", async () => {
    const user = { id: 1, name: "Asad" };
    repo.findOne.mockResolvedValue(user);

    const result = await service.findOne(1);

    expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    expect(result).toEqual(user);
  });

  it("throw NotFoundException if user not found", async () => {
    repo.findOne.mockResolvedValue(null);

    await expect(service.findOne(1)).rejects.toThrow("User not found");
  });

  it("update a user", async () => {
    const existingUser = { id: 1, name: "Old" };
    const dto = { username: "test" };
    const updatedUser = { id: 1, name: "test" };

    repo.findOne.mockResolvedValue(existingUser);
    repo.save.mockResolvedValue(updatedUser);

    const result = await service.update(1, dto);

    expect(result).toEqual(updatedUser);
  });

  it("delete a user", async () => {
    const user = { id: 1 };

    repo.findOne.mockResolvedValue(user);
    repo.remove.mockResolvedValue(user);

    const result = await service.remove(1);

    expect(repo.remove).toHaveBeenCalledWith(user);
    expect(result).toEqual(user);
  });
});