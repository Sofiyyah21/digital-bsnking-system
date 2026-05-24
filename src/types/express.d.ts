import { ICustomer } from "../models/customer.model";

declare global {
  namespace Express {
    interface Request {
      user?: ICustomer;
    }
  }
}