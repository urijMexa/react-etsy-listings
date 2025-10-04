import Listing from "./components/Listing";
import etsyData from "./data/etsy.ts";

function App() {
  const items = etsyData.filter(item => item.state === "active");

  return (
    <div className="wrapper">
      <Listing items={items} />
    </div>
  );
}

export default App;

