import React from "react";

const userContext = React.createContext();
export default userContext;
// the user context will act as a provider for the global context 
/**
 * <UserContext>
 * <comp1>
 * <comp2>
 * <comp3>
 * <comp4>
 * <UserContext/>
 * wee actaully wrapped whole of the components in our usercontext , so all the components have the access of the global usercontext
 */