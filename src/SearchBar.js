import './SearchBar.css'
import { useState } from 'react'

function SearchBar({onDataChange}) {
  let artistID;
  let [albums, setAlbums] = useState([]);
  let albumNames = [];
  const [search, setSearch] = useState('');
  const handleDataChange = () => {
    onDataChange(albumNames)
  }
  function handleChange(e) {
    setSearch(e.target.value);
  }

    let accessToken = "BQC_McuF6Hqw4vJLRiFG74aif46Hv1bOUckR6lW3CaYI77xepST8L0uQkIe0KXTQpY-4sl9s67mFbnz38S6bHndwhxCfuqY0p7V9WBl6hEsH1xX-nuo2K8fhUNMJDOAkjohJVVr_vHw"

    const searchSpotify = async (query, type) => {
        try {
          const response = await fetch(`https://api.spotify.com/v1/search?q=${query}&type=${type}`, {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${accessToken}` // Replace with your actual accessToken
            }
          });
          const data = await response.json().then(result => {
            artistID=result.artists.items[0].id
          });
        } catch (error) {
          console.error("Error searching Spotify:", error);
        }
        albums = await fetch('https://api.spotify.com/v1/artists/' + artistID + '/albums' + '?include_groups=album&market=US&limit=50', {
          headers: {
            'Authorization' : 'Bearer ' + accessToken
          }
        }).then(result => result.json()).then(data => {setAlbums(data.items)})
      }
      
      albums.map((album, i) => {
        albumNames.push(album.name)
      })
        console.log(albumNames)

    return (
        <div>
        <input value={search} onKeyPress={event => {
          if(event.key == "Enter") {searchSpotify(search, "artist");}
        }} onChange={event => {setSearch(event.target.value)}}></input>
        <button onClick={handleDataChange}>Search</button>
        </div>
    )
}

export default SearchBar;