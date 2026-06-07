import { http, HttpResponse } from "msw";
import type {
  Todo,
  TodoCreateInput,
  TodoUpdateInput,
} from "../features/todo/types";

const mockTodos: Todo[] = [
  {
    id: 1,
    title: "Learn MSW",
    description: "Read the docs",
    is_done: false,
    created_at: "2026-01-01T00:00:00Z",
  },
];

export const handlers = [
  http.get("/api/todo/health", () => {
    console.log("MSW: Intercepted GET /api/todo/health");
    return HttpResponse.json({ status: "ok" });
  }),

  http.get("/api/todo/", () => {
    console.log("MSW: Intercepted GET /api/todo/");
    return HttpResponse.json(mockTodos);
  }),

  http.post("/api/todo/", async ({ request }) => {
    console.log("MSW: Intercepted POST /api/todo/");
    const nextTodo = (await request.json()) as TodoCreateInput;
    const newTodo: Todo = {
      id: Math.max(...mockTodos.map((t) => t.id)) + 1,
      ...nextTodo,
      is_done: false,
      created_at: new Date().toISOString(),
    };
    return HttpResponse.json(newTodo, { status: 200 });
  }),

  http.put("/api/todo/:todo_id", async ({ request, params }) => {
    const { todo_id } = params;
    console.log(`MSW: Intercepted PUT /api/todo/${todo_id}`);
    const updateTodoInput = (await request.json()) as TodoUpdateInput;
    const targetTodo = mockTodos.find((t) => t.id === Number(todo_id));

    if (!targetTodo) {
      return new HttpResponse(null, { status: 404 });
    }

    const updatedTodo: Todo = {
      id: Number(todo_id),
      title: updateTodoInput.title ?? targetTodo.title,
      description: updateTodoInput.description ?? targetTodo.description,
      is_done: updateTodoInput.is_done ?? targetTodo.is_done,
      created_at: targetTodo.created_at,
    };
    return HttpResponse.json(updatedTodo, { status: 200 });
  }),

  http.delete("/api/todo/:todo_id", ({ params }) => {
    const { todo_id } = params;
    console.log(`MSW: Intercepted DELETE /api/todo/${todo_id}`);
    const targetTodo = mockTodos.find((t) => t.id === Number(todo_id));

    if (!targetTodo) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json({ success: true }, { status: 200 });
  }),
];
