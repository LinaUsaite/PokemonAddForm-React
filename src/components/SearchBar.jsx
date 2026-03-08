export default function SearchBar({query, onSearch}) {
    return(
        <input
         type="text"
         placeholder="Search pokemon..."
         value={query}
         onChange={(e) => onSearch(e.target.value)}
         className=" border rounded p-2 mb-6 w-full max-w-md"
          />
    )
}