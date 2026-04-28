import GeneratorOptions from "../components/GeneratorOptions/GeneratorOptions";
import MostProducts from "../components/MostProducts/MostProducts";
import Navbar from "../components/Navbar/Navbar";
import OrderChart from "../components/OrderChart/OrderChart";

const Home = () => {
    return(
        <div className="home-area">
            <Navbar></Navbar>
            <GeneratorOptions></GeneratorOptions>
            <MostProducts></MostProducts>
            <OrderChart></OrderChart>
        </div>
    )
}

export default Home;