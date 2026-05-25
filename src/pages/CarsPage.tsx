import Header from '../components/Header';
import Fleet from '../components/Fleet';
import Footer from '../components/Footer';

export default function CarsPage() {
  return (
    <>
      <Header />
      <div className="bg-[#080808] min-h-screen pt-24 pb-12">
        <Fleet />
      </div>
      <Footer />
    </>
  );
}
