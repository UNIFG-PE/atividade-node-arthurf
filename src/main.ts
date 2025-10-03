import express from "express";
import "./fs";
import "./path";
import Person from "./person";

const app = express();

const walter = new Person("Walter White");
console.log(walter.sayMyName());

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Listening at http://localhost:${PORT}/`);
});