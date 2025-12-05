import './SearchResults.css'

function SearchResults({data}) {
    return(
        <div id="results">
        {data.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
        </div>
    )
}

export default SearchResults;