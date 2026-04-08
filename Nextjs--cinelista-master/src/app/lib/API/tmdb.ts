import { Filme } from "@/src/app/types/types";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

const options = {
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    "Content-Type": "application/json",
  },
  next: { revalidate: 60 },
};

async function fetchFilmes(endpoint: string): Promise<Filme[]> {
  const res = await fetch(`${BASE_URL}${endpoint}?language=pt-BR`, options);
  if (!res.ok) return [];
  const data = await res.json();
  return data.results ?? [];
}

export async function getPopularMovies(): Promise<Filme[]> {
  return fetchFilmes("/movie/popular");
}

export async function getTopMovies(): Promise<Filme[]> {
  return fetchFilmes("/movie/top_rated");
}

export async function getTrendingMovies(): Promise<Filme[]> {
  return fetchFilmes("/trending/movie/week");
}

export async function getMoviesDatails(id: number): Promise<Filme | null> {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?language=pt-BR`,
    options
  );
  if (!res.ok) return null;
  return res.json();
}
