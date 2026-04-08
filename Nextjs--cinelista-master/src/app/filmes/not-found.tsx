import Title from "@/src/app/componentes/Title";
import Link from "next/link";

const NotFound = () => {
  return (
    <div style={{ textAlign: "center", padding: "4rem" }}>
      <Title title="Filme não encontrado" />
      <p>O filme que você procura não existe ou foi removido.</p>
      <Link href="/">Voltar para o início</Link>
    </div>
  );
};

export default NotFound;
