// submit.js — Part 4: Submit pipeline to backend
export async function submitPipeline(nodes, edges) {
  const response = await fetch('http://localhost:8000/pipelines/parse', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodes, edges }),
  });

  if (!response.ok) {
    throw new Error(`Backend error: ${response.status}`);
  }

  return response.json(); // { num_nodes, num_edges, is_dag }
}
