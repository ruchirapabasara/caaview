import { getDb } from './server/db.js';
import { users, vehicles, vehicleImages } from './shared/schema.js';

async function addSampleVehicles() {
  const db = getDb();
  
  // First, create some sample users/sellers
  const sampleUsers = [
    {
      id: 'seller-1',
      email: 'dealer1@example.com',
      firstName: 'John',
      lastName: 'Silva',
      userType: 'dealer'
    },
    {
      id: 'seller-2', 
      email: 'seller1@example.com',
      firstName: 'Priya',
      lastName: 'Fernando',
      userType: 'private_seller'
    },
    {
      id: 'seller-3',
      email: 'dealer2@example.com', 
      firstName: 'Ravi',
      lastName: 'Perera',
      userType: 'dealer'
    }
  ];

  // Insert users
  for (const user of sampleUsers) {
    try {
      await db.insert(users).values(user).onConflictDoNothing();
      console.log(`Added user: ${user.firstName} ${user.lastName}`);
    } catch (error) {
      console.log(`User ${user.firstName} already exists`);
    }
  }

  // Sample vehicles data
  const sampleVehicles = [
    {
      sellerId: 'seller-1',
      title: '2019 Toyota Prius Hybrid - Excellent Condition',
      description: 'Well-maintained Toyota Prius with hybrid technology. Perfect for city driving with excellent fuel economy. All maintenance records available.',
      priceLkr: '4500000.00',
      make: 'Toyota',
      model: 'Prius',
      year: 2019,
      mileageKm: 45000,
      condition: 'Registered (Used)',
      bodyType: 'Car',
      transmission: 'CVT',
      fuelType: 'Hybrid',
      engineCapacityCc: 1800,
      exteriorColor: 'White',
      isFeatured: true,
      status: 'active',
      city: 'Colombo',
      district: 'Colombo'
    },
    {
      sellerId: 'seller-2',
      title: '2020 Honda Civic - Like New',
      description: 'Barely used Honda Civic in pristine condition. Single owner, garage kept, full service history.',
      priceLkr: '5200000.00',
      make: 'Honda',
      model: 'Civic',
      year: 2020,
      mileageKm: 25000,
      condition: 'Registered (Used)',
      bodyType: 'Car',
      transmission: 'Manual',
      fuelType: 'Petrol',
      engineCapacityCc: 1800,
      exteriorColor: 'Black',
      isFeatured: true,
      status: 'active',
      city: 'Kandy',
      district: 'Kandy'
    },
    {
      sellerId: 'seller-1',
      title: '2018 Suzuki Alto - Economy Car',
      description: 'Reliable and fuel-efficient Suzuki Alto. Perfect first car or city commuter. Recent service completed.',
      priceLkr: '1800000.00',
      make: 'Suzuki',
      model: 'Alto',
      year: 2018,
      mileageKm: 65000,
      condition: 'Registered (Used)',
      bodyType: 'Car',
      transmission: 'Manual',
      fuelType: 'Petrol',
      engineCapacityCc: 800,
      exteriorColor: 'Red',
      isFeatured: false,
      status: 'active',
      city: 'Galle',
      district: 'Galle'
    },
    {
      sellerId: 'seller-3',
      title: '2021 Nissan X-Trail SUV - Family Vehicle',
      description: 'Spacious 7-seater SUV perfect for family adventures. All-wheel drive, premium interior, safety features.',
      priceLkr: '7500000.00',
      make: 'Nissan',
      model: 'X-Trail',
      year: 2021,
      mileageKm: 35000,
      condition: 'Registered (Used)',
      bodyType: 'SUV / Jeep',
      transmission: 'CVT',
      fuelType: 'Petrol',
      engineCapacityCc: 2500,
      exteriorColor: 'Blue',
      isFeatured: true,
      status: 'active',
      city: 'Negombo',
      district: 'Gampaha'
    },
    {
      sellerId: 'seller-2',
      title: '2017 Toyota Hiace Van - Commercial',
      description: 'Reliable commercial van for business use. Well-maintained engine, spacious cargo area.',
      priceLkr: '3200000.00',
      make: 'Toyota',
      model: 'Hiace',
      year: 2017,
      mileageKm: 120000,
      condition: 'Registered (Used)',
      bodyType: 'Van',
      transmission: 'Manual',
      fuelType: 'Diesel',
      engineCapacityCc: 2800,
      exteriorColor: 'White',
      isFeatured: false,
      status: 'active',
      city: 'Kurunegala',
      district: 'Kurunegala'
    },
    {
      sellerId: 'seller-1',
      title: '2022 Mitsubishi Outlander - Premium SUV',
      description: 'Latest model Mitsubishi Outlander with advanced safety features, premium interior, and excellent performance.',
      priceLkr: '8900000.00',
      make: 'Mitsubishi',
      model: 'Outlander',
      year: 2022,
      mileageKm: 15000,
      condition: 'Registered (Used)',
      bodyType: 'SUV / Jeep',
      transmission: 'CVT',
      fuelType: 'Petrol',
      engineCapacityCc: 2400,
      exteriorColor: 'Silver',
      isFeatured: true,
      status: 'active',
      city: 'Colombo',
      district: 'Colombo'
    },
    {
      sellerId: 'seller-3',
      title: '2019 Honda Fit - Compact & Efficient',
      description: 'Compact car perfect for city driving. Excellent fuel economy, reliable Honda engineering.',
      priceLkr: '2800000.00',
      make: 'Honda',
      model: 'Fit',
      year: 2019,
      mileageKm: 55000,
      condition: 'Registered (Used)',
      bodyType: 'Car',
      transmission: 'CVT',
      fuelType: 'Petrol',
      engineCapacityCc: 1300,
      exteriorColor: 'Blue',
      isFeatured: false,
      status: 'active',
      city: 'Matara',
      district: 'Matara'
    },
    {
      sellerId: 'seller-2',
      title: '2020 Toyota Aqua Hybrid - Eco-Friendly',
      description: 'Hybrid technology for maximum fuel efficiency. Perfect condition, low mileage, ideal for daily commuting.',
      priceLkr: '3800000.00',
      make: 'Toyota',
      model: 'Aqua',
      year: 2020,
      mileageKm: 32000,
      condition: 'Registered (Used)',
      bodyType: 'Car',
      transmission: 'CVT',
      fuelType: 'Hybrid',
      engineCapacityCc: 1500,
      exteriorColor: 'White',
      isFeatured: true,
      status: 'active',
      city: 'Kandy',
      district: 'Kandy'
    }
  ];

  // Insert vehicles
  for (const vehicle of sampleVehicles) {
    try {
      const [insertedVehicle] = await db.insert(vehicles).values(vehicle).returning();
      console.log(`Added vehicle: ${vehicle.make} ${vehicle.model} (ID: ${insertedVehicle.id})`);
      
      // Add sample images for each vehicle
      const sampleImages = [
        {
          vehicleId: insertedVehicle.id,
          imageUrl: `https://via.placeholder.com/800x600/0066cc/ffffff?text=${vehicle.make}+${vehicle.model}`,
          isPrimary: true
        },
        {
          vehicleId: insertedVehicle.id,
          imageUrl: `https://via.placeholder.com/800x600/cc6600/ffffff?text=${vehicle.make}+Interior`,
          isPrimary: false
        }
      ];
      
      for (const image of sampleImages) {
        await db.insert(vehicleImages).values(image);
      }
      
    } catch (error) {
      console.log(`Error adding vehicle ${vehicle.make} ${vehicle.model}:`, error.message);
    }
  }

  console.log('✅ Sample vehicles added successfully!');
}

addSampleVehicles().catch(console.error);