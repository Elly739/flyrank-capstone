async function getHealth() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/todos/1",
    { cache: "no-store" }
  );

  return res.json();
}

export default async function HealthPage() {
  const data = await getHealth();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Health Check</h1>

      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
