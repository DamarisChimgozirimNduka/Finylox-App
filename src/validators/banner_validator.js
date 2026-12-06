import { body, check, param } from "express-validator";

export class BannerValidator{
    static CreateNewBanner(){
        return[
            body("Title")
            .trim()
            .notEmpty().withMessage("Title cant be Empty")
           .isString().withMessage(" must be a text"),

           body("Subtitle")
            .trim()
            .notEmpty().withMessage("Subtitle cant be Empty")
           .isString().withMessage(" must be a text"),

           check("Image").custom((value, {req})=>{
            if(!req.file){
               throw new Error("Insert your Image") 
            }
            return true;
           }),

           body("Link")
            .trim()
            .notEmpty().withMessage("Link cant be Empty")
           .isString().withMessage(" must be a text"),

           body("StartDate")
            .trim()
            .notEmpty().withMessage("StartDate cant be Empty")
           .isDate().withMessage(" must be a Date"),

           body("EndDate")
            .trim()
            .notEmpty().withMessage("EndDate cant be Empty")
           .isDate().withMessage(" must be a Date"),

           body("Order")
            .notEmpty().withMessage("Order cant be Empty")
           .isNumeric().withMessage(" must be a Number"),

           param("id").notEmpty()
        ]
    }
}