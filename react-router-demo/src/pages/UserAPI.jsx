import { useEffect, useState } from 'react';

function UserAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Gagal mengambil data (${response.status})`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Terjadi kesalahan saat mengambil data.',
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="tech-page text-center text-slate-300">
        Memuat data demo...
      </div>
    );
  }

  if (error) {
    return (
      <div className="tech-page text-center text-red-400" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="tech-page">
      <p className="mb-3 text-xs font-extrabold tracking-[.18em] text-cyan-300">
        NEXTECH / DEMO API
      </p>
      <h1 className="tech-heading">Profil Pengguna Demo</h1>
      <p className="tech-muted mb-6">
        Data contoh dari JSONPlaceholder untuk demonstrasi API; bukan data pelanggan NexTech.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <article key={user.id} className="tech-card p-5">
            <h2 className="mb-3 text-lg font-semibold text-slate-100">{user.name}</h2>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="inline font-semibold text-cyan-300">Username: </dt>
                <dd className="inline text-slate-300">{user.username}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-cyan-300">Email: </dt>
                <dd className="inline break-all text-slate-300">{user.email}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-cyan-300">Telepon: </dt>
                <dd className="inline text-slate-300">{user.phone}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-cyan-300">Kota: </dt>
                <dd className="inline text-slate-300">{user.address?.city}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

export default UserAPI;
