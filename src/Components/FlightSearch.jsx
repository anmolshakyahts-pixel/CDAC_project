import { useFlightSearch } from "../hooks/useFlightSearch";
import FlightSearchView from "../views/FlightSearchView";

export default function FlightSearch({ onSelectFlight }) {
  const searchState = useFlightSearch();
  return <FlightSearchView {...searchState} onSelectFlight={onSelectFlight} />;
}
