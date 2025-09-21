import React, { useState, useCallback } from 'react';
import Input from './components/Input';
import ResultCard from './components/ResultCard';
import BarChart from './components/BarChart';
import type { FormData, CalculationResults, ChartDataItem } from './types';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    urunAdi: '',
    uretilecekAdet: 1000,
    hammaddeMaliyeti: 10,
    tesisGiderleri: 5000,
    pazarlamaButcesi: 2000,
    dagitimMaliyeti: 2,
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [chartData, setChartData] = useState<ChartDataItem[]>([]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: e.target.type === 'number' ? (value === '' ? '' : parseFloat(value)) : value,
    }));
  }, []);

  const handleCalculate = () => {
    setResults(null);

    // Form verilerindeki sayısal değerlerin geçerli olduğundan emin ol
    const uretilecekAdet = Number(formData.uretilecekAdet) || 0;
    const hammaddeMaliyeti = Number(formData.hammaddeMaliyeti) || 0;
    const tesisGiderleri = Number(formData.tesisGiderleri) || 0;
    const pazarlamaButcesi = Number(formData.pazarlamaButcesi) || 0;
    const dagitimMaliyeti = Number(formData.dagitimMaliyeti) || 0;
    
    // Hesaplamalar
    const toplamDegiskenMaliyet = (hammaddeMaliyeti + dagitimMaliyeti) * uretilecekAdet;
    const toplamSabitMaliyet = tesisGiderleri + pazarlamaButcesi;
    const toplamYatirimIhtiyaci = toplamDegiskenMaliyet + toplamSabitMaliyet;
    const toplamHammaddeMaliyeti = hammaddeMaliyeti * uretilecekAdet;

    // Girişimci Notu Mantığı
    let girisimciNotu = "Tebrikler! Projenin ilk maliyet analizini başarıyla tamamladın. Bu rakamlar, yatırımcılara sunum yaparken en önemli verilerin olacak.";
    if (toplamYatirimIhtiyaci > 0) {
      if (pazarlamaButcesi < toplamYatirimIhtiyaci * 0.1) {
        girisimciNotu = "Harika bir başlangıç! Ancak pazarlama bütçen, toplam yatırımının oldukça küçük bir kısmı. Unutma, ürünün harika olsa bile onu müşterilere duyurmak çok önemlidir!";
      } else if (toplamHammaddeMaliyeti > toplamYatirimIhtiyaci * 0.5) {
        girisimciNotu = "Üretim maliyetin oldukça yüksek görünüyor. Belki de ülkemizin farklı bir bölgesinden daha uygun bir hammadde tedarikçisi bulabilir veya tasarımında daha uygun maliyetli malzemeler kullanabilirsin.";
      }
    }
    
    // Grafik Verileri
    const toplamDagitimMaliyeti = dagitimMaliyeti * uretilecekAdet;
    setChartData([
        { label: 'Hammadde', value: toplamHammaddeMaliyeti, color: '#3b82f6' }, // blue-500
        { label: 'Dağıtım', value: toplamDagitimMaliyeti, color: '#14b8a6' }, // teal-500
        { label: 'Tesis', value: tesisGiderleri, color: '#6366f1' }, // indigo-500
        { label: 'Pazarlama', value: pazarlamaButcesi, color: '#f97316' }, // orange-500
    ]);

    setResults({
      urunAdi: formData.urunAdi || 'Projen',
      toplamDegiskenMaliyet,
      toplamSabitMaliyet,
      toplamYatirim: toplamYatirimIhtiyaci,
      girisimciNotu,
    });
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8 max-w-6xl">
       <header className="relative text-center mb-10 bg-white rounded-xl shadow-lg p-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-orange-400 transform -skew-y-3 origin-top-left z-0"></div>
        <div className="relative z-10">
            <h1 className="text-4xl font-extrabold text-white drop-shadow-md">Genç Girişimciler Akademisi</h1>
            <h2 className="text-xl text-white mt-1">Projem İçin Ne Lazım? v2.0 - Yatırım Simülatörü</h2>
        </div>
      </header>

      <main className="bg-white/70 backdrop-blur-sm p-6 sm:p-8 rounded-xl shadow-2xl flex flex-col lg:flex-row gap-8">
        {/* Sol Sütun: Veri Girişi */}
        <div className="lg:w-1/3">
          <div className="flex items-center gap-3 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-800">Proje Fikrini Geliştir</h3>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); handleCalculate(); }}>
            <Input label="Ürünün Adı:" id="urunAdi" type="text" value={formData.urunAdi} onChange={handleInputChange} placeholder="Örn: Akıllı Saksı" />
            <Input label="Toplam Üretilecek Adet:" id="uretilecekAdet" type="number" value={formData.uretilecekAdet} onChange={handleInputChange} />
            <Input label="Birim Başına Hammadde Maliyeti (₺):" id="hammaddeMaliyeti" type="number" value={formData.hammaddeMaliyeti} onChange={handleInputChange} />
            <Input label="Aylık Tesis Giderleri (Kira, Fatura vb.) (₺):" id="tesisGiderleri" type="number" value={formData.tesisGiderleri} onChange={handleInputChange} />
            <Input label="Aylık Pazarlama ve Tanıtım Bütçesi (₺):" id="pazarlamaButcesi" type="number" value={formData.pazarlamaButcesi} onChange={handleInputChange} />
            <Input label="Birim Başına Dağıtım Maliyeti (Kargo vb.) (₺):" id="dagitimMaliyeti" type="number" value={formData.dagitimMaliyeti} onChange={handleInputChange} />
            
            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
            >
              HESAPLA
            </button>
          </form>
        </div>

        {/* Sağ Sütun: Proje Raporu */}
        <div className="lg:w-2/3">
        {results ? (
           <div className="animate-fade-in">
             <div className="flex items-center gap-3 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-800">{results.urunAdi} için Yatırım Raporu</h3>
             </div>

              <div className="bg-white/60 p-6 rounded-lg shadow-md">
                <ResultCard label="Toplam Hammadde ve Dağıtım Maliyeti" value={results.toplamDegiskenMaliyet} />
                <ResultCard label="Toplam Sabit Giderler (Tesis + Pazarlama)" value={results.toplamSabitMaliyet} />
                <ResultCard label="Toplam Yatırım İhtiyacı" value={results.toplamYatirim} isTotal={true} />
              </div>

              <BarChart data={chartData} />

              <div className="mt-8 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                <h4 className="text-xl font-bold text-yellow-800 mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <span>Girişimci Notu</span>
                </h4>
                <p className="text-yellow-900 text-base">{results.girisimciNotu}</p>
              </div>

              <div className="mt-8 p-6 bg-teal-50 border-l-4 border-teal-400 rounded-r-lg">
                <h4 className="text-xl font-bold text-teal-800 mb-3 flex items-center gap-2">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                   </svg>
                    <span>Sıradaki Adım: Pazarlama!</span>
                </h4>
                <p className="text-teal-900 text-base">Maliyetlerini öğrendiğine göre, şimdi sıra ürününü dünyaya duyurmakta! Hedef kitlen kim? Onlara hangi kanallardan ulaşabilirsin? Yaratıcı bir reklam fikri bulmaya ne dersin?</p>
              </div>

           </div>
        ) : (
             <div className="text-center flex flex-col items-center justify-center h-full bg-gray-50/50 rounded-lg p-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700">Proje Raporun Burada Görünecek</h3>
                <p className="mt-2 text-gray-500 max-w-md">Sol taraftaki forma proje bilgilerini gir ve "HESAPLA" butonuna basarak yatırım ihtiyacını, maliyet dağılımını ve sana özel girişimci notunu anında gör!</p>
             </div>
        )}
        </div>
      </main>

    </div>
  );
};

export default App;
