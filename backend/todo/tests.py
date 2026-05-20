from django.test import TestCase
from ninja.testing import TestClient
from .api import router
from .models import Todo

# Create your tests here.


class HealthCheckTest(TestCase):
    def setUp(self):
        self.ninja_client = TestClient(router)

    def test_health(self):
        response = self.ninja_client.get("/health")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "ok"})


class TodoGetApiTests(TestCase):
    def setUp(self):
        self.ninja_client = TestClient(router)

    def test_get_todos_empty(self):
        """データが0件の場合空のリストが返ること"""
        response = self.ninja_client.get("/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), [])

    def test_get_todos_single(self):
        """データが1件のみ存在する場合正しい構造で返ること"""
        todo = Todo.objects.create(
            user_id="mock-user-123", title="テストタスク", description="テスト説明"
        )

        response = self.ninja_client.get("/")

        self.assertEqual(response.status_code, 200)
        data = response.json()

        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]["id"], todo.id)
        self.assertEqual(data[0]["title"], "テストタスク")
        self.assertEqual(data[0]["description"], "テスト説明")
        self.assertFalse(data[0]["is_done"])
        self.assertIn("created_at", data[0])
        self.assertIn("updated_at", data[0])

    def test_get_todos_ordering(self):
        """データが複数件ある場合、作成日時 (created_at) の降順で並んでいること"""
        todo_old = Todo.objects.create(user_id="mock-user-123", title="古いタスク")
        todo_new = Todo.objects.create(user_id="mock-user-123", title="新しいタスク")

        response = self.ninja_client.get("/")

        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(len(data), 2)
        self.assertEqual(data[0]["id"], todo_new.id)
        self.assertEqual(data[1]["id"], todo_old.id)
