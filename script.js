const input = document.querySelector("input");
const btn = document.querySelector("button");
const list = document.querySelector("ul");

function postJson(url, data) {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error("HTTP error: " + response.status);
    }
    return response;
  });
}

function getJson(url) {
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("HTTP error: " + response.status);
      }
      return response.json();
    });
}

function updateDisplay(li, completeBtn, is_completed) {
  if (is_completed === 1) {
    completeBtn.textContent = "未完了にする";
    li.style.textDecoration = "line-through";
  }
  else {
    completeBtn.textContent = "完了にする";
    li.style.textDecoration = "none";
  }
}

function renderTask(task, id, is_completed) {
  const li = document.createElement("li");
  li.textContent = task;

  const completeBtn = document.createElement("button");

  updateDisplay(li, completeBtn, is_completed);
  completeBtn.addEventListener("click", () => {
    is_completed ^= 1;
    updateDisplay(li, completeBtn, is_completed);
    postJson("update.php", {
      id: id,
      is_completed: is_completed
    })
    .then(response => response.text())
    .then(data => console.log(data))
    .catch(error => console.error(error));
  });
  li.appendChild(completeBtn);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "削除";
  deleteBtn.addEventListener("click", () => {
    postJson("delete.php", {
      id: id
    })
    .then(response => response.text())
    .then(data => {
      console.log(data);
      li.remove();
    })
    .catch(error => console.error(error));
  });
  li.appendChild(deleteBtn);

  list.appendChild(li);
}

btn.addEventListener("click", (e) => {
  e.preventDefault();
  const task = input.value.trim();
  if (task === "") return;

  postJson("save.php", { task: task})
  .then(response => response.json())
  .then(data => renderTask(task,data["id"],0))
  .catch(error => console.error(error));

  input.value = "";
});

getJson("get.php")
  .then(tasks => {
    tasks.forEach(task => {
      renderTask(task["task"], task["id"], task["is_completed"]);
    });
  })
  .catch(error => console.error(error));