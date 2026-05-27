import React from 'react';
import { useLoaderData } from 'react-router';

const UpadetUser = () => {

    const user = useLoaderData();

    console.log(user);

    const handleUpdateUser = e => {

        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;

        const UpdatedUser = { name, email };

        console.log(UpdatedUser);

        // update user info in database

        fetch(`http://localhost:3000/users/${user._id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(UpdatedUser)
        })
        .then(res => res.json())
        .then(data => {
            console.log('after update', data);
        });
    };

    return (
        <div>
            <form onSubmit={handleUpdateUser}>
                
                <input
                    type="text"
                    placeholder="Enter Your name"
                    name="name"
                    defaultValue={user.name}
                />
                <br />

                <input
                    type="email"
                    placeholder="Enter Your email"
                    name="email"
                    defaultValue={user.email}
                />
                <br />

                <input type="submit" value="Update User" />
            </form>
        </div>
    );
};

export default UpadetUser;