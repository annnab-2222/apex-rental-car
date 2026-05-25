import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import BookingForm from '../components/BookingForm';
import Footer from '../components/Footer';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const carIdParam = searchParams.get('carId');
  const [selectedCar, setSelectedCar] = useState<string>(carIdParam || '');

  useEffect(() => {
    if (carIdParam) setSelectedCar(carIdParam);
  }, [carIdParam]);

  return (
    <>
      <Header />
      <div className="bg-[#080808] min-h-screen pt-24 pb-12">
        <BookingForm selectedCar={selectedCar} onSelectCar={setSelectedCar} />
      </div>
      <Footer />
    </>
  );
}
