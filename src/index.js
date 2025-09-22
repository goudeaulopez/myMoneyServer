import express, { json } from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const app = express()

app.use(json())

const mongoUri = process.env.MONGO_URI  //"mongodb+srv://goudeaulopez_db_user:rYvhiRdHGzmYr6sJ@mymoneycluster.b5ydotm.mongodb.net/?retryWrites=true&w=majority&appName=myMoneyCluster";
if (!mongoUri) {
  throw new Error(
    `MongoURI was not supplied.  Make sure you watch the video on setting up Mongo DB!`
  );
}

mongoose.set("strictQuery", true);
// resolves future deprecation issue with Mongoose v7

mongoose.connect(mongoUri);
mongoose.connection.on("connected", () => {
  console.log("Connected to mongo instance yeah");
});
mongoose.connection.on("error", (err) => {
  console.error("Error connecting to mongo", err);
});




app.get("/", (req,res) => {
    res.send("my express app en camino")
})
app.listen(3000,() => {
    console.log("listen on port 3000");
    
})


//goudeaulopez_db_user
//rYvhiRdHGzmYr6sJ

//mongodb+srv://goudeaulopez_db_user:rYvhiRdHGzmYr6sJ@mymoneycluster.b5ydotm.mongodb.net/?retryWrites=true&w=majority&appName=myMoneyCluster

/*
                    user_id 
                    title 
                    amount 
                    category 
                    created_at 

*/