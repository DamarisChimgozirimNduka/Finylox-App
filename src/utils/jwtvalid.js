import jwt from "jsonwebtoken";

export const generatetoken = (payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET_TOKEN, {
    expiresIn: process.env.JWT_EXPIRES,
    issuer: process.env.ISSURER,
  }); // for security purposes and shouldnt be the name of the app via the issurer
  return token;
};

export const verifyToken = (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN, {
    issuer: process.env.ISSURER,
  });
  return decoded;
};

export const refreshtoken = (payload) => {
  const token = jwt.sign(payload, process.env.JWT_REFRESHSECRET_TOKEN, {
    expiresIn: process.env.JWT_EXPIRES,
    issuer: process.env.ISSURER,
  }); // for security purposes and shouldnt be the name of the app via the issurer
  return token;
};
