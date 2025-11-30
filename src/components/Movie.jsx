import axios from 'axios';
import React, { useEffect } from 'react'
import Spinner from './Spinner';
import Pagination from './Pagination';

const Movie = () => {
  const [movies, setMovies] = React.useState([]);
  const [loader, setLoader] = React.useState(false);
  const [pageNo, setPageNo] = React.useState(1);
  
  useEffect(() => {
    try {
      setLoader(true);
      const url = `https://api.themoviedb.org/3/trending/movie/day?api_key=9338f3a66933089de29dbdcbadbc654e&language=en-US&page=${pageNo}`;
      axios.get(url).then((response) => {
        const movieData = response?.data?.results;
        setMovies(movieData);
      });
    } catch (error) {
      console.log("Error fetching movies:", error);
    } finally {
      setLoader(false);
    }
  }, [pageNo]); 
  // dependency array >> to refetch data when pageNo changes

  const handlePrev = () => {
    setPageNo(prevPage => prevPage === 1 ? 1 : prevPage - 1);
  };
  const handleNext = () => {
    setPageNo(prevPage => prevPage + 1);
  };

  return <>{loader ? (<Spinner />) : (<div>
    <div className='text-2xl font-bold text-center m-5'>Trending Movies</div>
    <div className='flex justify-evenly flex-wrap gap-8'>
      {movies?.length > 0 && movies.map((movie, index) => {
        return <div key={index}>
          <div 
            style={{backgroundImage: `url(https://image.tmdb.org/t/p/original${movie?.backdrop_path})`}}
            className='h-[30vh] w-[200px] bg-cover bg-center rounded-xl flex flex-col justify-between items-center'
            >
            <div className='text-white w-full text-center text-xl p-2 bg-gray-900/70 rounded-xl'>{movie?.title}</div>
          </div>
          
        </div>
      })}
    </div>
    <Pagination pageNo={pageNo} handlePrev={handlePrev} handleNext={handleNext}/>
  </div>)}</>;
};
export default Movie;
