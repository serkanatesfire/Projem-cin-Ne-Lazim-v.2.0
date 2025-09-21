export interface FormData {
  urunAdi: string;
  uretilecekAdet: number;
  hammaddeMaliyeti: number;
  tesisGiderleri: number;
  pazarlamaButcesi: number;
  dagitimMaliyeti: number;
}

export interface CalculationResults {
  urunAdi: string;
  toplamDegiskenMaliyet: number;
  toplamSabitMaliyet: number;
  toplamYatirim: number;
  girisimciNotu: string;
}

export interface ChartDataItem {
  label: string;
  value: number;
  color: string;
}