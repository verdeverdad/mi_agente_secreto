
const LOCALIDADES_URUGUAY = [
  "Colonia del Sacramento",
  "Nueva Helvecia",
  "Nueva Palmira",
  "Juan Lacaze",
  "Carmelo",
  "Rosario",
  "Tarariras",
  "Florencio Sánchez",
  "Montevideo",
  "Atlántida",
  "La Floresta",
  "Parque del Plata",
  "Salinas",
  "Pando",
  "Canelones",
  "Las Piedras",
  "Progreso",
  "Ciudad de la Costa",
  "San José de Mayo",
  "Libertad",
  "Maldonado",
  "Punta del Este",
  "San Carlos",
  "Rocha",
  "Chuy",
  "Minas",
  "Durazno",
  "Trinidad",
  "Florida",
  "Mercedes",
  "Dolores",
  "Fray Bentos",
  "Paysandú",
  "Salto",
  "Artigas",
  "Rivera",
  "Tacuarembó",
  "Melo",
  "Treinta y Tres",
  "Tala",
];

function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function extraerLocalidad(
  titulo: string,
  descripcion: string
): string | null {
  const texto = normalizar(`${titulo} ${descripcion}`);

  const localidadesOrdenadas = [...LOCALIDADES_URUGUAY].sort(
    (a, b) => b.length - a.length
  );

  return (
    localidadesOrdenadas.find((localidad) => {
      const nombre = normalizar(localidad);
      const expresion = new RegExp(
        `(^|[^a-z])${nombre.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`
      );

      return expresion.test(texto);
    }) ?? null
  );
}
