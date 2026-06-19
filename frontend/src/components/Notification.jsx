export default function Notification(
    { message, type }) {
  if (!message) return null;
  return <div className={`msg ${type}`}>{message}</div>;
}
