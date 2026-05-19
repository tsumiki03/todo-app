from datetime import datetime
from ninja import Schema


class HealthCheckSchema(Schema):
    status: str


class TodoSchema(Schema):
    id: int
    title: str
    description: str
    is_done: bool
    created_at: datetime


class TodoCreateSchema(Schema):
    title: str
    description: str


class TodoUpdateSchema(Schema):
    title: str | None = None
    description: str | None = None
    is_done: bool | None = None
