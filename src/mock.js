// Mock data for Chácara Sereníssima

export const chacaraImages = [
  {
    id: 1,
    url: "https://customer-assets.emergentagent.com/job_serenissima-chacaras/artifacts/n24flwqs_WhatsApp%20Image%202025-09-17%20at%2021.23.19.jpeg",
    title: "Área de Festa com Piscina",
    description: "Espaço amplo com piscina, mesas e cadeiras para seus eventos"
  },
  {
    id: 2,
    url: "https://customer-assets.emergentagent.com/job_serenissima-chacaras/artifacts/b59sziup_WhatsApp%20Image%202025-09-17%20at%2021.23.45.jpeg",
    title: "Salão Principal",
    description: "Área interna elegante com lustre e cozinha americana"
  },
  {
    id: 3,
    url: "https://customer-assets.emergentagent.com/job_serenissima-chacaras/artifacts/pxemw3k9_WhatsApp%20Image%202025-09-17%20at%2021.23.53.jpeg",
    title: "Cozinha Gourmet",
    description: "Cozinha moderna e completa com bancada em mármore"
  },
  {
    id: 4,
    url: "https://customer-assets.emergentagent.com/job_serenissima-chacaras/artifacts/0zj65oe3_WhatsApp%20Image%202025-09-17%20at%2021.23.58.jpeg",
    title: "Vista Externa",
    description: "Área externa da chácara com piscina e paisagismo"
  },
  {
    id: 5,
    url: "https://customer-assets.emergentagent.com/job_serenissima-chacaras/artifacts/zy2ssaky_WhatsApp%20Image%202025-09-17%20at%2021.24.45.jpeg",
    title: "Piscina",
    description: "Piscina cristalina com deck em pedra natural"
  }
];

export const pricingData = {
  weekdays: {
    dailyRate: 250,
    cleaningFee: 150,
    discount: 50
  },
  weekends: {
    dailyRate: 500,
    cleaningFee: 150,
    discount: 50
  }
};

export const chacaraInfo = {
  name: "Sereníssima",
  subtitle: "Eventos & Lazer",
  capacity: 40,
  address: "R. Eugenia Rosa de Lima 87, Parque dos Resedás, São João da Boa Vista - SP 13877-061",
  contacts: {
    daniela: "@dani.fcslove",
    chacara: "@serenissimaeventoselazer"
  },
  events: [
    "Aniversários",
    "Casamentos", 
    "Confraternizações",
    "Eventos Corporativos",
    "Lazer em Família"
  ]
};

// Mock calendar data - occupied dates
export const occupiedDates = [
  new Date(2025, 8, 15), // September 15, 2025
  new Date(2025, 8, 16), // September 16, 2025
  new Date(2025, 8, 22), // September 22, 2025
  new Date(2025, 8, 23), // September 23, 2025
  new Date(2025, 9, 5),  // October 5, 2025
  new Date(2025, 9, 6),  // October 6, 2025
  new Date(2025, 9, 12), // October 12, 2025
  new Date(2025, 9, 13), // October 13, 2025
];

// Function to calculate rental price
export const calculatePrice = (startDate, endDate) => {
  if (!startDate || !endDate) return 0;
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  let totalPrice = 0;
  let weekdayCount = 0;
  let weekendCount = 0;
  
  // Count weekdays and weekends
  for (let i = 0; i < diffDays; i++) {
    const currentDate = new Date(start);
    currentDate.setDate(start.getDate() + i);
    const dayOfWeek = currentDate.getDay();
    
    if (dayOfWeek === 0 || dayOfWeek === 6) { // Sunday = 0, Saturday = 6
      weekendCount++;
    } else {
      weekdayCount++;
    }
  }
  
  // Calculate base price
  const weekdayTotal = weekdayCount * pricingData.weekdays.dailyRate;
  const weekendTotal = weekendCount * pricingData.weekends.dailyRate;
  
  // Apply discounts for additional days
  const totalDiscount = Math.max(0, (diffDays - 1)) * pricingData.weekdays.discount;
  
  // Add cleaning fee (only once)
  const cleaningFee = pricingData.weekdays.cleaningFee;
  
  totalPrice = weekdayTotal + weekendTotal + cleaningFee - totalDiscount;
  
  return {
    totalPrice,
    details: {
      weekdays: weekdayCount,
      weekends: weekendCount,
      totalDays: diffDays,
      basePrice: weekdayTotal + weekendTotal,
      discount: totalDiscount,
      cleaningFee,
      weekdayRate: pricingData.weekdays.dailyRate,
      weekendRate: pricingData.weekends.dailyRate
    }
  };
};