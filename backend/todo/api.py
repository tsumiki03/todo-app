from ninja import Router
from .models import Todo
from .schemas import HealthCheckSchema, TodoSchema, TodoCreateSchema

router = Router()


@router.get("/health", response=HealthCheckSchema)
def health_check(request):
    return {"status": "ok"}


@router.get("/", response=list[TodoSchema])
def get_todos(request):
    return list(Todo.objects.all().order_by("-created_at"))


@router.post("/", response=TodoSchema)
def create_todo(request, data: TodoCreateSchema):
    todo = Todo.objects.create(**data.dict())
    return todo
