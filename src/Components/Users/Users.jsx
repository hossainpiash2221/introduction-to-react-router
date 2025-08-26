import { useLoaderData } from "react-router";
import User from "../User/User";
import './user.css'

const Users = () => {
    const users = useLoaderData();
    return (
        <div> 
                <h2>Our Users : {users.length}</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci maxime earum corrupti culpa soluta, sed minus veritatis! Dolores optio illo culpa nemo, praesentium quasi, reprehenderit natus pariatur accusamus, repudiandae excepturi.           </p>
                <div className="users">
                    {
                        users.map(user => <User key={user.id} user={user}></User>)
                    }
                </div>
        </div>
    );
};

export default Users;