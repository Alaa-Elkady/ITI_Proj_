// import search_icon from "/React/ITI_Proj/src/assets/loupe.png";
import top from "/React/ITI_Proj/src/assets/top.png";
import './Style.css'
function SearchBar({setQuery}) {
  return (
    <div className="search__bar">
      <img className="top" src={top} alt="" />
      <div className="input">
        <input
          type="search"
          name="search"
          id="search"
          onChange={e=>setQuery(e.target.value)}
          placeholder="Search for a product..."
        />
{/* 
        <img className="search__icon" src={search_icon} alt="" /> */}
      </div>
    </div>
  );
}
export default SearchBar;
