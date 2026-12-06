import { DevEnv } from "./envdev.js";
import { ProdEnv } from "./envprod.js";

export function EnvUrl(){
    if(process.env.NODE_ENV ==="production"){
        return ProdEnv;
    }
    return DevEnv;
    
    
}