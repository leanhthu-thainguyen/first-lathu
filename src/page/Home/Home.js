import Footer from "~/components/Footer/Footer";
import Header from "~/components/Header";
import ShopifyProducts from "~/components/ShopifyProducts/ShopifyProducts";
import Slideshow from "~/components/Slideshow";

function Home() {
    return ( <div>
        <Slideshow/>
        <ShopifyProducts/>
        <Footer/>
    </div> );
}

export default Home;