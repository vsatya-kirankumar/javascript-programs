const API_URL = "https://jsonplaceholder.typicode.com/todos";
const USER_ID = 1;

const TodoAPI = {
  async fetchTodos() {
    const response = fetch(`${API_URL}?user=${USER_ID}&_limit=5`);
    if (!(await response).ok) {
      throw new Error("Failed to fetch tasks");
    }

    return (await response).json();
  },

  async createTodo(title) {
    if (title.trim() !== "") {
      try {
        const response = await fetch(API_URL, {
          method: "post",
          body: JSON.stringify({
            title,
            completed: false,
            userId: USER_ID,
          }),
          headers: { "Content-type": "application/json; charset=UTF-8" },
        });
        if (!response.ok) throw new Error("Failed to create task");

        return await response.json();
      } catch (error) {
        console.log("Error in adding new todo", error);
      }
    }
  },

  async deleteTodo(id) {
    console.log("id= ", id);
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { "Content-type": "application/json; charset=UTF-8" },
      });
      if (!response.ok) throw new Error("Failed to delete task.");

      return await response.json();
    } catch (error) {
      console.log("Error in deleting todo", error);
    }
  },
};
