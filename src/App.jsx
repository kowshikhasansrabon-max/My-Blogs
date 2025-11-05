
import Home from './Page/Home/Home';
import Footer from './Components/Shared/Footer';
import TopHeader from './Components/Shared/Header/TopHeader';
import Header from './Components/Shared/Header/Header';


const App = () => {
  return (
    <div>
      <TopHeader></TopHeader>
      <Header></Header>
      <div className='bg-[#f5f8fa]'>
        <Home></Home>
        <Footer></Footer>
      </div>

    </div>
  );
};

export default App;