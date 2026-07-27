async function getHealthData() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/1",
    {
      cache: "no-store",
    }
  );

  return response.json();
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">Health Check</h1>

      <pre className="mt-5">
        {JSON.stringify(data, null, 2)}
      </pre>
    </main>
  );
}