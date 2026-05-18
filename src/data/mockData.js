// Начальные данные для таблицы.
// Используются при первом запуске, когда localStorage ещё пустой.
// Так пользователь сразу видит, как выглядит интерфейс, а не пустую таблицу.
export const initialAssets = [
    // id — уникальный идентификатор. Нужен для React (key в списках) и для поиска/удаления/редактирования конкретного сервера
    { id: 1, name: "API Gateway", ip: "10.0.1.5", role: "Routing", env: "prod", status: "active" },
    { id: 2, name: "DB Primary", ip: "10.0.1.10", role: "Database", env: "prod", status: "maintenance" },
    { id: 3, name: "Load Balancer", ip: "10.0.2.1", role: "Traffic", env: "stage", status: "active" },
    { id: 4, name: "Cache Server", ip: "10.0.2.5", role: "Cache", env: "prod", status: "active" },
    { id: 5, name: "Auth Service", ip: "10.0.3.1", role: "Auth", env: "prod", status: "down" },
];