// The CV upload goes through /api/client-fetch as multipart; `_endpoint` names the backend path.
export function sendJobApplication(slug: string, form: FormData): Promise<Response> {
  form.append("_endpoint", `/job-apply/${slug}`);
  return fetch("/api/client-fetch", { method: "POST", body: form });
}
