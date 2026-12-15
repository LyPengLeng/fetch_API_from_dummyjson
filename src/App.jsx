import './App.css'
import Header from "./components/Header";
import Hero from './components/Hero';
import ProductCollection from './components/ProductCollection';
import Footer from './components/Footer';

function App() {


  return (
    <div>
      <h2 className='text-center my-10 text-5xl'>Fetch products</h2>

      <Header cartCount={0} onCartClick={() => {}} />
      <Hero />
      <ProductCollection />
      <Footer />
      
    </div>

  
  
  )
}

export default App