import jwt from "jsonwebtoken";

export const generatetoken = (payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET_TOKEN, {
    expiresIn: process.env.JWT_EXPIRES,
    issuer: "finloyx",
  }); // for security purposes and shouldnt be the name of the app
  return token;
};

export const verifyToken = (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN, {
    issuer: process.env.ISSURER,
  });
  return decoded;
};
