export default function HeroImage() {
  return (
    <section
      className="h-[90vh] flex items-center justify-center text-white relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl px-6">
        <p className="text-sm tracking-widest">WELCOME</p>

        <h1 className="text-6xl font-bold mt-4 leading-tight">
          Cari Kopi Pagi <br /> Terdekat di Kotamu
        </h1>

        <button className="mt-6 px-6 py-3 bg-white text-black rounded-full font-medium hover:opacity-90 transition">
          Coba Sekarang
        </button>
      </div>
    </section>
  );
}