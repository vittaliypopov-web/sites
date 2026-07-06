const timeNode = document.querySelector("#wall-time");
const activeTaskNode = document.querySelector("#active-task");

const tasks = [
  "Собрать решение",
  "Проверить diff",
  "Сверить адаптив",
  "Подготовить доклад"
];

function updateTime() {
  if (!timeNode) return;
  const now = new Date();
  timeNode.textContent = new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(now);
}

function rotateTask() {
  if (!activeTaskNode) return;
  const index = Math.floor(Date.now() / 2600) % tasks.length;
  activeTaskNode.textContent = tasks[index];
}

updateTime();
rotateTask();
setInterval(updateTime, 30000);
setInterval(rotateTask, 2600);
