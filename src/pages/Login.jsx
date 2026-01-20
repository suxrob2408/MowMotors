export default function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Muvaffaqiyatli kirdingiz!');
    window.location.href = '/profil';
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Kirish</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Telefon raqamingiz"
          className="w-full p-2 border rounded mb-3"
          required
        />
        <input
          type="password"
          placeholder="Parol"
          className="w-full p-2 border rounded mb-3"
          required
        />
        <button
          type="submit"
          className="w-full bg-red-600 text-white py-2 rounded font-bold"
        >
          Kirish
        </button>
      </form>
    </div>
  );
}