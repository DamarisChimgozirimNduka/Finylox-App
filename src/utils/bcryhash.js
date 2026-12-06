import bcrypt from "bcryptjs";
export const hashing = async (password) => {
    const hashed = await bcrypt.hash(password,10);
    return hashed;
};
export const comparehashed = async(password, hashedpassword)=>{
    const isMatch = await bcrypt.compare(password,hashedpassword);
    return isMatch;                                                                              
}


