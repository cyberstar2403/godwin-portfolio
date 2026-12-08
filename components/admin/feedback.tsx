export function AdminFeedback({ error, message }: { error?: string; message?: string }) {
  if (error) return <p className="admin-feedback admin-feedback-error" role="alert">{error}</p>;
  if (message) return <p className="admin-feedback" role="status">{message}</p>;
  return null;
}
