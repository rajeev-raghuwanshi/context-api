import { useContext } from "react";
import userContext from "../context/userContext";

export default function Profile(){
    const {user} = useContext(userContext);
    if(!user) return <div>please login</div>
    else return <div>{user.username}</div>
}