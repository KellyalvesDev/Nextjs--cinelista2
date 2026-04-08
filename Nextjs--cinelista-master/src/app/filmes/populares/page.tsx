import Title from "@/src/app/componentes/Title";
import Grid from "@/src/app/componentes/Grid";
import { getPopularMovies } from "../../lib/API/tmdb";
import { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Populares | CineLista",
  description: "Os filmes mais populares do momento no CineLista.",
};

const FilmesPopulares = async () => {
  const filmes = await getPopularMovies();
  return (
    <>
      <Title title="Filmes Populares" />
      <Grid filmes={filmes} />
    </>
  );
};

export default FilmesPopulares;
