import React,{use, useState} from 'react';
import { Link } from 'react-router';



const Users = ({usersPromise}) => {
    const initialsUsers = use(usersPromise);
    const [users, setUsers] = useState(initialsUsers)
    const handleAddUser = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const newUser = {name, email};
        console.log(newUser);   

        //create user in the db

        fetch('http://localhost:3000/user',{
            method:'POST',
            headers:{
                'content-type' :'application/json'
            },
            body:JSON.stringify(newUser)
        })
        .then(res=> res.json())
        .then(data =>{
            console.log(data);
            if(data.insertedId){
                newUser._id = data.insertedId;
                const newUsers = [...users,newUser];
                setUsers(newUsers)
                alert("Data Added SUccessfully")
                e.target.reset();
            }
        })
    }

    const handleUserDelete = (id) =>{
        console.log("delete this user", id)
        fetch(`http://localhost:3000/users/${id}`,{method:"DELETE"})
        .then(res=> res.json())
        .then(data =>{

            if(data.deletedCount){
                console.log('after Delete', data);
                const remainingUsers = users.filter(user => user._id !== id);
                setUsers(remainingUsers);
            }
            
        })
    }
    return (
        <div>
            <div>
                <h4>Users: {users.length}</h4>
                <div>
                    <form action="" onSubmit={handleAddUser}>
                        <input type="text" placeholder="Enter Your name" name="name" /><br />
                        <input type="email" placeholder="Enter Your email" name="email" /><br />
                        <input type="submit" value="Add User" />
                    </form>
                </div>

                <div>
                    <h1>Hello world</h1>
                    {
                        users.map(user =>
                            <p key={user._id}>
                            {user.name}:{user.email}
                            <Link to={`/users/${user._id}`} style={{margin:"5px", color: "white", backgroundColor: "green", border:"2px solid black" }}>Details</Link>
                            <Link to={`/update/${user._id}`} style={{margin:"5px", color: "white", backgroundColor: "blue", border:"2px solid black" }}>Update</Link>
                            <button
                                type="button"
                                style={{margin:"5px", color: "white", backgroundColor: "red", border:"2px solid black" }}
                                onClick={() => handleUserDelete(user._id)}
    
                            >
                                Delete
                            </button>
</p>
                        )
                    }
                </div>

            </div>
        </div>
    );
};

export default Users;