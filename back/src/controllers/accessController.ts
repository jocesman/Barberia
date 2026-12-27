import { Request, Response } from "express";
import { getAccessService, recuperarAccessService, contactoUserAccessService } from "../services/accessService";

export const getAccess = async (req: Request, res: Response) => {
    const result = await getAccessService(req.body);
    res.status(200).json(result);
};

export const recuperarAccess = async (req: Request, res: Response) => {
    const email: string = req.params.email;
    await recuperarAccessService(email);
    res.status(200).json(email);
};

export const contactoUserAccess = async (req: Request, res: Response) => {
    const email: string = req.params.email;
    await contactoUserAccessService(email);
    res.status(200).json(email);
};
