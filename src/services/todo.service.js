import axios from "axios";

const token = localStorage.getItem("token");
const addTodo = async (title, category, priority) => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.post("http://localhost:3000/todo/add-todo", { title, category, priority }, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Data:", error.response?.data);
    }

}

const fetchTodos = async () => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.get("http://localhost:3000/todo/fetch-todos", {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        return response.data;
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Data:", error.response?.data);
    }
}

// Update-Todo/Delete-Todo = id = 6a3ce4843d6c01b1a34aaf38

const updateTodoAPI = async (title, priority, category, id ) => {
    try {
        const token = localStorage.getItem("token");

        const response = await axios.put("http://localhost:3000/todo/update-todo/"+id, { title, priority, category },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log(response.data);
        return response.data;

    } catch (error) {
        console.log(error);
    }
}

const deleteTodo = async (id) => {
     try {
        const token = localStorage.getItem("token");

        const response = await axios.delete("http://localhost:3000/todo/delete-todo/"+id,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log(response.data);
        return response.data;

    } catch (error) {
        console.log(error);
    }
}

export { addTodo, fetchTodos, updateTodoAPI, deleteTodo };

