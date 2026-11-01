type DigitalCredentialProps = {
  nombre: string;
  deporte: string;
  categoria: string;
  cuotaAlDia?: boolean;
};

export default function DigitalCredential({
  nombre,
  deporte,
  categoria,
  cuotaAlDia = true,
}: DigitalCredentialProps) {
  return (
    <section
      aria-label="Credencial digital del socio"
      className="rounded-3xl bg-black p-6 text-white shadow-sm"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
        Credencial de socio
      </p>
      <h2 className="mt-4 text-2xl font-bold">{nombre}</h2>

      <dl className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-xs text-yellow-500">Deporte</dt>
          <dd className="font-medium">{deporte}</dd>
        </div>
        <div>
          <dt className="text-xs text-yellow-500">Categoría</dt>
          <dd className="font-medium">{categoria}</dd>
        </div>
      </dl>

      <p
        className={`mt-6 rounded-2xl py-3 text-center text-lg font-bold tracking-wide text-white ${
          cuotaAlDia ? "bg-green-600" : "bg-red-600"
        }`}
      >
        {cuotaAlDia ? "CUOTA AL DÍA" : "CUOTA IMPAGA"}
      </p>
    </section>
  );
}
