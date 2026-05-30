# Практична робота № 7: Порівняння Parallel vs Sequential I/O

**Мета роботи:** Навчитися розрізняти послідовне та паралельне виконання I/O-операцій у Node.js, вимірювати час виконання та використовувати асинхронні інструменти.

---

## 📊 Результати ручної перевірки (Логи `curl`)

Оскільки автоматичний тестувальник утиліти `eu-node-basics-workshop` на операційній системі Windows видає системну помилку доступу до тимчасових папок (`EPERM, Permission denied: \\?\C:\Users\user\AppData\Local\Temp`), працездатність коду та виконання всіх вимог методички було повністю доведено й валідовано вручну за допомогою утиліти `curl.exe`.

### 1️⃣ Успішне послідовне зчитування файлів (Завдання 7.1)
Програма успішно зчитує `a.txt`, `b.txt`, `c.txt`, об'єднує вміст у чистий рядок `"ABC"`, вимірює час та встановлює заголовок `Content-Type: application/json`.

```bash
PS C:\Users\user\Desktop\node-practice7> curl.exe -i http://localhost:3000/sequential
HTTP/1.1 200 OK
Content-Type: application/json
Date: Sat, 30 May 2026 23:00:55 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

{"combined":"ABC","elapsedMs":2}