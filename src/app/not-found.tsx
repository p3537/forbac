import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-tactical px-4 py-24 text-center">
      <p className="font-display text-7xl font-extrabold italic text-gold">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold uppercase">Página não encontrada</h1>
      <p className="mt-3 text-white/70">O endereço acessado não existe ou foi alterado.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-gold px-6 py-2.5 font-semibold text-black hover:bg-white">
        Voltar ao início
      </Link>
    </div>
  );
}
