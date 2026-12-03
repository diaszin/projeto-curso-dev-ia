// Erro proposital do ESLint (react-hooks/rules-of-hooks): hook chamado dentro de um if.
import { useState } from "react";

export function Contador({ ativo }) {
  if (ativo) {
    const [valor] = useState(0);
    return <p>{valor}</p>;
  }
  return null;
}
