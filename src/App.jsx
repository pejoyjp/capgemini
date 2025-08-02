import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import {
  Home,
  People,
  PersonDetail,
  Planets,
  PlanetDetail,
  Films,
  FilmDetail,
  Species,
  SpeciesDetail,
  Vehicles,
  VehicleDetail,
  Starships,
  StarshipDetail
} from "./pages";
import Menu from "./components/Menu";
import { colors } from './styles/shadcn';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.background,
      color: colors.foreground
    }}>
      <Router>
        <Menu />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/people" element={<People />} />
          <Route path="/people/:id" element={<PersonDetail />} />
          <Route path="/planets" element={<Planets />} />
          <Route path="/planets/:id" element={<PlanetDetail />} />
          <Route path="/films" element={<Films />} />
          <Route path="/films/:id" element={<FilmDetail />} />
          <Route path="/species" element={<Species />} />
          <Route path="/species/:id" element={<SpeciesDetail />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicles/:id" element={<VehicleDetail />} />
          <Route path="/starships" element={<Starships />} />
          <Route path="/starships/:id" element={<StarshipDetail />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;