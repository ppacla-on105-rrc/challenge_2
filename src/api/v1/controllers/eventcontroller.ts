import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { getAllEvents } from "../services/eventService";

export const getEvents = (req: Request, res: Response) => {
  return res.status(HTTP_STATUS.OK).json(getAllEvents());
};