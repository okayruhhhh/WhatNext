const express=require("express");
const cors=require("cors");
const {MongoClient,ObjectId}= require("mongodb");
require("dotenv").config();

const app=express();
app.use(cors());
app.use(express.json());
	
app.post("/ss",(req,res)=>{
		const url=process.env.MONGO_URI;
		const con=new MongoClient(url)
		const db=con.db(process.env.DB_NAME);
		const coll=db.collection("student");
		const doc={"name":req.body.name,"choice":req.body.choice};
		coll.insertOne(doc)
		.then(response=>{
			res.send(response);
		})
		.catch(error=>{
			res.send(error);
			})
	});

app.get("/gs",(req,res)=>{
		const url=process.env.MONGO_URI;
		const con=new MongoClient(url)
		const db=con.db(process.env.DB_NAME);
		const coll=db.collection("student");
		coll.find().toArray()
		.then(response=>{
			res.send(response);
		})
		.catch(error=>{
			res.send(error);
			})
	});

app.delete("/ds",(req,res)=>{
		const url=process.env.MONGO_URI;
		const con=new MongoClient(url)
		const db=con.db(process.env.DB_NAME);
		const coll=db.collection("student");
		const doc={"_id":new ObjectId(req.body._id)};
		coll.deleteOne(doc)
		.then(response=>{
			res.send(response);
		})
		.catch(error=>{
			res.send(error);
			})
	});
	
	
app.listen(9000,()=>{console.log("ready @ 9000"); });