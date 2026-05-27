const express = require('express');
const {mongoClient, ServerApiVersion, MongoClient, ObjectId} = require('mongodb');
const cors = require('cors')
const app = express();
const port = process.env.PORT || 3000;

//middleware

app.use(cors());
app.use(express.json())
//pass:simpleDBUser
//pass:3a4DL8SJXmLufOqE


const uri = "mongodb+srv://simpleDBUser:3a4DL8SJXmLufOqE@cluster0.em3mr1u.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri,{
    serverApi:{
        version:ServerApiVersion.v1,
        strict: true,
        deprecationErrors:true,
    }
});


async function run() {
    try{
        await client.connect();
        
        const usersCollection = client.db('usersdb').collection('user');

        app.get('/users', async(req, res) =>{
            const cursor = usersCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        } );


        app.get('/users/:id', async(req,res) =>{
            const id = req.params.id;
            const query = {_id: new ObjectId(id)};
            const result = await usersCollection.findOne(query);
            res.send(result);
        })

        app.post('/user', async(req,res)=>{
            console.log("Data in the server",req.body);
            const newUser = req.body; 
            const result = await usersCollection.insertOne(newUser);
            res.send(result);
        })


        app.put('/users/:id', async(req,res) =>{
            const id = req.params.id;
            const filter = {_id : new ObjectId(id)}
            const user = req.body;
            const UpdatedDoc = {
                $set : {
                    name: user.name,
                    email : user.email
                }
            }
            const options = {
                upsert : true
            };
            console.log(user);
            const result = await usersCollection.updateOne(filter, UpdatedDoc, options);
            res.send(result);
        })

        app.delete('/users/:id', async(req,res)=>{
            console.log(req.params);
            const id = req.params.id

            const query = {_id: new ObjectId(id)}
            const result = await usersCollection.deleteOne(query);
            res.send(result);
        })

        await client.db("admin").command({ping: 1});
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    
    finally{

    }
}

run().catch(console.dir);


app.get('/', (req,res)=>{
    res.send("Simple crud server running ")
});

app.listen(port,()=>{
    console.log(`simple CRUD server running on, ${port}`);
})
