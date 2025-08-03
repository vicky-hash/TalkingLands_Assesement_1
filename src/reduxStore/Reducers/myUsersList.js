const initialUsers = {
    name: "",
}
const userReducer = (store = initialUsers, action) => {
    switch (action.type) {
        case "ADD_USER":
            return { ...store, name: action.payload }
        case "REMOVE_USER":
            return { ...store, name: "" }
        default:
            return store;
    }
}
export default userReducer;