import Title from "@/src/app/componentes/Title";
import Grid from "@/src/app/componentes/Grid";
import { getTrendingMovies } from "../../lib/API/tmdb";
import { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Em Alta | CineLista",
  description: "Veja os filmes que estão em alta nesta semana no CineLista.",
};

const FilmesEmAlta = async () => {
  const filmes = await getTrendingMovies();
  return (
    <>
      <Title title="Filmes Em Alta" />
      <Grid filmes={filmes} />
    </>
  );
};

export default FilmesEmAlta;
