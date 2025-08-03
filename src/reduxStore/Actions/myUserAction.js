export const addUserAction = (user) => {
    return {type: "ADD_USER", payload: user}
}
export const removeUserAction = () => {
    return {type: "REMOVE_USER"}
}