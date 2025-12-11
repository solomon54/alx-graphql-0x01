import { gql } from "@apollo/client";

export const GET_CHARACTERS = gql`
query getEpisodes($page: Int, $filter: FilterEpisode) {
eposodes(page: $page, filter: $filter) {
    info {
      count
      pages
      next
      prev
    }
    results {
      id
      name
      air_date
      episode
      characters {
        id
        name
        image
      }
    }
  }
}
`;