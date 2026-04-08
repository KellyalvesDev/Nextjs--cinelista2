import Grid from "@/src/app/componentes/Grid";
import Title from "@/src/app/componentes/Title";
import { getTrendingMovies } from "@/src/app/lib/API/tmdb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CineLista | Início",
  description: "Descubra os filmes mais populares, em alta e melhor avaliados em um só lugar.",
};

const Home = async () => {
  const filmes = await getTrendingMovies();

  return (
    <>
      <Title title="Em Destaque esta Semana" />
      <Grid filmes={filmes} />
    </>
  );
};

export default Home;
