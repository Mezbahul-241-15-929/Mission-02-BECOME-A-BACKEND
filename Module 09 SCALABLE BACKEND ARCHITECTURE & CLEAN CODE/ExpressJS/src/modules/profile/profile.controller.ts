import type { Request, Response } from "express";
import { profileService } from "./profile.service.ts";

const createProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createProfileDB(req.body);

    res.status(201).json({
      success: true,
      message: "user created",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const profileController = {
  createProfile,
};
