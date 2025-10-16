import type { Photo } from "../types/dataTypes";

type Props = {
  query: string | number | boolean;
};
export const GetImage = async ({ query }: Props) => {
  console.log("image_query", query);
  const response = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&per_page=1`,
    {
      method: "GET",
      headers: {
        Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
      },
    }
  );

  const responseData = await response.json();
  const results: Photo = responseData.results[0];

  return results;
};
