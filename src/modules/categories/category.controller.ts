import { Request, Response } from "express";
import { categoryService } from "./category.service.js";
import { StatusCode } from "../../common/constants/status-code.enum.js";

export const getAllCategoryController = async (req: Request, res: Response) => {
  const categories = await categoryService.getAll();

  return res.status(StatusCode.OK).json({ data: categories });
};

export const getByUuidCategoryController = async (
  req: Request,
  res: Response,
) => {
  const { uuid } = req.params as { uuid: string };

  const category = await categoryService.getByUuid(uuid);

  return res.status(StatusCode.OK).json({ data: category });
};

export const createCategoryController = async (req: Request, res: Response) => {
  const category = await categoryService.create(req.body);

  return res.status(StatusCode.CREATED).json({ data: category });
};

export const updateCategoryController = async (req: Request, res: Response) => {
  const { uuid } = req.params as { uuid: string };

  const category = await categoryService.update(uuid, req.body);

  return res.status(StatusCode.OK).json({ data: category });
};

export const deleteCategoryController = async (req: Request, res: Response) => {
  const { uuid } = req.params as { uuid: string };

  const category = await categoryService.delete(uuid);

  return res.status(StatusCode.OK).json({ data: category });
};
