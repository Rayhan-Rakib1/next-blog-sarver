import { Prisma, User } from "@prisma/client";
import { prisma } from "../confiq/db";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const getAllUser = async () => {
  const result = await prisma.user.findMany();
  return result;
};

const getSingleUser = async (id: number) => {
  const result = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      isVerified: true,
      createdAt: true,
      updatedAt: true,
      phone: true,
      picture: true,
      post: true,
      role: true,
      status: true,
    },
  });
  return result;
};

const createUser = async (payload: Prisma.UserCreateInput): Promise<User> => {
  const createUser = await prisma.user.create({ data: payload });
  return createUser;
};
const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new Error("User not found");
  }

  // ✅ JWT generate
  const token = jwt.sign(
    { id: user.id, email: user.email, password: password},
    process.env.JWT_SECRET as string,
    { expiresIn: "1d" }
  );

   return ({ id: user.id, name: user.name, email: user.email });
}

const updateSingleUser = async (id: number, payload: Partial<User>) => {
  const updatedUser = await prisma.user.update({
    where: { id },
    data: payload,
  });
  return updatedUser;
};

const deleteUser = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new Error(`User with id ${id} not found`);
  return prisma.user.delete({ where: { id } });
};

export const UserServices = {
  createUser,
  loginUser,
  getAllUser,
  getSingleUser,
  updateSingleUser,
  deleteUser,
};
