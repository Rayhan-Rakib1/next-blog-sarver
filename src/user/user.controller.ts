import { Request, Response } from "express";
import { UserServices } from "./user.services";

const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await UserServices.getAllUser();
    res.status(200).json(result); // ✅ 200 OK
  } catch (error) {
    res.status(500).json({ error: (error as Error).message }); // ✅ proper error
  }
};


const getSingleUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await UserServices.getSingleUser(Number(id));
    res.status(200).json(result)
  } catch (error) {
    res.status(201).send(error);
  }
};

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await UserServices.createUser(req.body);
    res.status(200).json(result); 
  } catch (error) {
    res.status(500).json({ error: (error as Error).message }); // ✅ Better error handling
  }
};
const loginUser = async (req: Request, res: Response) => {
  try {
    const {email, password} = req.body;
    const result = await UserServices.loginUser(email, password);
    res.status(201).json(result); 
  } catch (error) {
    res.status(500).json({ error: (error as Error).message }); // ✅ Better error handling
  }
};


const updateSingleUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const payload = req.body;
    const result = await UserServices.updateSingleUser(Number(id), payload);
    res.status(201).json(result)
  } catch (error) {
    res.status(201).send(error);
  }
};
const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await UserServices.deleteUser(Number(id));
    res.status(200).json(result)
  } catch (error) {
    res.status(500).send(error);
  }
};

export const UserController = {
    getAllUser, getSingleUser, createUser, updateSingleUser, deleteUser, loginUser
}