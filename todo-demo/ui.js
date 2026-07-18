const TodoUI = {
  listElement: document.getElementById("todo-list"),
  loadingElement: document.getElementById("loading"),

  showLoading(isLoading) {
    isLoading
      ? this.loadingElement.classList.remove("hidden")
      : this.loadingElement.classList.add("hidden");
  },

  renderList(todos) {
    this.listElement.innerHTML = "";
    
    todos?.forEach((todo) => {
      const liEle = document.createElement("li");
      liEle.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            liEle.setAttribute('data-id', todo.id);

      liEle.innerHTML = `<div style="display: flex; align-items: center; gap: 10px;">
                    <input type="checkbox" ${todo.completed ? "checked" : ""} class="toggle-checkbox">
                    <span>${todo.title}</span>
                </div>
                <button class="delete-btn" id=${todo?.id}>Delete</button>`;

      this.listElement.appendChild(liEle);
    });
  },
};
