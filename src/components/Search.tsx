import type { Dispatch } from 'react';

type SearchProps = {
  searchTerm: string;
  setSearchTerm: Dispatch<React.SetStateAction<string>>;
};

const Search = ({ searchTerm, setSearchTerm }: SearchProps) => {
  return (
    <div className="search">
      <div>
        <img src="search.svg" alt="searrch" />
        <input type="text" placeholder="Search for a movie..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
      </div>
    </div>
  );
};

export default Search;
