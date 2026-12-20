export async function api(path, options) {
  const res = await fetch('/api'+path, {credentials:'same-origin', ...options,
    headers: options?.body ? {'Content-Type':'application/json'} : undefined});
  if (!res.ok) { const data = await res.json().catch(()=>null); throw new Error(data?.error || 'Could not connect to the service. Please try again.'); }
  return res.json();
}
