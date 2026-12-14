import { NextFunction, Request, Response } from "express";
import { StatusCode } from "../common/constants/status-code.enum.js";
import { authorizationService } from "../modules/authorization/authorization.service.js";

export const authorize = (action: string, resource: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = req.user;

      if (!user)
        return res
          .status(StatusCode.UNAUTHORIZED)
          .json({ error: { message: "You need to be log in" } });

      const hasPermission = await authorizationService.hasPermission(
        user.uuid,
        action,
        resource,
      );

      if (!hasPermission)
        return res
          .status(StatusCode.UNAUTHORIZED)
          .json({
            error: {
              message: "You don't have permission to perform this action",
            },
          });

      next();
    } catch (error) {
      next(error);
    }
  };
};
