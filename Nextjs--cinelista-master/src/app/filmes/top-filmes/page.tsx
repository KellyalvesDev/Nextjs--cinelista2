import Title from "@/src/app/componentes/Title";
import Grid from "@/src/app/componentes/Grid";
import { getTopMovies } from "../../lib/API/tmdb";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Top Filmes | CineLista",
  description: "Os filmes mais bem avaliados de todos os tempos no CineLista.",
};

const TopFilmes = async () => {
  const filmes = await getTopMovies();
  return (
    <>
      <Title title="Top Filmes" />
      <Grid filmes={filmes} />
    </>
  );
};

export default TopFilmes;
