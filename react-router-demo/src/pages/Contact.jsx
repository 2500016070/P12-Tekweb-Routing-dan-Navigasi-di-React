import { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="tech-page tech-page--narrow">
      <div className="glass-panel p-6 sm:p-9">
        <p className="mb-3 text-xs font-extrabold tracking-[.18em] text-cyan-300">
          BANTUAN / NEXTECH
        </p>
        <h1 className="tech-heading">Ada yang ingin ditanyakan?</h1>
        <p className="tech-muted mb-6">
          Tanyakan fitur produk, ketersediaan, atau rekomendasi gadget. Tim NexTech
          siap membantu.
        </p>

        {submitted ? (
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-6 text-center">
            <h2 className="mb-2 text-xl font-bold text-emerald-300">Permintaan tercatat</h2>
            <p className="text-emerald-100">
              Terima kasih sudah menghubungi NexTech. Form ini merupakan demo dan tidak
              mengirim pesan ke server.
            </p>
            <button onClick={() => setSubmitted(false)} className="tech-button mt-5">
              Kirim pertanyaan lain
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Nama
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="tech-input"
                placeholder="Nama kamu"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="tech-input"
                placeholder="nama@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Produk atau pertanyaan
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="tech-input resize-y"
                placeholder="Contoh: Saya ingin tahu lebih lanjut tentang MacBook Pro 14..."
              />
            </div>
            <button type="submit" className="tech-button w-full">
              Kirim Pertanyaan
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Contact;
