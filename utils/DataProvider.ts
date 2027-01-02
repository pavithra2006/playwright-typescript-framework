import * as fs from "fs"; //fs --> file systems - node js build in module
//used to read , write, delete files &  check if file exist
import {parse} from "csv-parse/sync"; //external npm library - synchronous parsing
//import parse function from the library
//converts csv into javascript data structure
//ex: username,password               [{ username: "Admin", password: "admin123" },
//   Admin,admin123                       { username: "user", password: "user123" }]
import * as XSLX from "xslx"; // external npm library
//used to do read, write excel operations

//export -- makes this class accessible from other ts files
export class DataProvider{
    //class static methods without object creation
    static readJson(filePath:string){
        const raw = fs.readFileSync(filePath,"utf8"); //utf8 --> reads content as text
        return JSON.parse(raw); //JSON converts json formatted text --> json objects/ array
    }
    static readCsv(filePath:string){
        const raw = fs.readFileSync(filePath); // here csv parser can accept raw buffer from readFileSync
        return parse(raw,{columns:true, //column param tells module that 1st row is header
                    skip_empty_lines:true}); //ignores empty row
        //parse is a csv-parse module method --> converts csv into js objects/array

    }
    static readExcel(filePath:string){
        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        return XLSX.utils.sheet_to_json(worksheet,{header:1});
    }
}