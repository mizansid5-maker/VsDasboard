const mongoose = require("mongoose");
const fs = require("fs");
require("dotenv").config({ path: "./.env" });

const Data = require("./models/DataModel");

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"));

const jsonData = JSON.parse(
    fs.readFileSync("../jsondata.json", "utf-8")
);

const importData = async () => {
    try {
        await Data.deleteMany();

        await Data.insertMany(jsonData);

        console.log("Data Imported");
        process.exit();
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

importData();