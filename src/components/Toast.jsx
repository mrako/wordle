export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 font-bold px-4 py-2 rounded shadow-lg text-sm">
        {message}
      </div>
    </div>
  );
}
