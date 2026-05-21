from ninja import Router
from .models import Todo
from .schemas import HealthCheckSchema, TodoSchema

router = Router()


@router.get("/health", response=HealthCheckSchema)
def health_check(request):
    return {"status": "ok"}


@router.get("/", response=list[TodoSchema])
def get_todos(request):
    return list(Todo.objects.all().order_by("-created_at"))
