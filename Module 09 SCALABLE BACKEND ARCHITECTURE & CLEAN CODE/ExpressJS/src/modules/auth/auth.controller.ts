import type { Request, Response } from "express";
import { authService } from "./auth.service.ts";
import sendResponse from "../../utils/sendResponse.ts";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserFromDB(req.body);

    const { refreshToken } = result;
    res.cookie("refreshToken", refreshToken, {
      secure: false, // http->false, https->true | in production, set secure:true
      httpOnly: true, // only server can access this cookie or prevent XSS attacks
      sameSite: "lax", // prevent CSRF attacks | "name", "lax", "strict"
      // maxage: 10 * 24 * 60 * 60 * 1000, // 10 days in milliseconds
      path: "/",
      domain: "localhost", // in production, set domain to your domain name : .example.com
    });

    // res.status(200).json({
    //   success: true,
    //   message: "User login successfully",
    //   data: result,
    // });

    sendResponse(res,{
      statusCode: 200,
      success: true,
      message: "User login successfully",
      data: result,
    })
  } catch (error: any) {
    // res.status(500).json({
    //   success: false,
    //   message: error?.message,
    //   error: error,
    // });

    sendResponse(res,{
      statusCode: 500,
      success: false,
      message: error?.message,
      error: error,
    })
  }
};


const generateToken = async (req: Request, res: Response) => {
  try {
     console.log(req.cookies.refreshToken);
    const result = await authService.generateAccessToken(req.cookies.refreshToken);


    res.status(200).json({
      success: true,
      message: "Access token generated successfully",
      data: result,
    });

    


  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};


export const authController = {
  loginUser,
  generateToken,
};
