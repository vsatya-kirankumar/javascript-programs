let state = {
  todos: [],
};

// Initial dataload
async function initApp() {
  TodoUI.showLoading(true);
  //await new Promise(resolve => setTimeout(resolve, 2000));
  const data = await TodoAPI.fetchTodos();
  TodoUI.showLoading(false);

  if (data) {
    state.todos = data;
    TodoUI.renderList(state.todos);
  }
}

document
  .getElementById("todo-form")
  .addEventListener("submit", async (event) => {
    event.preventDefault();
    const inputText = document.getElementById("todo-input");
    const value = inputText.value.trim();

    if (!value) return;

    TodoUI.showLoading(true);
    const newTodo = await TodoAPI.createTodo(value);
    TodoUI.showLoading(false);

    if (newTodo) {
      const updatedTodo = { ...newTodo, id: Date.now() };
      state.todos.unshift(updatedTodo);
      TodoUI.renderList(state.todos);
      value.value = "";
    }
  });

TodoUI.listElement.addEventListener("click", async (e) => {
  const todoItem = e.target.closest(".todo-item");
  console.log(todoItem);

  if(!todoItem) return;

  if(e.target.classList.contains('delete-btn')) {
    const todoId = parseInt(todoItem.getAttribute('data-id'));
    const response = await TodoAPI.deleteTodo(todoId);
    console.log(response);
    TodoUI.showLoading(false);

    if(response) {
      const updatedTodo = state.todos.filter(todo => todo.id !== todoId);
      state.todos = updatedTodo;
      console.log(state.todos);
      TodoUI.renderList(state.todos);
    }
  }
});

//window.addEventListener("DOMContentLoaded", initApp);
initApp();
