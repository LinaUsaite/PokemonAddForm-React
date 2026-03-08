# React + Vite

To run the project, install dependencies with `npm install`, then start the frontend with `npm run dev` and the backend with `npm run server`.


JSON Server + Vite setup

1. Įkelti JSON failą (pvz. pokedex.json) į projekto root
Tai tas pats aplankas kur yra package.json.
JSON masyvo pavadinimas tampa API endpoint.
Pvz: "pokemon": [...] → http://localhost:3000/pokemon

2. Sukurti .env failą projekto root
VITE_API_URL=http://localhost:3000/pokemon
Svarbu:
- be tarpų aplink =
- turi prasidėti VITE_

3. Įdiegti JSON Server
npm install -D json-server

4. Paleisti JSON serverį
npx json-server --watch pokedex.json --port 3000 

(Galima į package.json pridėti script: "script": {
    "server": "json-server --watch pokedex.json --port 3000" 
    tada serverį paleisti paprastai: npm run server
}
)
 

--watch → stebi JSON failą
--port 3000 → serverio port

5. Patikrinti naršyklėje
http://localhost:3000/pokemon

Jei matosi JSON duomenys → API veikia.



## 6. Įdiegti axios

Atidaryti naują terminalą ir įrašyti:

```bash
npm install axios
```

Axios naudojamas siųsti HTTP užklausas į API (GET, POST, DELETE, PUT).


## 7. Sukurti API failą

src aplanke sukurti folderį:

```
src/services
```

Tada sukurti failą:

```
src/services/pokemonApi.js
```

Faile įrašyti kodą:

```javascript
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getPokemons = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
```


## Paaiškinimas

`axios.get(API_URL)`  
→ siunčia GET užklausą į JSON server.

API_URL gaunamas iš `.env` failo:

```env
VITE_API_URL=http://localhost:3000/pokemon
```

`response.data`  
→ grąžina tik duomenis iš serverio.

Axios + JSON Server cheat sheet

1. Create API file
Example:
const API_URL = import.meta.env.VITE_API_URL

Use:
- axios.get(API_URL) → READ
- axios.post(API_URL, newData) → CREATE
- axios.delete(`${API_URL}/${id}`) → DELETE

2. READ (get data from server)
Use useEffect to load data when page opens.
Flow:
axios.get() → response.data → setState(data)

3. CREATE (add new item)
Form submit sends new object to server.
Flow:
axios.post(newItem) → response.data → setState([...prevState, createdItem])

4. DELETE (remove item)
Delete button sends item id to server.
Flow:
axios.delete(id) → setState(prevState.filter(item => item.id !== id))

5. Search filter
Use search state:
const [query, setQuery] = useState("")

Filter data:
const filteredItems = items.filter(item =>
  item.name.toLowerCase().includes(query.toLowerCase())
)

Flow:
input onChange → setQuery → filter() → map() → render filtered list

6. Important reminder
- axios talks to the server
- useState updates the UI
- useEffect loads data
- filter() filters data
- map() displays data