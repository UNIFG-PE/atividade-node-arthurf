import fs from "fs";

const dir = "pasta";

if(!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
    fs.renameSync(dir, "minha pasta");
}