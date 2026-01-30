import './App.css'
import { MainNav } from './components/MainNav'
import { ProductWrapper } from './components/ProductWrapper'
import { mainNavConfig } from './data/mainNavConfig'
import { Footer } from './components/Footer'
import main1 from './assets/product_images/main-1.png'
import main2 from './assets/product_images/main-2.png'
import main3 from './assets/product_images/main-3.png'
import main4 from './assets/product_images/main-4.png'
import main5 from './assets/product_images/main-5.png'

function App() {
  return (
    <div className="app">
      <MainNav config={mainNavConfig} />
      <ProductWrapper heroImageSrc={main1} />
      <ProductWrapper heroImageSrc={main2} backgroundColor="#9C6F9B" />
      <ProductWrapper heroImageSrc={main3} backgroundColor="#334D23" />
      <ProductWrapper heroImageSrc={main4} backgroundColor="#E67BAD" />
      <ProductWrapper heroImageSrc={main5} backgroundColor="#3B87B2" />
      <Footer />
    </div>
  )
}

export default App
