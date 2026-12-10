const ulTag = document.querySelector("#task-list ul");

ulTag.addEventListener("click", (event) => {
    console.log(event);
    if (event.target.className === "delete"){
        let liTag = event.target.parentElement;
        liTag.remove();
    }
})

document.addEventListener('DOMContentLoaded', () => {
    const taskList = document.querySelector('#task-list ul');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');


    taskForm.addEventListener('submit', e => {
        e.preventDefault();
        const value = taskInput.value.trim();
        if (!value) return;

        const li = document.createElement('li');
        li.innerHTML = `
      <input type="checkbox" />
      <span></span>
      <button class="delete">delete</button>
    `;
        li.querySelector('span').textContent = value;

        taskList.appendChild(li);
        taskInput.value = '';
    });


    taskList.addEventListener('click', e => {
        if (e.target.classList.contains('delete')) {
            e.target.closest('li').remove();
        }
    });
});