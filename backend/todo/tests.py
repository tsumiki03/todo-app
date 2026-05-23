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


class TodoPostApiTests(TestCase):
    def setUp(self):
        self.ninja_client = TestClient(router)

    def test_success_create_todo(self):
        """正しいタイトルと説明文を送ると、DBに1件増えて、正しい構造の TodoSchema が返ること"""
        payload = {"title": "テストタスク", "description": "テスト説明"}
        response = self.ninja_client.post("/", json=payload)

        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(Todo.objects.count(), 1)
        created_todo = Todo.objects.first()
        self.assertEqual(data["id"], created_todo.id)
        self.assertEqual(data["title"], "テストタスク")
        self.assertEqual(data["description"], "テスト説明")
        self.assertFalse(data["is_done"])
        self.assertIn("created_at", data)

    def test_fail_create_todo_title_empty(self):
        """タイトルが空の状態で送ると422エラーが返り、DBにデータが登録されないこと"""
        payload = {"title": "", "description": "タイトルが空のテスト"}
        response = self.ninja_client.post("/", json=payload)

        self.assertEqual(response.status_code, 422)
        self.assertEqual(Todo.objects.count(), 0)

    def test_fail_create_todo_long_title(self):
        """タイトルが200文字より長いと422エラーが返り、DBにデータが登録されないこと"""
        long_title = "a" * 201
        payload = {"title": long_title, "description": "タイトルが長過ぎるテスト"}
        response = self.ninja_client.post("/", json=payload)

        self.assertEqual(response.status_code, 422)
        self.assertEqual(Todo.objects.count(), 0)

    def test_success_create_todo_max_length_title(self):
        """タイトルが200文字 (上限ちょうど) だとDBに1件増えて、正しい構造の TodoSchema が返ること"""
        max_length_title = "a" * 200
        payload = {
            "title": max_length_title,
            "description": "タイトル長が上限ちょうどのテスト",
        }
        response = self.ninja_client.post("/", json=payload)

        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(Todo.objects.count(), 1)
        created_todo = Todo.objects.first()
        self.assertEqual(data["id"], created_todo.id)
        self.assertEqual(data["title"], max_length_title)
        self.assertEqual(data["description"], "タイトル長が上限ちょうどのテスト")
        self.assertFalse(data["is_done"])
        self.assertIn("created_at", data)

    def test_success_create_todo_description_empty(self):
        """説明が空の状態で送っても登録が成功すること"""
        payload = {"title": "テストタスク", "description": ""}
        response = self.ninja_client.post("/", json=payload)

        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(Todo.objects.count(), 1)
        created_todo = Todo.objects.first()
        self.assertEqual(data["id"], created_todo.id)
        self.assertEqual(data["title"], "テストタスク")
        self.assertEqual(data["description"], "")
        self.assertFalse(data["is_done"])
        self.assertIn("created_at", data)

    def test_success_create_todo_description_omitted(self):
        """descriptionが省略されていても登録が成功すること"""
        payload = {"title": "テストタスク"}
        response = self.ninja_client.post("/", json=payload)

        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(Todo.objects.count(), 1)
        created_todo = Todo.objects.first()
        self.assertEqual(data["id"], created_todo.id)
        self.assertEqual(data["title"], "テストタスク")
        self.assertEqual(data["description"], "")
        self.assertFalse(data["is_done"])
        self.assertIn("created_at", data)
