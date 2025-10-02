function getMovesByGenre(movies,genres){
   return movies.filter((movie)=>movie.genre === genres)
}
console.log(getMovesByGenre(movies,"Драма"));


function getMovesByAuthor(movies,author){
    return movies.filter((movie)=>movie.director === author)
}
console.log(getMovesByAuthor(movies,"Френк Дарабонт"));

function getMovesByPeriod(movies,yearStart,yearEnd){
   return movies.filter((movie)=>movie.year >= yearStart && movie.year <= yearEnd)
}

console.log(getMovesByPeriod(movies,1999,2005));


function getDirectorByYear(movies,year){
    return movies.filter((movie)=>movie.year === year).map((movie)=>movie.director)
}
console.log(getDirectorByYear(movies,2010));


function getTitleByTime(movies,time){
    return movies.filter((movie)=>movie.duration >= time).map((movie)=>movie.title)
}
console.log(getTitleByTime(movies,160));

function getCountOfMoviesbyGenre(movies,genres){
    return getMovesByGenre(movies,genres).length
}
console.log(getCountOfMoviesbyGenre(movies,"Драма"));

function sortMoviesByYear(movies){
    return movies.toSorted((movie1,movie2)=>movie1.year - movie2.year)
}
console.log(sortMoviesByYear(movies));

function sortMoviesByDuration(movies){
    return movies.toSorted((movie1,movie2)=>movie1.duration - movie2.duration)
}
console.log(sortMoviesByDuration(movies));


function getTitleTheMostShorterMovie(movies){
    return sortMoviesByDuration(movies)[0].title
}
console.log(getTitleTheMostShorterMovie(movies));


function getDirectorOfTheOldestMovie(movies){
    return sortMoviesByYear(movies)[0].director
}
console.log(getDirectorOfTheOldestMovie(movies));



function sortMoviesByTitle(movies){
    return movies.toSorted((movie1,movie2)=>movie1.title.localeCompare(movie2.title))
}
console.log(sortMoviesByTitle(movies));
